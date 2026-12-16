// Bộ đếm lượt truy cập. Cần Upstash Redis (Vercel → Storage → Upstash Redis); chưa cài thì trả 503
// và giao diện giữ dấu "—".
import { redis, redisConfigured } from "./_lib/redis.js";
import { parseBody } from "./_lib/util.js";

const VN_OFFSET_MS = 7 * 3600 * 1000; // múi giờ Việt Nam (UTC+7)
const dayKey = (d) => `tm:visits:day:${d.toISOString().slice(0, 10)}`;
const num = (v) => Number(v) || 0;

function daysBetween(from, to) {
  const out = [];
  for (let t = from.getTime(); t <= to.getTime(); t += 86400000) out.push(new Date(t));
  return out;
}

export default async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");
  if (req.method !== "GET" && req.method !== "POST") {
    return res.status(405).json({ ok: false, error: "Method not allowed" });
  }
  if (!redisConfigured()) {
    return res.status(503).json({ ok: false, error: "Chưa cấu hình Redis cho bộ đếm." });
  }

  let visitorId = "", wantHit = false;
  if (req.method === "POST") {
    const b = parseBody(req);
    if (b && /^[A-Za-z0-9-]{8,64}$/.test(String(b.id || ""))) visitorId = String(b.id);
    wantHit = b?.hit === true;
  }

  try {
    const now = Date.now();
    const vn = new Date(now + VN_OFFSET_MS);
    const today = new Date(Date.UTC(vn.getUTCFullYear(), vn.getUTCMonth(), vn.getUTCDate()));

    if (visitorId) {
      const cmds = [
        ["ZADD", "tm:visits:online", now, visitorId],
        ["ZREMRANGEBYSCORE", "tm:visits:online", "-inf", now - 120_000],
      ];
      if (wantHit) cmds.push(["SET", `tm:visits:hit:${visitorId}`, "1", "NX", "EX", 1800]); // 1 lượt / 30 phút / trình duyệt
      const r = await redis(cmds);
      if (wantHit && r[2] === "OK") {
        await redis([
          ["INCR", dayKey(today)],
          ["INCR", "tm:visits:total"],
          ["SETNX", "tm:visits:since", today.toISOString().slice(0, 10)],
        ]);
      }
    }

    // Tuần (từ thứ Hai), tháng này, tháng trước
    const weekStart = new Date(today.getTime() - ((today.getUTCDay() + 6) % 7) * 86400000);
    const monthStart = new Date(Date.UTC(today.getUTCFullYear(), today.getUTCMonth(), 1));
    const prevStart = new Date(Date.UTC(today.getUTCFullYear(), today.getUTCMonth() - 1, 1));
    const prevEnd = new Date(monthStart.getTime() - 86400000);
    const monthDays = daysBetween(monthStart, today);
    const prevDays = daysBetween(prevStart, prevEnd);
    const weekDays = daysBetween(weekStart, today);
    const allKeys = [...new Set([...monthDays, ...prevDays, ...weekDays].map(dayKey))];

    const [total, since, vals, online] = await redis([
      ["GET", "tm:visits:total"],
      ["GET", "tm:visits:since"],
      ["MGET", ...allKeys],
      ["ZCOUNT", "tm:visits:online", now - 120_000, "+inf"],
    ]);
    const byKey = Object.fromEntries(allKeys.map((k, i) => [k, num(vals[i])]));
    const sum = (days) => days.reduce((a, d) => a + (byKey[dayKey(d)] || 0), 0);

    return res.status(200).json({
      ok: true,
      online: Math.max(1, num(online)),
      today: byKey[dayKey(today)] || 0,
      week: sum(weekDays),
      month: sum(monthDays),
      prevMonth: sum(prevDays),
      total: num(total),
      since: since || today.toISOString().slice(0, 10),
    });
  } catch (e) {
    console.error("[visits]", e);
    return res.status(502).json({ ok: false, error: "Không đọc được bộ đếm." });
  }
}
