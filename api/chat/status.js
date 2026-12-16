import { getKnowledge } from "../_lib/knowledge.js";
import { chatConfig } from "../_lib/chatconfig.js";

export default function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");
  const cfg = chatConfig();
  const hasToken = Boolean(cfg.token);
  let knowledgeLoaded = false;
  try { getKnowledge(); knowledgeLoaded = true; } catch {}
  // Giữ tên trường cũ (ollama*) để giao diện chat dùng được nguyên vẹn.
  res.status(200).json({
    ok: true,
    ollamaRunning: hasToken,
    modelInstalled: hasToken,
    modelLoaded: hasToken,
    model: cfg.models[0],
    knowledgeLoaded,
  });
}
