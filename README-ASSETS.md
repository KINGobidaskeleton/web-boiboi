# Danh sách ảnh & nhạc cần chuẩn bị

Thư mục gốc: `D:\test\toc-may`

Tất cả đường dẫn đang được khai báo ở object `IMAGE_CONFIG` / `PRODUCTS` / `AUDIO_TRACKS` **ở đầu file `index.html`**.

> Bố cục giao diện và quy chuẩn crop ảnh sản phẩm được ghi chi tiết trong `THIET-KE-VA-QUY-CHUAN-ANH.md`.

Đường dẫn mẫu dùng đuôi `.jpg`, nhưng trang tự thử tiếp `.webp`, `.png`, `.jpeg` nếu không tìm thấy ảnh JPG. Có thể lưu ảnh WebP với cùng tên gốc mà không phải sửa code. Ảnh menu và ảnh xem trước thiết kế dùng `object-fit: contain` để hiển thị trọn bộ tóc. Nếu không tìm thấy ở cả các đuôi này, khung be sẽ hiện tên file cần chuẩn bị.

## Logo Tóc Mây

- `images/brand/logo-mark.svg` — bản vector gốc.
- `images/brand/logo-mark-2048.png` — PNG trong suốt 2048 × 2048.
- `images/brand/logo-toc-may-fullhd.png` — PNG nền kem 1920 × 1080.
- `images/brand/logo-toc-may.pdf` — PDF vector khổ ngang 16:9.

## 1. Hero & giới thiệu

| File | Kích thước gợi ý | Dùng ở đâu |
|---|---:|---|
| `images/hero/hero-main.jpg` | 1600 × 2000 (4:5) | Ảnh lớn trang chủ **và** màn mở đầu |
| `images/about/about-story.jpg` | 1200 × 1500 (4:5) | Ảnh cạnh câu chuyện thương hiệu |
| `images/about/about-store.jpg` | 1200 × 1500 (4:5) | Ảnh không gian tiệm ở trang Thông tin |

> `images/hero/hero-main.jpg` hiện đã có ảnh tóc dài nhìn từ phía sau (ảnh stock Pexels, 1200 × 1600) để xem trước bố cục. Khi có ảnh của tiệm, chỉ cần ghi đè đúng tên file — nên chụp dọc 4:5, tông ấm, thấy rõ mái tóc và không cắt mất đỉnh đầu.

## 2. Menu tóc — 10 ảnh gốc + 2 mẫu Trẻ em

| File | Kích thước gợi ý |
|---|---:|
| `images/menu/wig-01.jpg` | 900 × 1200 |
| `images/menu/wig-02.jpg` | 900 × 1200 |
| `images/menu/wig-03.jpg` | 900 × 1200 |
| `images/menu/wig-04.jpg` | 900 × 1200 |
| `images/menu/wig-05.jpg` | 900 × 1200 |
| `images/menu/wig-06.jpg` | 900 × 1200 |
| `images/menu/wig-07.jpg` | 900 × 1200 |
| `images/menu/wig-08.jpg` | 900 × 1200 |
| `images/menu/wig-09.jpg` | 900 × 1200 |
| `images/menu/wig-10.jpg` | 900 × 1200 |

Thư viện hiện có 2 mẫu dành cho trẻ em: **Bé Mây** (tóc bob ngắn, dùng ảnh wig-03 làm ảnh kiểu tóc) và **Sóng Nhỏ** (tóc ngang vai, dùng ảnh wig-02 làm ảnh kiểu tóc). Ảnh sản phẩm hiển thị trọn trong khung tỷ lệ 3:4. Khi có ảnh chụp riêng cho trẻ em, có thể thay đường dẫn của hai mẫu này trong `PRODUCTS`.

Ảnh nên chụp dọc, thấy rõ phần tóc và khuôn mặt; tránh crop mất đỉnh đầu.

**Ảnh chi tiết trong hộp sản phẩm:** đặt cùng thư mục và nối tiếp tên gốc. Mây Chiều (`wig-01`) hiện có 4 góc cho mỗi màu:

```
images/menu/wig-01.jpg      ảnh người mẫu
images/menu/wig-01-2.jpg    mặt trước / sau
images/menu/wig-01-3.jpg    quà tặng combo
images/menu/wig-01-4.jpg    chi tiết chất liệu
```

Số góc khai báo bằng `imageCount` trong `PRODUCTS`. Các mẫu còn lại mặc định 7 góc (`wig-02` … `wig-10`) nếu có đủ ảnh; ảnh thiếu sẽ hiện ô đánh số để bổ sung sau.

Bộ Mây Chiều dùng chung một khung vuông **1000 × 1000 px** cho cả 4 ảnh ở mỗi màu. Ảnh người mẫu được cắt bớt nền phía trên nhưng giữ trọn dáng; không thêm viền/nền phụ.

**Ảnh theo màu tóc cho mọi sản phẩm:** mỗi màu có thể có bộ 7 ảnh, ví dụ:

```
wig-02-black.webp
wig-02-black-2.webp
...
wig-02-black-7.webp
```

Thay `black` bằng ID màu: `black`, `brownDark`, `chestnut`, `honey`, `silver`, `wine`, `roseAsh` hoặc `plumBrown`. Mỗi sản phẩm chỉ cần biến thể cho các màu được khai báo cho bộ tóc đó; màu đầu tiên dùng ảnh gốc. Hiện có biến thể: Mây Chiều (`wig-01`) — `honey`, `plumBrown`; Hạt Dẻ (`wig-02`) — `chestnut`, `black`; Sương Mai (`wig-03`) — `brownDark`, `silver`; Gió Nhẹ (`wig-04`) — `chestnut`, `wine`; Đêm Mềm (`wig-05`) — `brownDark`; Mưa Nhỏ (`wig-06`) — `black`, `silver`. Ảnh gốc sản phẩm còn lại chưa có trong thư mục; khi thêm ảnh, đặt biến thể theo cùng quy tắc. Nếu thiếu bộ màu, trang giữ ảnh gốc và báo rõ ảnh màu đó chưa có.

## 3. Ảnh xem trước khi tự thiết kế — 32 ảnh

Mỗi ảnh tương ứng một tổ hợp **giới tính + độ dài + kiểu tóc**. Màu tóc không nằm trong tên file; website hiển thị màu bằng ô màu bên cạnh. Nếu thiếu ảnh đúng tổ hợp, bản xem trước dùng ảnh chụp thật gần nhất trong Menu tóc; SVG chỉ còn là phương án cuối khi không có ảnh chụp nào tải được.

Kích thước gợi ý chung: **900 × 1200 (3:4)**. Ảnh xem trước dùng `object-fit: contain` để giữ trọn tóc, không crop đỉnh hoặc đuôi. Nên chụp cùng góc và phông nền để khi đổi lựa chọn không bị nhảy.

### Nữ

| File | Tổ hợp |
|---|---|
| `images/design/female-short-straight.jpg` | Nữ · Ngắn · Thẳng |
| `images/design/female-short-wavy.jpg` | Nữ · Ngắn · Xoăn nhẹ |
| `images/design/female-short-curly.jpg` | Nữ · Ngắn · Xoăn lọn |
| `images/design/female-short-wave.jpg` | Nữ · Ngắn · Uốn sóng |
| `images/design/female-medium-straight.jpg` | Nữ · Trung bình · Thẳng |
| `images/design/female-medium-wavy.jpg` | Nữ · Trung bình · Xoăn nhẹ |
| `images/design/female-medium-curly.jpg` | Nữ · Trung bình · Xoăn lọn |
| `images/design/female-medium-wave.jpg` | Nữ · Trung bình · Uốn sóng |
| `images/design/female-long-straight.jpg` | Nữ · Dài · Thẳng |
| `images/design/female-long-wavy.jpg` | Nữ · Dài · Xoăn nhẹ |
| `images/design/female-long-curly.jpg` | Nữ · Dài · Xoăn lọn |
| `images/design/female-long-wave.jpg` | Nữ · Dài · Uốn sóng |
| `images/design/female-thin-straight.jpg` | Nữ · Bán trọc · Thẳng |
| `images/design/female-thin-wavy.jpg` | Nữ · Bán trọc · Xoăn nhẹ |
| `images/design/female-thin-curly.jpg` | Nữ · Bán trọc · Xoăn lọn |
| `images/design/female-thin-wave.jpg` | Nữ · Bán trọc · Uốn sóng |

### Nam

| File | Tổ hợp |
|---|---|
| `images/design/male-short-straight.jpg` | Nam · Ngắn · Thẳng |
| `images/design/male-short-wavy.jpg` | Nam · Ngắn · Xoăn nhẹ |
| `images/design/male-short-curly.jpg` | Nam · Ngắn · Xoăn lọn |
| `images/design/male-short-wave.jpg` | Nam · Ngắn · Uốn sóng |
| `images/design/male-medium-straight.jpg` | Nam · Trung bình · Thẳng |
| `images/design/male-medium-wavy.jpg` | Nam · Trung bình · Xoăn nhẹ |
| `images/design/male-medium-curly.jpg` | Nam · Trung bình · Xoăn lọn |
| `images/design/male-medium-wave.jpg` | Nam · Trung bình · Uốn sóng |
| `images/design/male-long-straight.jpg` | Nam · Dài · Thẳng |
| `images/design/male-long-wavy.jpg` | Nam · Dài · Xoăn nhẹ |
| `images/design/male-long-curly.jpg` | Nam · Dài · Xoăn lọn |
| `images/design/male-long-wave.jpg` | Nam · Dài · Uốn sóng |
| `images/design/male-thin-straight.jpg` | Nam · Bán trọc · Thẳng |
| `images/design/male-thin-wavy.jpg` | Nam · Bán trọc · Xoăn nhẹ |
| `images/design/male-thin-curly.jpg` | Nam · Bán trọc · Xoăn lọn |
| `images/design/male-thin-wave.jpg` | Nam · Bán trọc · Uốn sóng |

## 4. Màn mở đầu — chân dung tóc động, video tùy chọn

Màn mở đầu dùng hình chân dung nữ nhìn nghiêng với mái tóc uốn, vẽ trực tiếp bằng SVG ngay trong `index.html` (tìm `intro-cameo`):

- Mặt hiện trước (nét mặt mờ dần vào), sau đó mái tóc hiện ra, rồi cả hình phóng lớn làm nền mờ phía sau tiêu đề.
- Tóc nền intro hiện dùng tông mật ong `#B98550`; viền mặt dùng nâu ấm `#A66F4E`, màu da `#F8E3D2`.
- Hình tham khảo từ openclipart.org (tác giả GDJ), giấy phép Public Domain / CC0 — dùng thương mại không cần ghi công.

Nếu nhóm muốn thay bằng video ngắn:

| File | Kích thước / ghi chú |
|---|---|
| `images/intro/intro.mp4` | 1920 × 1080 hoặc 1080 × 1920, 6–10 giây, không tiếng, lặp được |
| `images/intro/intro-poster.jpg` | 1600 × 900, ảnh dự phòng khi video chưa tải xong |

Sau khi thêm, mở đầu `index.html`, đổi `INTRO_MEDIA.enabled` thành `true`. Nếu video thiếu/hỏng, chân dung + hiệu ứng vẫn tự động chạy.

## 5. Nhạc nền

| File | Gợi ý |
|---|---|
| `audio/leberch-soft-piano-soft-piano-music-603947.mp3` | Piano nhẹ, playlist hiện đang phát file này |

Có thể thêm file khác vào `AUDIO_TRACKS` ở đầu `index.html` để tạo playlist. Âm lượng mặc định 0.25; nút nhạc ở góc trái dưới dùng để bật/tắt.

## 6. Ảnh dự phòng

Nếu ảnh chưa có, website hiển thị khung màu be và chính tên file cần thêm. Không cần tạo file giả.

## 7. Ghi chú thay thông tin liên hệ

Mở đầu `index.html`, tìm object `CONTACT_INFO` để thay số điện thoại, email, địa chỉ, giờ làm việc và link mạng xã hội.
