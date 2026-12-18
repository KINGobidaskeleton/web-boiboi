// Admin: xem danh mục + sửa giá/tên/mô tả/ẩn sản phẩm (lưu Redis hash tm:products).
import { redis } from "./_lib/redis.js";
import { parseBody } from "./_lib/util.js";
import { getKnowledge } from "./_lib/knowledge.js";
import { loadOverrides, OVERRIDE_KEY } from "./_lib/products.js";
import { requireAdmin } from "./_lib/adminAuth.js";

export default async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");
  const fail = (code, error) => res.status(code).json({ ok: false, error });
  if (req.method !== "GET" && req.method !== "POST") return fail(405, "Method not allowed");
  if (!(await requireAdmin(req, res))) return;

  try {
    const base = getKnowledge().data.products;
    if (req.method === "GET") {
      const products = base.map((p) => ({ id: p.id, name: p.name, price: p.price, description: p.description, image: p.image, category: p.category }));
      return res.status(200).json({ ok: true, products, overrides: await loadOverrides() });
    }

    const b = parseBody(req) || {};
    const id = String(b.id || "");
    if (!base.some((p) => String(p.id) === id)) return fail(404, "Không có sản phẩm này.");

    if (b.action === "reset") {
      await redis([["HDEL", OVERRIDE_KEY, id]]);
      return res.status(200).json({ ok: true });
    }
    if (b.action === "save") {
      const price = Number(b.price);
      const name = String(b.name ?? "").trim();
      const description = String(b.description ?? "").trim();
      if (!Number.isInteger(price) || price < 0 || price > 100_000_000) return fail(400, "Giá không hợp lệ.");
      if (name.length < 1 || name.length > 80) return fail(400, "Tên cần từ 1 đến 80 ký tự.");
      if (description.length > 400) return fail(400, "Mô tả tối đa 400 ký tự.");
      const o = { price, name, description, hidden: b.hidden === true, updatedAt: new Date().toISOString() };
      await redis([["HSET", OVERRIDE_KEY, id, JSON.stringify(o)]]);
      return res.status(200).json({ ok: true, override: o });
    }
    return fail(400, "Hành động không hợp lệ.");
  } catch (e) {
    console.error("[admin-products]", e?.message || e);
    return fail(500, "Lỗi máy chủ.");
  }
}
