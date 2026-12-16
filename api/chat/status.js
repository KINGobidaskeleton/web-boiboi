import { getKnowledge } from "../_lib/knowledge.js";

export default function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");
  const hasToken = Boolean((process.env.HF_TOKEN || "").trim());
  let knowledgeLoaded = false;
  try { getKnowledge(); knowledgeLoaded = true; } catch {}
  // Giữ tên trường cũ (ollama*) để giao diện chat dùng được nguyên vẹn.
  res.status(200).json({
    ok: true,
    ollamaRunning: hasToken,
    modelInstalled: hasToken,
    modelLoaded: hasToken,
    model: (process.env.CHAT_MODEL || "google/gemma-3-27b-it"),
    knowledgeLoaded,
  });
}
