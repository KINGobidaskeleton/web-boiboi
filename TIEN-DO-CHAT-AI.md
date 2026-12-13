# Tiến độ & Hướng dẫn Chat box AI — Tóc Mây

## 1. Hạng mục đã hoàn thành

### Giai đoạn 1 — Nền tảng server (`server.ps1`)
- Nâng cấp `server.ps1` chạy **đồng thời bằng `RunspacePool` (2–12 luồng)**: request `/api/chat`, `/api/chat/status` và tệp tĩnh phản hồi tức thì ngay cả khi `/api/try-on` đang xử lý lâu.
- Bổ sung cấu hình `.env` / `.env.example`: `CHAT_AI_URL`, `CHAT_MODEL`, `CHAT_KEEP_ALIVE`, `CHAT_RATE_LIMIT`.
- Thêm `GET /api/chat/status`: kiểm tra Ollama có đang chạy, model đã tải và có đang nằm trên VRAM hay không.
- Thêm `POST /api/chat`:
  - Giới hạn tốc độ theo IP (`CHAT_RATE_LIMIT`, mặc định 15 tin/phút, vượt ngưỡng trả HTTP 429).
  - Lọc vai trò (chỉ giữ `user`/`assistant`, tối đa 10 lượt gần nhất), giới hạn độ dài đầu vào.
  - Ghép system prompt cố định + dữ liệu `knowledge.json` phía server (không tin giá từ client).
  - Hỗ trợ **stream NDJSON** (`stream: true`) và chế độ JSON thường.
  - Tự khớp `productIds` từ danh mục thật trong `knowledge.json` và sinh nút hành động (`#/tu-thiet-ke`, `#/thu-toc-ai`, `#/thong-tin`).
  - Tự trả HTTP 502 kèm `fallback: true` khi Ollama tắt, lỗi hoặc quá thời gian.

### Giai đoạn 2 — Tri thức & Prompt
- Tạo script `scripts/build-knowledge.ps1` trích xuất trực tiếp `PRODUCTS` (9 mẫu tóc + 3 sản phẩm chăm sóc tóc), `PRICES`, `COLORS`, `ACCESSORIES`, `DESIGN_SIZES`, phí ship (`30.000đ`, miễn phí từ `2.000.000đ`), `CONTACT_INFO` và FAQ từ `index.html` ra `knowledge.json`.
- Mỗi khi sửa sản phẩm/giá/FAQ trong `index.html`, chỉ cần chạy lại:
  ```powershell
  powershell -NoProfile -ExecutionPolicy Bypass -File scripts\build-knowledge.ps1
  ```
  `server.ps1` sẽ tự nạp lại `knowledge.json` mới nhất mà không cần khởi động lại.

### Giai đoạn 3 — Giao diện khung chat (`#chatWidget` trong `index.html`)
- Giữ nguyên vị trí, bố cục, lời chào và 3 nút gợi ý nhanh của khung **"Tóc Mây tư vấn"**.
- Nối `sendMessage` với `POST /api/chat` (streaming hiện chữ dần), có chỉ báo đang soạn / đang khởi động model, khoá nút khi đang chờ.
- Lưu & khôi phục tối đa 10 lượt hội thoại bằng `sessionStorage` (F5 giữ lại, đóng tab tự xoá) + nút xoá hội thoại trên thanh tiêu đề + liên kết **Gặp người thật**.
- Tự động quay về `chatBotReply()` cũ kèm ghi chú nhẹ khi Ollama chưa bật hoặc lỗi.
- Hiện thẻ sản phẩm bấm mở `openProductDialog(id)` và nút điều hướng ngay trong bong bóng trả lời của bot; hiển thị nội dung bằng `textContent`, tôn trọng `prefers-reduced-motion`.

---

## 2. Hướng dẫn cài Ollama Portable hoàn toàn trên ổ D (KHÔNG ghi vào ổ C)

> **Lưu ý:** Không chạy file cài đặt `OllamaSetup.exe` vì bộ cài này mặc định ghi vào `C:\Users\...\AppData` và tải model vào `C:\Users\...\.ollama`.

1. Tạo thư mục trên ổ D, ví dụ:
   - `D:\ollama` (chứa chương trình)
   - `D:\ollama\models` (chứa file model ~8 GB/model)
   - `D:\ollama\tmp` (thư mục tạm)
2. Tải bản portable **`ollama-windows-amd64.zip`** từ trang phát hành chính thức của Ollama và giải nén thẳng vào `D:\ollama\`.
3. Mở PowerShell trong `D:\ollama` và chạy với biến môi trường trỏ về ổ D:
   ```powershell
   $env:OLLAMA_MODELS = "D:\ollama\models"
   $env:OLLAMA_TMPDIR = "D:\ollama\tmp"
   .\ollama.exe serve
   ```
4. Ở một cửa sổ PowerShell khác (cũng đặt `$env:OLLAMA_MODELS = "D:\ollama\models"`), tải model chính:
   ```powershell
   $env:OLLAMA_MODELS = "D:\ollama\models"
   .\ollama.exe pull gemma3:12b
   ```
   *(Có thể tải thêm `qwen3:14b` để so sánh tiếng Việt và tốc độ theo Giai đoạn 0 trong `DAC-TA-CHAT-AI.md`.)*
5. Chạy `chay-web.bat` để khởi động web Tóc Mây và mở `http://localhost:8080/`.

---

## 3. Việc còn lại (Giai đoạn 0 & 4)
- [ ] Cài Ollama portable trên ổ D và tải `gemma3:12b` (và `qwen3:14b` nếu muốn so sánh).
- [ ] Đo VRAM thực tế khi chạy song song Thử tóc AI (FLUX) và Chat AI.
- [ ] Chạy 10 tiêu chí nghiệm thu trong `DAC-TA-CHAT-AI.md` với model thật.
- [ ] Cập nhật SĐT, email, giờ hỗ trợ thật trong `CONTACT_INFO` (`index.html`), rồi chạy lại `scripts\build-knowledge.ps1`.
