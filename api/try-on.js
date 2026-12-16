// Vercel Serverless Function: ghép kiểu tóc AI qua Hugging Face ZeroGPU (Gradio).
// Ưu tiên AI local (qua tunnel, biến LOCAL_AI_URL), lỗi/offline thì fallback HF. Cần HF_TOKEN cho nhánh fallback.

import { redis, redisConfigured } from "./_lib/redis.js";

const SPACES = [
  { name: "FLUX.1-Kontext-Dev", baseUrl: "https://black-forest-labs-flux-1-kontext-dev.hf.space", kind: "flux-kontext" },
  { name: "Qwen-Image-Edit-2511", baseUrl: "https://qwen-qwen-image-edit-2511.hf.space", kind: "qwen-edit-gallery" },
  { name: "Qwen-Image-Edit", baseUrl: "https://qwen-qwen-image-edit.hf.space", kind: "qwen-edit" },
];

const BUDGET_MS = 115_000; // phải nhỏ hơn maxDuration trong vercel.json

function getToken() {
  const t = (process.env.HF_TOKEN || "").trim();
  return /^hf_x+$/.test(t) ? "" : t;
}

function roundDim(v) {
  const n = Math.round((Number(v) || 768) / 32) * 32;
  return Math.max(512, Math.min(1024, n));
}

async function runSpace(space, bytes, mime, prompt, token, w, h, deadline) {
  const started = Date.now();
  const remaining = () => Math.max(1000, deadline - Date.now());
  const headers = token ? { Authorization: `Bearer ${token}` } : {};
  const ext = mime === "image/png" ? "png" : mime === "image/webp" ? "webp" : "jpg";
  const seed = Math.floor(Math.random() * 2147483645) + 1;

  // 1) Upload ảnh
  const form = new FormData();
  form.append("files", new Blob([bytes], { type: mime }), `portrait.${ext}`);
  const up = await fetch(`${space.baseUrl}/gradio_api/upload`, {
    method: "POST", headers, body: form, signal: AbortSignal.timeout(remaining()),
  });
  if (!up.ok) throw new Error(`Upload lỗi HTTP ${up.status}`);
  const upJson = await up.json();
  const path = Array.isArray(upJson) ? upJson[0] : upJson;
  if (!path) throw new Error("Upload không trả về đường dẫn tệp.");

  const fileData = {
    path,
    url: `${space.baseUrl}/gradio_api/file=${path}`,
    orig_name: `portrait.${ext}`,
    mime_type: mime,
    is_stream: false,
    meta: { _type: "gradio.FileData" },
  };

  let data;
  if (space.kind === "flux-kontext") {
    data = [fileData, prompt, seed, false, 2.8, 28];
  } else if (space.kind === "qwen-edit") {
    data = [fileData, prompt, seed, false, 4.0, 36, false];
  } else {
    data = [[{ image: fileData, caption: null }], prompt, seed, false, 4.0, 36, h, w, false];
  }

  // 2) Gửi job
  const call = await fetch(`${space.baseUrl}/gradio_api/call/infer`, {
    method: "POST",
    headers: { ...headers, "Content-Type": "application/json" },
    body: JSON.stringify({ data }),
    signal: AbortSignal.timeout(remaining()),
  });
  if (!call.ok) throw new Error(`Gọi infer lỗi HTTP ${call.status}: ${(await call.text()).slice(0, 200)}`);
  const { event_id: eventId } = await call.json();
  if (!eventId) throw new Error("Không nhận được event_id.");

  // 3) Đọc luồng SSE tới khi có "complete" / "error"
  const sse = await fetch(`${space.baseUrl}/gradio_api/call/infer/${eventId}`, {
    headers, signal: AbortSignal.timeout(remaining()),
  });
  if (!sse.ok) throw new Error(`SSE lỗi HTTP ${sse.status}`);

  const reader = sse.body.getReader();
  const decoder = new TextDecoder();
  let buf = "", current = "", completeJson = null, errorDetail = null;
  outer: while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    buf += decoder.decode(value, { stream: true });
    let idx;
    while ((idx = buf.indexOf("\n")) >= 0) {
      const line = buf.slice(0, idx).replace(/\r$/, "");
      buf = buf.slice(idx + 1);
      if (line.startsWith("event:")) current = line.slice(6).trim();
      else if (line.startsWith("data:")) {
        const part = line.slice(5).trim();
        if (current === "complete") { completeJson = part; break outer; }
        if (current === "error") { errorDetail = part; break outer; }
      }
    }
  }
  try { await reader.cancel(); } catch {}

  if (errorDetail !== null) throw new Error(`${space.name} trả về lỗi: ${errorDetail}`);
  if (!completeJson) throw new Error(`${space.name} đóng kết nối trước khi trả ảnh.`);

  const result = JSON.parse(completeJson);
  let img = null;
  if (space.kind === "qwen-edit-gallery") {
    const first = result?.[0]?.[0];
    img = first?.image || first;
  } else {
    img = result?.[0];
  }
  let outUrl = img?.url || (img?.path ? `${space.baseUrl}/gradio_api/file=${img.path}` : "");
  if (!outUrl) throw new Error(`${space.name} không có đường dẫn ảnh đầu ra.`);

  // 4) Tải ảnh kết quả, trả về dạng data URL
  const imgRes = await fetch(outUrl, { headers, signal: AbortSignal.timeout(remaining()) });
  if (!imgRes.ok) throw new Error(`Không tải được ảnh kết quả (HTTP ${imgRes.status}).`);
  const outBytes = Buffer.from(await imgRes.arrayBuffer());
  const outMime = imgRes.headers.get("content-type")?.split(";")[0] || "image/png";

  return {
    imageDataUrl: `data:${outMime};base64,${outBytes.toString("base64")}`,
    modelUsed: space.name,
    seed,
    elapsedMs: Date.now() - started,
  };
}

async function runLocal(rawBody, deadline) {
  const base = (process.env.LOCAL_AI_URL || "").trim().replace(/\/+$/, "");
  if (!base) return null;
  const payload = { ...rawBody };
  if (rawBody.userImageBase64) {
    payload.imageBase64 = rawBody.userImageBase64;
    if (rawBody.localPrompt) payload.prompt = rawBody.localPrompt;
  }
  const limit = Math.min(Number(process.env.LOCAL_AI_TIMEOUT_MS) || 100_000, deadline - Date.now() - 3000);
  const r = await fetch(`${base}/api/try-on`, {
    method: "POST",
    headers: { "Content-Type": "application/json", "ngrok-skip-browser-warning": "1" },
    body: JSON.stringify(payload),
    signal: AbortSignal.timeout(Math.max(1000, limit)),
  });
  const text = await r.text();
  let j = null; try { j = JSON.parse(text); } catch {}
  if (r.status === 200 && j?.ok && j.imageDataUrl) return { status: 200, body: j };
  if (r.status === 400 || r.status === 422) {
    return { status: r.status, body: { ok: false, error: j?.detail || "Ảnh đầu vào không hợp lệ.", errorCode: j?.errorCode || "INVALID_INPUT" } };
  }
  throw new Error(`Local AI HTTP ${r.status}: ${text.slice(0, 150)}`);
}

const LOCK_KEY = "tryon:busy";
const LOCK_TTL_S = 120;

// Chỉ cho 1 lượt tạo ảnh chạy cùng lúc (GPU local chỉ làm được 1 ảnh/lần).
export default async function handler(req, res) {
  if (req.method !== "POST" || !redisConfigured() || !(process.env.LOCAL_AI_URL || "").trim()) {
    return handle(req, res);
  }
  const owner = `${Date.now()}-${Math.random().toString(36).slice(2)}`;
  let locked = false;
  try {
    const [ok] = await redis([["SET", LOCK_KEY, owner, "NX", "EX", LOCK_TTL_S]]);
    if (ok !== "OK") {
      res.setHeader("Cache-Control", "no-store");
      return res.status(429).json({ ok: false, busy: true, error: "Đang có người khác tạo ảnh AI. Bạn vui lòng chờ khoảng 1 phút rồi bấm Thử lại nhé." });
    }
    locked = true;
  } catch {
    // Redis lỗi thì bỏ qua khóa, vẫn xử lý bình thường
  }
  try {
    return await handle(req, res);
  } finally {
    if (locked) {
      try {
        const [cur] = await redis([["GET", LOCK_KEY]]);
        if (cur === owner) await redis([["DEL", LOCK_KEY]]);
      } catch {}
    }
  }
}

async function handle(req, res) {
  res.setHeader("Cache-Control", "no-store");
  if (req.method === "OPTIONS") return res.status(204).end();
  if (req.method !== "POST") return res.status(405).json({ ok: false, error: "Chỉ hỗ trợ phương thức POST." });

  let body = req.body;
  if (typeof body === "string") { try { body = JSON.parse(body); } catch { body = null; } }
  if (!body) return res.status(400).json({ ok: false, error: "Thiếu dữ liệu gửi lên." });

  const imageData = String(body.imageBase64 || "");
  const prompt = String(body.prompt || "");
  if (!imageData || !prompt.trim()) {
    return res.status(400).json({ ok: false, error: "Vui lòng gửi kèm ảnh chân dung và thông tin kiểu tóc." });
  }

  let mime = "image/jpeg", b64 = imageData;
  const m = imageData.match(/^data:(image\/[a-zA-Z0-9.+-]+);base64,(.+)$/s);
  if (m) { mime = m[1]; b64 = m[2]; }
  const bytes = Buffer.from(b64, "base64");
  if (!bytes.length) return res.status(400).json({ ok: false, error: "Ảnh gửi lên không đúng định dạng base64." });
  if (bytes.length > 10 * 1024 * 1024) return res.status(413).json({ ok: false, error: "Ảnh quá lớn (tối đa 10 MB)." });

  const token = getToken();
  const w = roundDim(body.width), h = roundDim(body.height);
  const deadline = Date.now() + BUDGET_MS;
  const errors = [];

  try {
    const local = await runLocal(body, deadline);
    if (local) return res.status(local.status).json(local.body);
  } catch (e) {
    errors.push(`Local AI: ${e?.message || e}`);
  }

  for (let i = 0; i < SPACES.length; i++) {
    if (deadline - Date.now() < 5000) break;
    try {
      const out = await runSpace(SPACES[i], bytes, mime, prompt, token, w, h, deadline);
      return res.status(200).json({ ok: true, ...out, usedFallback: i > 0 });
    } catch (e) {
      errors.push(`${SPACES[i].name}: ${e?.message || e}`);
    }
  }

  const friendly = token
    ? "Các hệ thống AI miễn phí hiện đang bận hoặc tạm hết lượt ZeroGPU trong ngày. Bạn vui lòng chờ một lát rồi bấm Tạo lại nhé."
    : "Chưa cấu hình HF_TOKEN trên Vercel (Settings → Environment Variables) hoặc máy chủ AI đang quá tải.";
  return res.status(502).json({ ok: false, error: friendly, details: errors });
}
