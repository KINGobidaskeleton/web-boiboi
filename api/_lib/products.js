// Ghi đè sản phẩm lưu trong Redis (hash tm:products: id → JSON). Danh mục gốc vẫn nằm ở knowledge.json / js/config.js;
// admin chỉ sửa các trường: giá, tên, mô tả, ẩn. Chưa có Redis hoặc lỗi → dùng danh mục gốc.
import { redis, redisConfigured } from "./redis.js";

export const OVERRIDE_KEY = "tm:products";

export async function loadOverrides() {
  if (!redisConfigured()) return {};
  try {
    const flat = (await redis([["HGETALL", OVERRIDE_KEY]]))[0] || [];
    const out = {};
    for (let i = 0; i < flat.length; i += 2) {
      try { out[flat[i]] = JSON.parse(flat[i + 1]); } catch { /* bỏ qua bản ghi hỏng */ }
    }
    return out;
  } catch (e) {
    console.error("[products] đọc override lỗi:", e?.message || e);
    return {};
  }
}

// Trả về danh mục đã áp dụng override (gồm cả sản phẩm bị ẩn, kèm cờ hidden).
export function mergeProducts(base, overrides) {
  return base.map((p) => {
    const o = overrides[p.id];
    return o ? { ...p, ...o, id: p.id } : p;
  });
}
