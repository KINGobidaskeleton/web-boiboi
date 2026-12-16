// Đặt hàng: kiểm tra, tính lại giá từ knowledge.json, lưu (Redis nếu có), gửi email xác nhận (SMTP nếu có).
import crypto from "node:crypto";
import { getKnowledge } from "./_lib/knowledge.js";
import { redis, redisConfigured } from "./_lib/redis.js";
import { parseBody, clientIp, rateLimit, vnd } from "./_lib/util.js";

const h = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

function newOrderCode() {
  const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const bytes = crypto.randomBytes(5);
  const vn = new Date(Date.now() + 7 * 3600 * 1000).toISOString().slice(2, 10).replace(/-/g, "");
  return `TM${vn}-${[...bytes].map((b) => alphabet[b % alphabet.length]).join("")}`;
}

function emailHtml(o, items) {
  const rows = items.map((it) =>
    `<tr><td style="padding:10px 0;border-bottom:1px solid #EFE4D8"><strong>${h(it.name)}</strong>` +
    (it.color ? `<div style="color:#7C675C;font-size:13px">Màu: ${h(it.color)}</div>` : "") + `</td>` +
    `<td style="padding:10px 8px;border-bottom:1px solid #EFE4D8;text-align:center">x${it.qty}</td>` +
    `<td style="padding:10px 0;border-bottom:1px solid #EFE4D8;text-align:right;white-space:nowrap">${vnd(it.lineTotal)}</td></tr>`).join("");
  return `<!DOCTYPE html><html><body style="margin:0;background:#FFF8F0;font-family:Arial,Helvetica,sans-serif;color:#4A3B35">
<div style="max-width:560px;margin:0 auto;padding:28px 18px"><div style="background:#FFFCF8;border:1px solid #EFE4D8;border-radius:18px;padding:28px">
<p style="margin:0 0 6px;color:#C57D4E;font-size:13px;letter-spacing:.08em;text-transform:uppercase">Tóc Mây</p>
<h1 style="margin:0 0 12px;font-size:22px">Đã xác nhận đơn hàng ${h(o.code)}</h1>
<p style="margin:0 0 18px;line-height:1.6">Chào ${h(o.name)}, cảm ơn bạn đã đặt hàng. Tụi mình đã ghi nhận đơn và sẽ gọi điện xác nhận trước khi giao.</p>
<table style="width:100%;border-collapse:collapse;font-size:14px">${rows}</table>
<table style="width:100%;font-size:14px;margin-top:12px">
<tr><td style="padding:3px 0">Tạm tính</td><td style="text-align:right">${vnd(o.subtotal)}</td></tr>
<tr><td style="padding:3px 0">Phí giao hàng</td><td style="text-align:right">${o.shipping === 0 ? "Miễn phí" : vnd(o.shipping)}</td></tr>
<tr><td style="padding:8px 0 0;font-size:16px"><strong>Tổng thanh toán</strong></td><td style="padding-top:8px;text-align:right;font-size:16px"><strong>${vnd(o.total)}</strong></td></tr></table>
<div style="margin-top:20px;padding:14px 16px;background:#FDF3EA;border-radius:12px;font-size:14px;line-height:1.55">
<p style="margin:0 0 4px"><strong>Người nhận:</strong> ${h(o.name)}</p>
<p style="margin:4px 0"><strong>Điện thoại:</strong> ${h(o.phone)}</p>
<p style="margin:4px 0"><strong>Địa chỉ:</strong> ${h(o.address)}</p>
${o.note ? `<p style="margin:4px 0"><strong>Ghi chú:</strong> ${h(o.note)}</p>` : ""}
<p style="margin:4px 0 0"><strong>Thanh toán:</strong> Khi nhận hàng (COD)</p></div>
<p style="margin:20px 0 0;font-size:13px;color:#7C675C;line-height:1.6">Nếu bạn không đặt đơn này, hãy bỏ qua email hoặc trả lời để tụi mình huỷ giúp bạn.</p>
</div></div></body></html>`;
}

async function sendEmail(order, items) {
  const user = (process.env.SMTP_USER || "").trim();
  const pass = (process.env.SMTP_PASS || "").replace(/\s/g, "");
  if (!user || !pass || /^x+$/.test(pass)) return { status: "chua_cau_hinh" };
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
    await transport.sendMail({
      from: `"${process.env.SMTP_FROM_NAME || "Tóc Mây"}" <${process.env.SMTP_FROM || user}>`,
      to: order.email,
      bcc: (process.env.SHOP_NOTIFY_EMAIL || "").trim() || undefined,
      subject: `Tóc Mây — Xác nhận đơn hàng ${order.code}`,
      html: emailHtml(order, items),
    });
    return { status: "da_gui" };
  } catch (e) {
    console.error(`[orders] gửi mail ${order.code} lỗi:`, e?.message || e);
    return { status: "loi", error: String(e?.message || e) };
  }
}

export default async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");
  const fail = (code, error, extra) => res.status(code).json({ ok: false, error, ...extra });
  if (req.method !== "POST") return fail(405, "Chỉ hỗ trợ phương thức POST.");

  const body = parseBody(req);
  if (!body || JSON.stringify(body).length > 50_000) return fail(400, "Dữ liệu đơn hàng không hợp lệ.");

  const c = body.customer || {};
  const name = String(c.name ?? "").trim();
  const phone = String(c.phone ?? "").replace(/[\s.\-()]/g, "");
  const email = String(c.email ?? "").trim();
  const address = String(c.address ?? "").trim();
  const note = String(c.note ?? "").trim();
  const errors = {};
  if (name.length < 2 || name.length > 80) errors.name = "Tên cần từ 2 đến 80 ký tự.";
  if (!/^(?:0\d{9,10}|\+84\d{9,10})$/.test(phone)) errors.phone = "Số điện thoại chưa đúng.";
  if (email.length > 120 || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) errors.email = "Email chưa đúng.";
  if (address.length < 10 || address.length > 300) errors.address = "Địa chỉ cần chi tiết hơn.";
  if (note.length > 500) errors.note = "Ghi chú tối đa 500 ký tự.";
  if (Object.keys(errors).length) return fail(400, "Thông tin chưa hợp lệ.", { fields: errors });

  let kb;
  try { kb = getKnowledge(); } catch (e) {
    console.error("[orders] không đọc được knowledge.json:", e);
    return fail(500, "Máy chủ chưa có danh mục sản phẩm (knowledge.json).");
  }
  const catalog = new Map(kb.data.products.map((p) => [String(p.id), p]));

  const rawItems = Array.isArray(body.items) ? body.items : [];
  if (rawItems.length < 1) return fail(400, "Giỏ hàng đang trống.");
  if (rawItems.length > 30) return fail(400, "Giỏ hàng có quá nhiều sản phẩm.");

  const items = [];
  let subtotal = 0;
  for (const ri of rawItems) {
    const p = catalog.get(String(ri?.id));
    if (!p) return fail(400, "Có sản phẩm không còn trong danh mục. Bạn tải lại trang giúp tụi mình nhé.");
    const qty = Number(ri.qty);
    if (!Number.isInteger(qty) || qty < 1 || qty > 10) return fail(400, "Số lượng mỗi sản phẩm từ 1 đến 10.");
    const allowed = (p.colors || []).filter(Boolean);
    let color = String(ri.color ?? "").trim();
    if (allowed.length) {
      if (!color) color = allowed[0];
      if (!allowed.includes(color)) return fail(400, `Màu đã chọn cho ${p.name} không có sẵn.`);
    } else color = "";
    const unitPrice = Number(p.price);
    const lineTotal = unitPrice * qty;
    subtotal += lineTotal;
    items.push({ id: String(p.id), name: String(p.name), color, unitPrice, qty, lineTotal });
  }

  const fee = Number(kb.data.shipping?.fee ?? 30000);
  const freeFrom = Number(kb.data.shipping?.freeFrom ?? 2000000);
  const shipping = subtotal >= freeFrom ? 0 : fee;
  const total = subtotal + shipping;

  const rl = await rateLimit(`orders:${clientIp(req)}`, 5, 600);
  if (!rl.allowed) return fail(429, "Bạn vừa đặt nhiều đơn liên tiếp. Thử lại sau ít phút nhé.");

  const order = { code: newOrderCode(), createdAt: new Date().toISOString(), name, phone, email, address, note, subtotal, shipping, total };
  const mail = await sendEmail(order, items);

  // Lưu đơn: Redis nếu có; luôn ghi log để shop xem lại ở Vercel → Logs.
  const record = { ...order, items, paymentMethod: "COD", status: "moi", emailStatus: mail.status, emailError: mail.error || null };
  console.log("[orders] đơn mới", JSON.stringify(record));
  let stored = false;
  if (redisConfigured()) {
    try {
      await redis([["SET", `tm:order:${order.code}`, JSON.stringify(record)], ["LPUSH", "tm:orders", order.code]]);
      stored = true;
    } catch (e) { console.error("[orders] lưu Redis lỗi:", e?.message || e); }
  }
  if (!stored && mail.status !== "da_gui") {
    console.warn(`[orders] ${order.code}: chưa lưu DB và chưa gửi mail, chỉ còn trong log`);
  }

  return res.status(200).json({
    ok: true,
    orderCode: order.code,
    createdAt: order.createdAt,
    subtotal, shipping, total, email,
    emailSent: mail.status === "da_gui",
    emailStatus: mail.status,
  });
}
