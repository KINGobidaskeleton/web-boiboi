// Chat AI tư vấn Tóc Mây trên Vercel: gọi LLM qua Hugging Face Inference Providers (dùng chung HF_TOKEN).
import { getKnowledge, resolveEnrichments } from "./_lib/knowledge.js";
import { parseBody, clientIp, rateLimit } from "./_lib/util.js";

const DEFAULT_MODELS = ["google/gemma-3-27b-it", "meta-llama/Llama-3.3-70B-Instruct"];

function models() {
  const m = (process.env.CHAT_MODEL || "").trim();
  return m ? [m, ...DEFAULT_MODELS.filter((x) => x !== m)] : DEFAULT_MODELS;
}

async function ask(model, messages, token, signal) {
  const r = await fetch("https://router.huggingface.co/v1/chat/completions", {
    method: "POST",
    headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
    body: JSON.stringify({ model, messages, temperature: 0.3, max_tokens: 400, stream: false }),
    signal,
  });
  if (!r.ok) throw new Error(`HTTP ${r.status}: ${(await r.text()).slice(0, 200)}`);
  const j = await r.json();
  return String(j?.choices?.[0]?.message?.content || "").trim();
}

export default async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");
  if (req.method === "OPTIONS") return res.status(204).end();
  if (req.method !== "POST") return res.status(405).json({ ok: false, error: "Chỉ hỗ trợ phương thức POST." });

  const rl = await rateLimit(`chat:${clientIp(req)}`, Number(process.env.CHAT_RATE_LIMIT || 15), 60);
  if (!rl.allowed) {
    res.setHeader("Retry-After", String(rl.retryAfterSec));
    return res.status(429).json({
      ok: false,
      error: `Bạn gửi tin nhắn hơi nhanh, vui lòng đợi khoảng ${rl.retryAfterSec} giây rồi thử lại nhé.`,
      retryAfterSec: rl.retryAfterSec,
    });
  }

  const body = parseBody(req);
  if (!body || !Array.isArray(body.messages) || body.messages.length === 0) {
    return res.status(400).json({ ok: false, error: "Thiếu nội dung tin nhắn." });
  }

  let clean = [];
  for (const m of body.messages) {
    const role = m?.role;
    let content = String(m?.content ?? "").trim();
    if (!content || (role !== "user" && role !== "assistant")) continue;
    if (role === "user" && content.length > 500) {
      return res.status(400).json({ ok: false, error: "Tin nhắn quá dài (tối đa 500 ký tự)." });
    }
    clean.push({ role, content: content.slice(0, 1200) });
  }
  if (!clean.length || clean[clean.length - 1].role !== "user") {
    return res.status(400).json({ ok: false, error: "Tin nhắn cuối phải đến từ người dùng." });
  }
  clean = clean.slice(-10);

  const token = (process.env.HF_TOKEN || "").trim();
  if (!token) {
    return res.status(502).json({ ok: false, fallback: true, error: "Trợ lý AI chưa được cấu hình." });
  }

  let kb;
  try { kb = getKnowledge(); } catch (e) {
    console.error("[chat] không đọc được knowledge.json:", e);
    return res.status(500).json({ ok: false, fallback: true, error: "Máy chủ chưa có dữ liệu cửa hàng." });
  }

  let system = kb.systemPrompt;
  const page = String(body.page || "").trim().slice(0, 64);
  if (page) system += `\nNgữ cảnh hiện tại: khách đang xem mục '${page}'.`;
  const messages = [{ role: "system", content: system }, ...clean];

  const signal = AbortSignal.timeout(24_000);
  const errors = [];
  for (const model of models()) {
    try {
      const reply = await ask(model, messages, token, signal);
      if (!reply) throw new Error("rỗng");
      const { productIds, actions } = resolveEnrichments(reply, kb);
      return res.status(200).json({ ok: true, reply, productIds, actions, fallback: false });
    } catch (e) {
      errors.push(`${model}: ${e?.message || e}`);
      if (signal.aborted) break;
    }
  }
  console.error("[chat] lỗi:", errors.join(" | "));
  return res.status(502).json({ ok: false, fallback: true, error: "Trợ lý AI đang tạm bận, bạn thử lại sau nhé.", details: errors });
}
