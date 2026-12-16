// Danh sách nhà cung cấp LLM, thử lần lượt từ trên xuống (nhà nào hết credit/lỗi thì sang nhà kế tiếp).
// Đặt biến môi trường trên Vercel cho nhà nào muốn dùng (có gói miễn phí):
//   GROQ_API_KEY        -> Groq        (https://console.groq.com/keys)
//   GEMINI_API_KEY      -> Google Gemini (https://aistudio.google.com/apikey)
//   OPENROUTER_API_KEY  -> OpenRouter  (model ":free")
//   CHAT_API_URL + CHAT_API_KEY + CHAT_MODEL -> nhà cung cấp tương thích OpenAI bất kỳ
//   HF_TOKEN            -> Hugging Face (cần còn credit, nếu hết sẽ báo 402)
export const HF_URL = "https://router.huggingface.co/v1/chat/completions";
const HF_MODELS = ["google/gemma-3-27b-it", "meta-llama/Llama-3.3-70B-Instruct"];

const env = (k) => (process.env[k] || "").trim();

export function chatProviders() {
  const list = [];
  const customKey = env("CHAT_API_KEY");
  if (customKey) {
    list.push({
      name: "custom",
      url: env("CHAT_API_URL") || HF_URL,
      token: customKey,
      models: [env("CHAT_MODEL") || HF_MODELS[0]],
    });
  }
  if (env("GROQ_API_KEY")) {
    list.push({
      name: "groq",
      url: "https://api.groq.com/openai/v1/chat/completions",
      token: env("GROQ_API_KEY"),
      models: [env("GROQ_MODEL") || "llama-3.3-70b-versatile", "llama-3.1-8b-instant"],
    });
  }
  if (env("GEMINI_API_KEY")) {
    list.push({
      name: "gemini",
      url: "https://generativelanguage.googleapis.com/v1beta/openai/chat/completions",
      token: env("GEMINI_API_KEY"),
      models: [env("GEMINI_MODEL") || "gemini-2.0-flash", "gemini-1.5-flash"],
    });
  }
  if (env("OPENROUTER_API_KEY")) {
    list.push({
      name: "openrouter",
      url: "https://openrouter.ai/api/v1/chat/completions",
      token: env("OPENROUTER_API_KEY"),
      models: [env("OPENROUTER_MODEL") || "meta-llama/llama-3.3-70b-instruct:free"],
    });
  }
  if (env("HF_TOKEN")) {
    const model = env("CHAT_MODEL");
    list.push({
      name: "huggingface",
      url: HF_URL,
      token: env("HF_TOKEN"),
      models: model ? [model, ...HF_MODELS.filter((x) => x !== model)] : HF_MODELS,
    });
  }
  return list;
}

// Giữ tương thích với nơi khác còn gọi chatConfig() (ví dụ /api/chat/status).
export function chatConfig() {
  const p = chatProviders()[0];
  return p ? { url: p.url, token: p.token, models: p.models } : { url: HF_URL, token: "", models: HF_MODELS };
}
