// Quản lý đơn hàng cho shop. Cần biến môi trường ADMIN_PASSWORD (Vercel → Settings → Environment Variables)
// và Upstash Redis (đơn do api/orders.js lưu). Mật khẩu gửi qua header x-admin-key.
import crypto from "node:crypto";
import { redis, redisConfigured } from "./_lib/redis.js";
import { parseBody, clientIp, rateLimit } from "./_lib/util.js";

const STATUSES = ["moi", "da_xac_nhan", "dang_giao", "hoan_thanh", "huy"];
const CODE_RE = /^TM\d{6}-[A-Z2-9]{5}$/;
const sha = (s) => crypto.createHash("sha256").update(String(s)).digest();

export default async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");
  const fail = (code, error) => res.status(code).json({ ok: false, error });

  const pw = process.env.ADMIN_PASSWORD || "";
  if (pw.length < 8) return fail(503, "Chưa cấu hình ADMIN_PASSWORD (tối thiểu 8 ký tự).");
  if (!redisConfigured()) return fail(503, "Chưa cấu hình Redis.");
  if (req.method !== "GET" && req.method !== "POST") return fail(405, "Method not allowed");

  const ip = clientIp(req);
  const rl = await rateLimit(`admin:${ip}`, 30, 600);
  if (!rl.allowed) return fail(429, "Thử quá nhiều lần. Đợi vài phút nhé.");
  const given = String(req.headers["x-admin-key"] || "");
  if (!crypto.timingSafeEqual(sha(given), sha(pw))) {
    return fail(401, "Sai mật khẩu.");
  }

  try {
    if (req.method === "GET") {
      const codes = (await redis([["LRANGE", "tm:orders", 0, 299]]))[0] || [];
      const raw = codes.length ? (await redis([["MGET", ...codes.map((c) => `tm:order:${c}`)]]))[0] : [];
      const orders = raw.map((r) => { try { return JSON.parse(r); } catch { return null; } }).filter(Boolean);
      return res.status(200).json({ ok: true, orders });
    }

    const b = parseBody(req) || {};
    const code = String(b.code || "");
    if (!CODE_RE.test(code)) return fail(400, "Mã đơn không hợp lệ.");
    const key = `tm:order:${code}`;
    const cur = (await redis([["GET", key]]))[0];
    if (!cur) return fail(404, "Không tìm thấy đơn.");
    const order = JSON.parse(cur);

    if (b.action === "status") {
      if (!STATUSES.includes(b.status)) return fail(400, "Trạng thái không hợp lệ.");
      order.status = b.status;
      order.updatedAt = new Date().toISOString();
      await redis([["SET", key, JSON.stringify(order)]]);
      return res.status(200).json({ ok: true, order });
    }
    if (b.action === "delete") {
      await redis([["DEL", key], ["LREM", "tm:orders", 0, code]]);
      return res.status(200).json({ ok: true });
    }
    return fail(400, "Hành động không hợp lệ.");
  } catch (e) {
    console.error("[admin-orders]", e?.message || e);
    return fail(500, "Lỗi máy chủ.");
  }
}
