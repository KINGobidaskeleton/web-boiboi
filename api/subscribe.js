// Đăng ký nhận tin: lưu email vào Redis (set "tm:subscribers") nếu đã cấu hình, không thì chỉ ghi log.
import { redis, redisConfigured } from "./_lib/redis.js";
import { parseBody, clientIp, rateLimit } from "./_lib/util.js";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export default async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");
  if (req.method !== "POST") return res.status(405).json({ ok: false, error: "Chỉ hỗ trợ phương thức POST." });

  const b = parseBody(req);
  if (!b) return res.status(400).json({ ok: false, error: "Thiếu dữ liệu gửi lên." });
  if (b.website) return res.status(200).json({ ok: true }); // ô bẫy bot

  const email = String(b.email || "").trim().toLowerCase();
  if (email.length > 120 || !EMAIL_RE.test(email)) {
    return res.status(400).json({ ok: false, error: "Email chưa đúng, bạn kiểm tra lại nhé." });
  }

  const rl = await rateLimit(`subscribe:${clientIp(req)}`, 5, 600);
  if (!rl.allowed) return res.status(429).json({ ok: false, error: "Bạn thử lại sau ít phút nhé." });

  if (!redisConfigured()) {
    console.log("[subscribe]", email);
    return res.status(200).json({ ok: true });
  }
  try {
    const [added] = await redis([["SADD", "tm:subscribers", email]]);
    return res.status(200).json({ ok: true, already: added === 0 });
  } catch (err) {
    console.error("[subscribe] lỗi lưu:", err.message);
    return res.status(500).json({ ok: false, error: "Chưa lưu được, bạn thử lại sau nhé." });
  }
}
