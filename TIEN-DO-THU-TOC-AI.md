# Tiến Độ Tính Năng "Thử Tóc AI" — Tóc Mây

**Cập nhật:** 10/12/2026

## 1. Đã hoàn thành hôm nay
- **Chốt đặc tả tính năng (Phạm vi demo đồ án, 0 đồng, không cài thêm phần mềm):**
  - Mục mới **Thử tóc AI** (`#/thu-toc-ai`) trên thanh điều hướng & chân trang.
  - Bước 1: Tải ảnh chân dung (kéo thả / chọn file, tự tối ưu kích thước bằng Canvas).
  - Bước 2: **Tách riêng 2 tab `Nữ` và `Nam`**, lọc trực tiếp từ mảng `PRODUCTS` trong `index.html`, kèm **tùy chọn màu tóc** theo đúng sản phẩm.
  - Kết quả: **Thanh kéo so sánh Trước / Sau** (không có nút tải ảnh), thẻ thông tin gồm **tên kiểu tóc, màu đã chọn, giá tiền, nút mở trực tiếp sản phẩm đó trong shop**, nút **Tạo lại** và nút **Chọn kiểu tóc khác**.
- **Backend thuần PowerShell (`server.ps1` + `chay-web.bat`):**
  - Không cần cài Node.js hay Python; chạy trực tiếp trên PowerShell có sẵn của Windows.
  - Phục vụ web tĩnh + hỗ trợ `Range` cho audio MP3 + chặn truy cập HTTP tới `.env` / `server.ps1` (`403 Forbidden`).
  - Xử lý ảnh hoàn toàn trên **RAM** (không ghi tệp tạm ra ổ đĩa).
  - Cơ chế dự phòng tự động (**Cách A**): `FLUX.1-Kontext-Dev` → `Qwen-Image-Edit-2511` → `Qwen-Image-Edit`.
- **Khóa khuôn mặt gốc (Face-Lock Compositing — MediaPipe 478 Landmarks):**
  - Đã kiểm thử thực tế thành công: giữ nguyên 100% mắt, mũi, môi, cấu trúc khuôn mặt và làn da thật của người dùng; hòa trộn mượt với phần tóc mới do AI tạo.
  - Có sẵn công tắc **"Khóa khuôn mặt gốc"** ngay dưới ảnh kết quả để so sánh trực tiếp khi thuyết trình.
- **Nâng cấp khớp kiểu tóc & màu sắc (đã code xong, chờ test khi hồi quota):**
  - Tự động ghép **ảnh mẫu sản phẩm thật** trong `images/menu/` (ưu tiên đúng biến thể màu nếu có) làm ảnh tham chiếu (Reference Diptych) gửi kèm ảnh người dùng.
  - Tự động tách nửa chân dung và căn chỉnh khớp 100% khung hình ảnh gốc để thanh kéo Trước/Sau không bị lệch.
  - Cập nhật mô tả chi tiết khớp ảnh thật (`wig-01` → `wig-05`) + điều chỉnh viền trên Face-Lock an toàn cho **tóc mái thưa** (Bangs-Safe).

## 2. Danh sách tệp trong dự án (`D:\PROJECT\web-boiboi-main`)
- `index.html` — Đã tích hợp đầy đủ UI, CSS, MediaPipe Face-Lock, Reference Diptych và logic gọi API.
- `server.ps1` — Server web local + AI proxy thuần PowerShell.
- `chay-web.bat` — File nhấp đúp để khởi chạy nhanh web local.
- `.env` — Chứa `HF_TOKEN` cục bộ (đã đưa vào `.gitignore`, tuyệt đối không đẩy lên Git).
- `.env.example` — Mẫu cấu hình biến môi trường.
- `.gitignore` — Đã bổ sung `.env` và `.env.local`.
- `TIEN-DO-THU-TOC-AI.md` — File ghi nhận tiến độ này.

## 3. Cách chạy lại lần sau
1. Nhấp đúp [chay-web.bat](chay-web.bat) (hoặc chạy `powershell -NoProfile -ExecutionPolicy Bypass -File D:\PROJECT\web-boiboi-main\server.ps1`).
2. Mở trình duyệt tại: `http://localhost:8080/#/thu-toc-ai`.

## 4. Việc cần làm tiếp ở phiên sau
- [ ] Khi hạn mức Hugging Face ZeroGPU hồi lại (sau ~24h), test kiểm chứng bản **Reference Diptych + Bangs-Safe Face-Lock** trên `Mây Chiều`, `Hạt Dẻ`, `Gió Nhẹ` với nhiều màu tóc khác nhau.
- [ ] Nếu muốn tiết kiệm quota ZeroGPU hơn: giảm `steps` của `FLUX.1-Kontext-Dev` từ `28` xuống `20` trong `server.ps1`.
- [ ] Kiểm tra & đồng bộ lại ảnh + mô tả chữ của `wig-02` → `wig-05` trong `PRODUCTS` (vì ảnh thật hiện tại khác với mô tả chữ cũ) và bổ sung ảnh thật cho `wig-06` → `wig-10` nếu cần.
- [ ] *(Tùy chọn cho ngày bảo vệ đồ án)* Bổ sung tùy chọn gọi API ổn định không giới hạn ZeroGPU theo ngày (ví dụ OpenRouter / fal.ai với `Gemini 2.5 Flash Image`).
