// Mặc định: Hugging Face (dùng HF_TOKEN). Muốn dùng nhà cung cấp khác tương thích OpenAI
// (Groq, Gemini, OpenRouter...) thì đặt CHAT_API_URL + CHAT_API_KEY + CHAT_MODEL.
export const HF_URL = "https://router.huggingface.co/v1/chat/completions";
const DEFAULT_MODELS = ["google/gemma-3-27b-it", "meta-llama/Llama-3.3-70B-Instruct"];

export function chatConfig() {
  const key = (process.env.CHAT_API_KEY || "").trim();
  const model = (process.env.CHAT_MODEL || "").trim();
  if (key) {
    return {
      url: (process.env.CHAT_API_URL || "").trim() || HF_URL,
      token: key,
      models: [model || DEFAULT_MODELS[0]],
    };
  }
  return {
    url: HF_URL,
    token: (process.env.HF_TOKEN || "").trim(),
    models: model ? [model, ...DEFAULT_MODELS.filter((x) => x !== model)] : DEFAULT_MODELS,
  };
}
