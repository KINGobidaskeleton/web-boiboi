# Tiến Độ Tính Năng "Tự Thiết Kế" — Tóc Mây

**Cập nhật:** 12/12/2026
**Phạm vi:** nhánh `#/tu-thiet-ke` trong `index.html` (HTML + CSS + JS, không tách tệp).

## 1. Tổng quan luồng 9 bước

| Bước | Nội dung | Ghi chú |
| --- | --- | --- |
| 1 | Phong cách (Nữ / Nam) | Bắt buộc |
| 2 | Kiểu dáng (ngắn / trung bình / dài / mỏng) | Bắt buộc, phụ thuộc phong cách |
| 3 | Kiểu tóc (thẳng / gợn sóng / xoăn / uốn sóng) | Bắt buộc |
| 4 | Màu tóc (8 màu) | Bắt buộc |
| 5 | **Kích thước đầu (mới)** — S / M / L / Đo riêng | Chọn cỡ hoặc nhập chu vi 46–64 cm |
| 6 | Phụ kiện | Không bắt buộc, lọc theo phong cách |
| 7 | Xem lại | Bảng giá chi tiết + sửa nhanh từng mục |
| 8 | Thanh toán | Thông tin nhận tóc + phí giao dự kiến |
| 9 | Hoàn tất | Mã đơn, chi tiết đơn, tải/in/chép, thử tóc AI |

## 2. Đã hoàn thành

### A. Sửa lỗi & tài nguyên
- Hết 404 ảnh thiết kế: `IMAGE_CONFIG.design` được ánh xạ về ảnh có thật trong `images/menu/` (`wig-01` → `wig-05`) kèm chú thích để sau này thay bằng ảnh riêng trong `images/design/`.
- `getDesignerPhotoProduct` chỉ trỏ tới sản phẩm có ảnh (bỏ `wig-06`), không còn yêu cầu ảnh không tồn tại.
- Sửa đuôi ảnh menu từ `.jpg` sang `.png` cho các ảnh thực có.
- Sửa lỗi ảnh phóng to bị cắt ở khung xem trước (`overflow: hidden` → `overflow: clip`).

### B. Luồng thiết kế
- Thêm bước 5 **Kích thước**: 4 thẻ chọn cỡ, ô nhập chu vi riêng, kiểm tra hợp lệ 46–64 cm, hiển thị lỗi ngay dưới ô nhập.
- Đánh số lại toàn bộ bước 5–9 (tiêu đề, eyebrow, `data-step`, `data-name`, thanh tiến trình, `aria-valuemax`).
- **Chấm tiến trình bấm được**: quay lại các bước đã đi, có `aria-current`, trạng thái đã xong / hiện tại.
- **Tag trong khung xem trước bấm được** để nhảy về đúng bước sửa.
- Giữ lựa chọn khi lỡ tải lại trang bằng `localStorage` (chỉ lưu lựa chọn thiết kế, **không** lưu tên/SĐT/địa chỉ).
- Phụ kiện được lọc theo phong cách (kẹp ngọc trai & hoa chỉ dành cho Nữ).
- Nút "Bắt đầu lại" ở đầu trang, xoá nháp và đưa về bước 1.

### C. Xem lại, thanh toán, đơn hàng
- Bảng giá chi tiết: bộ tóc nền, kiểu dáng, kiểu tóc, màu, kích thước, từng phụ kiện, phí giao hàng.
- Tạm tính (chưa gồm phí giao) + phí giao dự kiến + tổng thanh toán khi nhận hàng.
- Miễn phí giao hàng cho đơn từ **2.000.000đ**; dưới mức đó là **30.000đ**.
- Kiểm tra form ngay trên giao diện (không dùng popup của trình duyệt): tên, SĐT Việt Nam, địa chỉ; lỗi hiển thị tại từng ô và tự xoá khi người dùng sửa.
- Chặn gửi trùng bằng cờ `isSubmittingOrder`, nút hiển thị "Đang ghi nhận…".
- Màn xác nhận: mã đơn 4 chữ số, thông tin người nhận, tạm tính, phí giao, tổng thanh toán, ghi chú.
- Lưu đơn demo vào `localStorage` (`tocmay.orders`, tối đa 20 đơn) — **không gửi lên máy chủ**.
- Nút **Sao chép mã đơn**, **In / lưu đơn** (mở cửa sổ in riêng), **Thử tóc AI với kiểu này** (mở `#/thu-toc-ai` và chọn sẵn phong cách / sản phẩm / màu gần nhất).

### D. Chất lượng & trải nghiệm
- Khung xem trước có trạng thái đang tải ảnh (shimmer), lớp phủ màu + phụ kiện trên ảnh thật.
- Nút **Tải ảnh thiết kế** (ghép ảnh + thông tin thành PNG 900×1200) và **Chép mô tả** thiết kế.
- Mobile ≤ 860px: khung xem trước thu gọn thành thẻ mini dính trên đầu (sticky), ẩn bớt nút thao tác để không chiếm chỗ.
- Bổ sung `aria-label`, `aria-live`, `aria-pressed`, `aria-invalid` cho các lựa chọn và lỗi form.
- Nội dung gợi ý viết lại theo giọng thân thiện, bỏ thuật ngữ kỹ thuật.

## 3. Tệp liên quan
- `index.html` — toàn bộ HTML/CSS/JS của tính năng.
- `images/menu/wig-01.jpg`, `wig-02.png` … `wig-05.png` — ảnh xem trước tạm thời.
- `THIET-KE-VA-QUY-CHUAN-ANH.md` — quy chuẩn ảnh (3:4, 1000×1333) khi bổ sung ảnh thiết kế thật.
- `TIEN-DO-TU-THIET-KE.md` — tệp tiến độ này.

## 4. Cách chạy & kiểm thử
1. Chạy `chay-web.bat` hoặc `powershell -NoProfile -ExecutionPolicy Bypass -File .\server.ps1`.
2. Mở `http://localhost:8080/#/tu-thiet-ke` (nếu cổng bận, dùng cổng server báo ra, ví dụ `8081`).
3. Đi hết 9 bước với cả Nữ và Nam, thử:
   - chọn "Đo riêng" rồi nhập số đo sai/đúng;
   - bấm chấm tiến trình và tag xem trước để sửa;
   - tải lại trang giữa chừng để kiểm tra khôi phục nháp;
   - để trống form thanh toán rồi gửi để xem lỗi từng ô;
   - hoàn tất đơn, sao chép mã, in đơn, mở Thử tóc AI.

## 5. Việc cần làm tiếp
- [x] Bổ sung ảnh thiết kế thật vào `images/design/` (xem mục 6 — ảnh AI dùng chung).
- [ ] Khi có backend: thay lưu đơn demo bằng API thật (hiện đơn chỉ nằm trong trình duyệt).
- [ ] Kiểm thử trình duyệt thật (Chrome/Edge/Safari, iOS/Android) cho clipboard, tải ảnh và in đơn.
- [x] Cân nhắc thêm bước xem lại phụ kiện bằng ảnh thật thay vì icon.

## 6. Bộ ảnh AI dùng chung (FLUX.1-schnell)

- Sinh bằng model FLUX.1-schnell trên HF Space `black-forest-labs-flux-1-schnell`
  (gọi qua `gradio_api/call/infer`, token `HF_TOKEN` trong `.env`), cùng tông
  kem/hồng tro với giao diện. 30 ảnh trong `images/design/` (`.webp`, 768×1024
  cho ảnh người, 768×768 cho chi tiết/cảnh).
- Gắn vào `index.html` qua hằng số `DESIGN_IMAGE_SET` + hàm `designPhotoSrc()`:
  - Bước 1 Phong cách: `gender-female.webp`, `gender-male.webp`.
  - Bước 2 Kiểu dáng: `length-f-*` / `length-m-*` (short/medium/long/thin cho Nữ và Nam).
  - Bước 3 Kiểu tóc: `texture-straight/wavy/curly/wave.webp`.
  - Bước 4 Màu tóc: `color-black/brownDark/chestnut/honey/silver/wine/roseAsh/plumBrown.webp`
    (ảnh nền sau gáy + chấm màu thật đè góc trái dưới).
  - Bước 5 Kích thước: `size-guide.webp` (mannequin + thước dây, kèm mẹo đo).
  - Bước 6 Phụ kiện: `acc-pearl/flower/headband/turban.webp`.
  - Bước 7 Xem lại: `scene-review.webp`; Bước 8 Thanh toán: `scene-payment.webp`;
    Bước 9 Hoàn tất: `scene-done.webp` (ảnh tròn trên cùng).
- Khung xem trước (`getDesignerPhotoCandidates`) ưu tiên ảnh AI theo thứ tự:
  độ dài đúng giới tính → kiểu tóc (chỉ Nữ) → ảnh phong cách → `IMAGE_CONFIG.design`
  → ảnh sản phẩm gần nhất → minh hoạ SVG.
- Ảnh thiếu/lỗi tự rơi về icon SVG (độ dài/kiểu tóc/phụ kiện) hoặc chấm màu (màu tóc),
  ảnh cảnh tự ẩn — trang không bao giờ hiện icon ảnh vỡ.
- Sinh bổ sung / sinh lại: `powershell -ExecutionPolicy Bypass -File scripts/gen-design-images.ps1`
  (script bỏ qua file đã có ≥1500 bytes, tự thử lại nhiều vòng khi Space quá tải quota).
  Lưu ý: ZeroGPU của HF giới hạn lượt/ngày cho tài khoản miễn phí; ảnh sinh dở sẽ
  tự hoàn thiện khi chạy lại script lúc quota được làm mới.
  Người dùng đã chọn tạm giữ nguyên hiện tại (8/30 ảnh AI + fallback icon/chấm màu)
  và sẽ chạy bổ sung sau khi quota hồi phục.

