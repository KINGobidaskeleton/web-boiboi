// Công khai: trả các chỉnh sửa sản phẩm do admin lưu (giá, tên, mô tả, ẩn). Trình duyệt áp lên danh mục gốc.
import { loadOverrides } from "./_lib/products.js";

export default async function handler(req, res) {
  if (req.method !== "GET") return res.status(405).json({ ok: false });
  res.setHeader("Cache-Control", "public, s-maxage=20, stale-while-revalidate=120");
  res.status(200).json({ ok: true, overrides: await loadOverrides() });
}
