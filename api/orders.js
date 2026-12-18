// Đặt hàng: kiểm tra, tính lại giá từ knowledge.json, lưu (Redis nếu có), gửi email xác nhận (SMTP nếu có).
import crypto from "node:crypto";
import { getKnowledge } from "./_lib/knowledge.js";
import { redis, redisConfigured } from "./_lib/redis.js";
import { parseBody, clientIp, rateLimit, vnd } from "./_lib/util.js";
import { loadOverrides, mergeProducts } from "./_lib/products.js";

const h = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

function newOrderCode() {
  const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const bytes = crypto.randomBytes(5);
  const vn = new Date(Date.now() + 7 * 3600 * 1000).toISOString().slice(2, 10).replace(/-/g, "");
  return `TM${vn}-${[...bytes].map((b) => alphabet[b % alphabet.length]).join("")}`;
}

function emailHtml(o, items, contact = {}) {
  const phone = contact.phone || "0900 000 000";
  const mail = contact.email || "tocmayanhdao@gmail.com";
  const hours = contact.hours || "";
  const qty = items.reduce((s, it) => s + it.qty, 0);
  const rows = items.map((it) =>
    `<tr><td style="padding:14px 0;border-bottom:1px solid #F1E6DA;font-size:15px;color:#4A3B35"><strong>${h(it.name)}</strong>` +
    (it.color ? `<div style="color:#8A7468;font-size:13px;padding-top:3px">Màu: ${h(it.color)}</div>` : "") + `</td>` +
    `<td style="padding:14px 10px;border-bottom:1px solid #F1E6DA;text-align:center;font-size:14px;color:#8A7468">x${it.qty}</td>` +
    `<td style="padding:14px 0;border-bottom:1px solid #F1E6DA;text-align:right;white-space:nowrap;font-size:15px;color:#4A3B35">${vnd(it.lineTotal)}</td></tr>`).join("");
  const step = (n, title, text) =>
    `<tr><td valign="top" style="width:34px;padding:0 0 14px"><div style="width:26px;height:26px;line-height:26px;border-radius:13px;background:#F8E3D2;color:#8E542C;font-size:13px;font-weight:bold;text-align:center">${n}</div></td>` +
    `<td valign="top" style="padding:0 0 14px;font-size:14px;line-height:1.55;color:#4A3B35"><strong>${title}</strong><br><span style="color:#8A7468">${text}</span></td></tr>`;
  const infoRow = (label, value) =>
    `<tr><td valign="top" style="padding:5px 0;width:92px;font-size:13px;color:#8A7468">${label}</td><td style="padding:5px 0;font-size:14px;line-height:1.5;color:#4A3B35">${value}</td></tr>`;
  return `<!DOCTYPE html><html lang="vi"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Xác nhận đơn hàng ${h(o.code)}</title></head>
<body style="margin:0;padding:0;background:#FFF8F0;font-family:Arial,Helvetica,sans-serif;color:#4A3B35">
<div style="display:none;max-height:0;overflow:hidden;opacity:0;color:transparent">Tóc Mây đã nhận đơn ${h(o.code)} của bạn. Tổng thanh toán ${vnd(o.total)}.</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#FFF8F0"><tr><td align="center" style="padding:28px 14px">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px">
<tr><td align="center" style="padding:0 0 18px;font-family:Georgia,'Times New Roman',serif;font-size:28px;letter-spacing:.04em;color:#8E542C">Tóc Mây</td></tr>
<tr><td style="background:#FFFCF8;border:1px solid #EFE4D8;border-radius:20px;overflow:hidden">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
  <tr><td style="background:#F8E3D2;padding:30px 32px 26px;text-align:center">
    <div style="width:46px;height:46px;line-height:46px;border-radius:23px;background:#C57D4E;color:#fff;font-size:24px;margin:0 auto 14px">&#10003;</div>
    <h1 style="margin:0 0 8px;font-size:23px;line-height:1.3;color:#4A3B35">Tụi mình đã nhận đơn của bạn</h1>
    <p style="margin:0;font-size:14px;color:#8E542C">Mã đơn <strong style="letter-spacing:.06em">${h(o.code)}</strong></p>
  </td></tr>
  <tr><td style="padding:28px 32px 8px">
    <p style="margin:0 0 20px;font-size:15px;line-height:1.65">Chào ${h(o.name)}, cảm ơn bạn đã tin chọn Tóc Mây. Dưới đây là chi tiết đơn hàng gồm ${qty} sản phẩm của bạn.</p>
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-top:1px solid #F1E6DA">${rows}</table>
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin-top:14px">
      <tr><td style="padding:4px 0;font-size:14px;color:#8A7468">Tạm tính</td><td style="padding:4px 0;text-align:right;font-size:14px">${vnd(o.subtotal)}</td></tr>
      <tr><td style="padding:4px 0;font-size:14px;color:#8A7468">Phí giao hàng</td><td style="padding:4px 0;text-align:right;font-size:14px">${o.shipping === 0 ? "Miễn phí" : vnd(o.shipping)}</td></tr>
      <tr><td style="padding:12px 0 0;border-top:1px solid #F1E6DA;font-size:16px"><strong>Tổng thanh toán</strong></td><td style="padding:12px 0 0;border-top:1px solid #F1E6DA;text-align:right;font-size:20px;color:#8E542C"><strong>${vnd(o.total)}</strong></td></tr>
    </table>
  </td></tr>
  <tr><td style="padding:18px 32px 6px">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#FDF3EA;border-radius:14px"><tr><td style="padding:18px 20px">
      <div style="font-size:12px;letter-spacing:.1em;text-transform:uppercase;color:#C57D4E;padding-bottom:8px"><strong>Thông tin nhận hàng</strong></div>
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
        ${infoRow("Người nhận", h(o.name))}${infoRow("Điện thoại", h(o.phone))}${infoRow("Địa chỉ", h(o.address))}${o.note ? infoRow("Ghi chú", h(o.note)) : ""}${infoRow("Thanh toán", "Khi nhận hàng (COD)")}
      </table>
    </td></tr></table>
  </td></tr>
  <tr><td style="padding:22px 32px 8px">
    <div style="font-size:12px;letter-spacing:.1em;text-transform:uppercase;color:#C57D4E;padding-bottom:12px"><strong>Bước tiếp theo</strong></div>
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
      ${step(1, "Tụi mình gọi xác nhận", `Tóc Mây sẽ gọi tới ${h(o.phone)} để xác nhận đơn trước khi giao.`)}
      ${step(2, "Đóng gói và giao hàng", "Đơn được chuẩn bị cẩn thận và gửi tới địa chỉ của bạn.")}
      ${step(3, "Nhận hàng và thanh toán", "Bạn kiểm tra sản phẩm rồi thanh toán cho người giao hàng.")}
    </table>
  </td></tr>
  <tr><td style="padding:10px 32px 30px">
    <p style="margin:0;font-size:13px;line-height:1.65;color:#8A7468">Cần đổi thông tin hoặc huỷ đơn? Chỉ cần trả lời email này hoặc gọi <a href="tel:${h(phone.replace(/\s/g, ""))}" style="color:#8E542C">${h(phone)}</a>${hours ? ` (${h(hours)})` : ""}. Nếu bạn không đặt đơn này, hãy bỏ qua email hoặc báo để tụi mình huỷ giúp bạn.</p>
  </td></tr>
  </table>
</td></tr>
<tr><td align="center" style="padding:20px 10px 0;font-size:12px;line-height:1.7;color:#8A7468">Tóc Mây · <a href="mailto:${h(mail)}" style="color:#8A7468">${h(mail)}</a><br>Email này được gửi tự động vì bạn vừa đặt hàng tại Tóc Mây.</td></tr>
</table></td></tr></table></body></html>`;
}

async function sendEmail(order, items, contact) {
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
      html: emailHtml(order, items, contact),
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
  const overrides = await loadOverrides();
  const catalog = new Map(mergeProducts(kb.data.products, overrides).filter((p) => !p.hidden).map((p) => [String(p.id), p]));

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
  const mail = await sendEmail(order, items, kb.data.contact);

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
