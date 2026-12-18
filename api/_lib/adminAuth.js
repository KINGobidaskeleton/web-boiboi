// Xác thực admin chung: mật khẩu ADMIN_PASSWORD gửi qua header x-admin-key.
import crypto from "node:crypto";
import { redisConfigured } from "./redis.js";
import { clientIp, rateLimit } from "./util.js";

const sha = (s) => crypto.createHash("sha256").update(String(s)).digest();

// Trả về true nếu hợp lệ; ngược lại đã tự trả lỗi qua res và trả false.
export async function requireAdmin(req, res) {
  const fail = (code, error) => { res.status(code).json({ ok: false, error }); return false; };
  const pw = process.env.ADMIN_PASSWORD || "";
  if (pw.length < 8) return fail(503, "Chưa cấu hình ADMIN_PASSWORD (tối thiểu 8 ký tự).");
  if (!redisConfigured()) return fail(503, "Chưa cấu hình Redis.");
  const rl = await rateLimit(`admin:${clientIp(req)}`, 60, 600);
  if (!rl.allowed) return fail(429, "Thử quá nhiều lần. Đợi vài phút nhé.");
  if (!crypto.timingSafeEqual(sha(String(req.headers["x-admin-key"] || "")), sha(pw))) return fail(401, "Sai mật khẩu.");
  return true;
}
