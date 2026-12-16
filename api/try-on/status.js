export default function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");
  const t = (process.env.HF_TOKEN || "").trim();
  res.status(200).json({
    ok: true,
    hasToken: Boolean(t) && !/^hf_x+$/.test(t),
    models: ["FLUX.1-Kontext-Dev", "Qwen-Image-Edit-2511", "Qwen-Image-Edit"],
  });
}
