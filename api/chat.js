// Chat AI tư vấn Tóc Mây trên Vercel: gọi LLM qua Hugging Face Inference Providers (dùng chung HF_TOKEN).
import { getKnowledge, resolveEnrichments } from "./_lib/knowledge.js";
import { chatProviders } from "./_lib/chatconfig.js";
import { parseBody, clientIp, rateLimit } from "./_lib/util.js";

async function ask(url, model, messages, token, signal) {
  const r = await fetch(url, {
    method: "POST",
    headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
    body: JSON.stringify({ model, messages, temperature: 0.3, max_tokens: 400, stream: false }),
    signal,
  });
  if (!r.ok) throw new Error(`HTTP ${r.status}: ${(await r.text()).slice(0, 200)}`);
  const j = await r.json();
  return String(j?.choices?.[0]?.message?.content || "").trim();
}

// Model mặc định có thể bị nhà cung cấp gỡ (404): hỏi danh sách model hiện có và chọn model chat phù hợp.
const modelCache = new Map();
async function discoverModel(p, signal) {
  if (modelCache.has(p.name)) return modelCache.get(p.name);
  let pick = "";
  try {
    const r = await fetch(p.url.replace(/\/chat\/completions$/, "/models"), {
      headers: { Authorization: `Bearer ${p.token}` },
      signal,
    });
    if (r.ok) {
      const j = await r.json();
      const ids = (j?.data || j?.models || [])
        .map((m) => String(m.id || m.name || "").replace(/^models\//, ""))
        .filter((id) => id && !/whisper|guard|tts|embed|vision-preview|image|audio|orpheus|safeguard|distil/i.test(id));
      const prefs = [/llama-3\.3-70b/i, /gemini-2\.5-flash(?!-)/i, /gemini-2\.0-flash(?!-)/i, /gemini.*flash/i, /llama.*70b/i, /llama.*8b/i, /gemma/i, /./];
      for (const re of prefs) { pick = ids.find((id) => re.test(id)) || ""; if (pick) break; }
    }
  } catch { /* bỏ qua */ }
  modelCache.set(p.name, pick);
  return pick;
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

  const providers = chatProviders();
  if (!providers.length) {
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
  outer: for (const p of providers) {
    for (const model of p.models) {
      try {
        const reply = await ask(p.url, model, messages, p.token, signal);
        if (!reply) throw new Error("rỗng");
        const { productIds, actions } = resolveEnrichments(reply, kb);
        return res.status(200).json({ ok: true, reply, productIds, actions, fallback: false });
      } catch (e) {
        const msg = String(e?.message || e);
        errors.push(`${p.name}/${model}: ${msg}`);
        if (signal.aborted) break outer;
        // Hết credit / sai key / hết hạn mức: đổi model cùng nhà cũng vô ích, sang nhà kế tiếp.
        if (/HTTP 404/.test(msg)) {
          const alt = await discoverModel(p, signal);
          if (alt && !p.models.includes(alt)) {
            try {
              const reply = await ask(p.url, alt, messages, p.token, signal);
              if (reply) {
                const { productIds, actions } = resolveEnrichments(reply, kb);
                return res.status(200).json({ ok: true, reply, productIds, actions, fallback: false });
              }
            } catch (e2) { errors.push(`${p.name}/${alt}: ${e2?.message || e2}`); }
          }
          break;
        }
        if (/HTTP (401|402|403|429)/.test(msg)) break;
      }
    }
  }
  console.error("[chat] lỗi:", errors.join(" | "));
  return res.status(502).json({ ok: false, fallback: true, error: "Trợ lý AI đang tạm bận, bạn thử lại sau nhé.", details: errors });
}
