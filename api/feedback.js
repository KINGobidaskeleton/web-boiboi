// Nhận báo cáo "Ảnh thử tóc bị lỗi". Trên Vercel chỉ ghi log (xem ở Project → Logs),
// không lưu ảnh: ảnh chân dung là dữ liệu cá nhân và body Vercel giới hạn 4,5 MB.
const CATEGORIES_MAX = 100;

export default function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");
  if (req.method !== "POST") return res.status(405).json({ ok: false, error: "Chỉ hỗ trợ phương thức POST." });

  let b = req.body;
  if (typeof b === "string") { try { b = JSON.parse(b); } catch { b = null; } }
  if (!b || typeof b !== "object") return res.status(400).json({ ok: false, error: "Thiếu dữ liệu gửi lên." });
  if (b.consent !== true) return res.status(400).json({ ok: false, error: "Cần đồng ý gửi báo cáo." });

  const category = String(b.category || "").slice(0, CATEGORIES_MAX);
  if (!category) return res.status(400).json({ ok: false, error: "Vui lòng chọn loại lỗi." });

  console.log("[try-on feedback]", JSON.stringify({
    category,
    note: String(b.note || "").slice(0, 1000),
    runId: b.runId ?? null,
    refProductId: b.refProductId ?? null,
    params: b.params ?? null,
  }));
  return res.status(200).json({ ok: true });
}
