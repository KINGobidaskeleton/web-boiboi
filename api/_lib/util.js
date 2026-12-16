import { redis, redisConfigured } from "./redis.js";

export function setJson(res) {
  res.setHeader("Cache-Control", "no-store");
}

export function parseBody(req) {
  let b = req.body;
  if (typeof b === "string") { try { b = JSON.parse(b); } catch { return null; } }
  return b && typeof b === "object" ? b : null;
}

export function clientIp(req) {
  const xf = String(req.headers["x-forwarded-for"] || "").split(",")[0].trim();
  return xf || req.socket?.remoteAddress || "unknown";
}

export function vnd(n) {
  return String(Math.round(Number(n) || 0)).replace(/\B(?=(\d{3})+(?!\d))/g, ".") + "đ";
}

const memHits = new Map();

// Giới hạn số lượt gọi. Dùng Redis nếu có (chính xác giữa các instance), không thì dùng bộ nhớ (xấp xỉ).
export async function rateLimit(key, limit, windowSec) {
  if (limit <= 0) return { allowed: true, retryAfterSec: 0 };
  if (redisConfigured()) {
    try {
      const k = `tm:rl:${key}`;
      const [count, ttl] = await redis([["INCR", k], ["TTL", k]]);
      if (Number(count) === 1 || Number(ttl) < 0) await redis([["EXPIRE", k, windowSec]]);
      if (Number(count) > limit) return { allowed: false, retryAfterSec: Math.max(1, Number(ttl) > 0 ? Number(ttl) : windowSec) };
      return { allowed: true, retryAfterSec: 0 };
    } catch { /* rơi xuống bộ nhớ */ }
  }
  const now = Date.now();
  const list = (memHits.get(key) || []).filter((t) => t > now - windowSec * 1000);
  if (list.length >= limit) {
    memHits.set(key, list);
    return { allowed: false, retryAfterSec: Math.max(1, Math.ceil((list[0] + windowSec * 1000 - now) / 1000)) };
  }
  list.push(now);
  memHits.set(key, list);
  return { allowed: true, retryAfterSec: 0 };
}
