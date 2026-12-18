// Đăng ký nhận tin: kiểm tra email, lưu (Redis nếu có) và gửi mail báo về shop (SMTP).
// Mail báo gửi tới SHOP_NOTIFY_EMAIL, nếu chưa đặt thì gửi về chính SMTP_USER.
import { redis, redisConfigured } from "./_lib/redis.js";
import { parseBody, clientIp, rateLimit } from "./_lib/util.js";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

async function notifyShop(email) {
  const user = (process.env.SMTP_USER || "").trim();
  const pass = (process.env.SMTP_PASS || "").replace(/\s/g, "");
  if (!user || !pass || /^x+$/.test(pass)) return "chua_cau_hinh";
  const to = (process.env.SHOP_NOTIFY_EMAIL || "").trim() || user;
  try {
    const nodemailer = (await import("nodemailer")).default;
    const port = Number(process.env.SMTP_PORT || 587);
    const transport = nodemailer.createTransport({
      host: process.env.SMTP_HOST || "smtp.gmail.com",
      port,
      secure: port === 465,
      auth: { user, pass },
      connectionTimeout: 10_000,
      socketTimeout: 15_000,
    });
    const when = new Date().toLocaleString("vi-VN", { timeZone: "Asia/Ho_Chi_Minh" });
    await transport.sendMail({
      from: `"${process.env.SMTP_FROM_NAME || "Tóc Mây"}" <${process.env.SMTP_FROM || user}>`,
      to,
      replyTo: email,
      subject: `Tóc Mây — Có người đăng ký nhận tin: ${email}`,
      text: `Email đăng ký nhận tin mới: ${email}\nThời gian: ${when}`,
      html: `<p style="font:15px/1.6 sans-serif">Có người vừa đăng ký nhận tin từ Tóc Mây:</p>
<p style="font:600 18px/1.6 sans-serif"><a href="mailto:${esc(email)}">${esc(email)}</a></p>
<p style="font:13px/1.6 sans-serif;color:#8A7468">Thời gian: ${esc(when)}</p>`,
    });
    // Mail cảm ơn gửi cho người đăng ký; lỗi ở đây không ảnh hưởng kết quả đăng ký.
    try {
      const shopMail = (process.env.SMTP_FROM || user);
      await transport.sendMail({
        from: `"${process.env.SMTP_FROM_NAME || "Tóc Mây"}" <${shopMail}>`,
        to: email,
        subject: "Tóc Mây — Cảm ơn bạn đã đăng ký nhận tin",
        text: "Cảm ơn bạn đã để lại email! Tóc Mây sẽ báo khi có mẫu tóc mới, ưu đãi và những chuyến trao tặng tiếp theo. Không gửi dồn dập, bạn hủy lúc nào cũng được: chỉ cần trả lời email này.",
        html: `<div style="max-width:520px;margin:0 auto;padding:28px;font:15px/1.7 sans-serif;color:#3A2A22;background:#FFFCF8;border-radius:16px">
<h2 style="margin:0 0 12px;color:#8E542C">Cảm ơn bạn đã đăng ký! 🌸</h2>
<p style="margin:0 0 12px">Tóc Mây sẽ báo cho bạn khi có mẫu tóc mới, ưu đãi và những chuyến trao tặng tiếp theo.</p>
<p style="margin:0;font-size:13px;color:#8A7468">Không gửi dồn dập. Bạn muốn hủy lúc nào cũng được, chỉ cần trả lời email này.</p>
</div>`,
      });
    } catch (e) {
      console.error("[newsletter] gửi mail cảm ơn lỗi:", e?.message || e);
    }
    return "da_gui";
  } catch (e) {
    console.error("[newsletter] gửi mail lỗi:", e?.message || e);
    return "loi";
  }
}

export default async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");
  if (req.method !== "POST") return res.status(405).json({ ok: false, error: "Chỉ hỗ trợ phương thức POST." });

  const b = parseBody(req);
  const email = String(b?.email || "").trim().toLowerCase();
  if (!email || email.length > 120 || !EMAIL_RE.test(email)) {
    return res.status(400).json({ ok: false, error: "Email chưa đúng định dạng." });
  }
  if (b.website) return res.status(200).json({ ok: true }); // ô bẫy bot, bỏ qua

  const rl = await rateLimit(`newsletter:${clientIp(req)}`, 5, 600);
  if (!rl.allowed) {
    res.setHeader("Retry-After", String(rl.retryAfterSec));
    return res.status(429).json({ ok: false, error: "Bạn thử lại sau ít phút nhé." });
  }

  let isNew = true;
  if (redisConfigured()) {
    try {
      const [added] = await redis([["SADD", "tm:newsletter", email]]);
      isNew = Number(added) === 1;
    } catch (e) {
      console.error("[newsletter] lưu Redis lỗi:", e?.message || e);
    }
  }

  if (!isNew) return res.status(200).json({ ok: true, duplicate: true });

  console.log("[newsletter] đăng ký mới:", email);
  const mail = await notifyShop(email);
  // Mail lỗi thì vẫn ghi log ở trên; chỉ báo lỗi khi không lưu được ở đâu cả.
  if (mail !== "da_gui" && !redisConfigured()) {
    return res.status(mail === "loi" ? 502 : 503).json({ ok: false, error: "Chưa gửi được, bạn thử lại sau nhé." });
  }
  return res.status(200).json({ ok: true });
}
