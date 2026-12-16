// Upstash Redis qua REST (cài từ Vercel → Storage / Marketplace → Upstash Redis).
// Tự nhận các biến môi trường do Vercel thêm: KV_REST_API_URL/TOKEN hoặc UPSTASH_REDIS_REST_URL/TOKEN.
const URL_ = () => process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL || "";
const TOKEN = () => process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN || "";

export function redisConfigured() {
  return Boolean(URL_() && TOKEN());
}

// Chạy một loạt lệnh trong 1 request. Trả về mảng kết quả theo thứ tự.
export async function redis(commands) {
  const res = await fetch(`${URL_().replace(/\/$/, "")}/pipeline`, {
    method: "POST",
    headers: { Authorization: `Bearer ${TOKEN()}`, "Content-Type": "application/json" },
    body: JSON.stringify(commands),
    signal: AbortSignal.timeout(8000),
  });
  if (!res.ok) throw new Error(`Redis HTTP ${res.status}`);
  const out = await res.json();
  return out.map((r) => {
    if (r.error) throw new Error(`Redis: ${r.error}`);
    return r.result;
  });
}
