# Hướng dẫn thay ảnh vào từng khung

Thư mục gốc: `D:\test\toc-may`

## Cách nhanh nhất

1. Mở thư mục `images` trong `D:\test\toc-may`.
2. Trên web, nhìn vào khung ảnh đang trống — khung ghi sẵn đường dẫn, ví dụ `images/about/about-story.jpg`.
3. Lưu ảnh của bạn vào đúng thư mục đó, đặt **đúng tên file** (chữ thường, không dấu, không khoảng trắng).
4. Tải lại trang bằng `Ctrl + F5` để trình duyệt không dùng ảnh cũ.

Ảnh thiếu vẫn hiện khung be kèm tên file, nên bạn thay dần từng cái cũng được.

## 1. Các khung cố định

| Vị trí trên web | Đường dẫn cần lưu | Tỷ lệ / kích thước gợi ý |
|---|---|---|
| Trang chủ — ảnh lớn bên phải | `images/hero/hero-main.jpg` | 4:5 — 1600 × 2000 |
| Về tụi mình — ảnh câu chuyện | `images/about/about-story.jpg` | 4:5 — 1200 × 1500 |
| Thông tin — ảnh không gian tiệm | `images/about/about-store.jpg` | 4:5 — 1200 × 1500 |

## 2. Menu tóc — 12 mẫu

Lưu vào `images/menu/`, đúng thứ tự sản phẩm:

| File | Sản phẩm |
|---|---|
| `wig-01.jpg` | Mây Chiều |
| `wig-02.jpg` | Hạt Dẻ |
| `wig-03.jpg` | Sương Mai |
| `wig-04.jpg` | Gió Nhẹ |
| `wig-05.jpg` | Đêm Mềm |
| `wig-06.jpg` | Mưa Nhỏ |
| `wig-07.jpg` | Nắng Sớm |
| `wig-08.jpg` | Bình Yên |
| `wig-09.jpg` | An Nhiên |
| `wig-10.jpg` | Mây Hồng |
| `wig-03.jpg` (dùng lại làm ảnh mẫu) | Bé Mây — tóc bob ngắn |
| `wig-02.jpg` (dùng lại làm ảnh mẫu) | Sóng Nhỏ — tóc ngang vai uốn nhẹ |

Hai mẫu Trẻ em hiện dùng ảnh kiểu tóc wig-03 và wig-02 làm ảnh minh hoạ; thông tin sản phẩm ghi rõ cần đo vòng đầu theo bé. Ảnh menu hiển thị trọn trong khung lớn hơn, không crop mất đỉnh tóc/đuôi tóc. Kích thước gợi ý: 900 × 1200 (dọc, khoảng 3:4).

**Ảnh phụ trong hộp chi tiết:** cùng thư mục và nối tiếp tên gốc. Mây Chiều (`wig-01`) hiện dùng bộ 4 góc cho mỗi màu:

```
wig-01.jpg        ảnh người mẫu
wig-01-2.jpg      tóc mặt trước / sau
wig-01-3.jpg      quà tặng combo
wig-01-4.jpg      chi tiết chất liệu
```

Số góc được khai báo bằng `imageCount` trong `PRODUCTS`. Các mẫu khác mặc định 7 góc (`wig-02` … `wig-10`) nếu có đủ ảnh; ảnh thiếu sẽ là ô đánh số để bổ sung sau.

Cả 4 ảnh của mỗi màu được crop về cùng một khung vuông **1000 × 1000 px**. Ảnh người mẫu cắt bớt nền phía trên nhưng vẫn giữ trọn dáng; ba ảnh còn lại giữ nguyên bố cục vuông gốc. Không thêm viền/nền phụ vào ảnh.

**Ảnh theo màu tóc:** khi bấm màu, cả ảnh lớn lẫn thumbnail chuyển sang bộ ảnh màu đó. Mây Chiều đang có đủ 3 màu:

```
wig-01-honey.jpg        wig-01-honey-2.jpg ... wig-01-honey-4.jpg
wig-01-plumBrown.jpg    wig-01-plumBrown-2.jpg ... wig-01-plumBrown-4.jpg
```

Mỗi ID màu có thể có tối đa 12 ảnh, với đuôi `-2`, `-3`… ID màu đang dùng: `black`, `brownDark`, `chestnut`, `honey`, `silver`, `wine`, `roseAsh`, `plumBrown`. Màu đầu tiên trong danh sách của mỗi sản phẩm dùng bộ ảnh gốc. Các góc màu chưa có sẽ tạm dùng ảnh gốc và hiện ghi chú.

## 3. Tự thiết kế — 32 khung xem trước

Tên file theo công thức:

```
images/design/<giới>-<độ dài>-<kiểu>.jpg
```

- Giới: `female` (nữ) hoặc `male` (nam)
- Độ dài: `short` (ngắn), `medium` (trung bình), `long` (dài), `thin` (bán trọc)
- Kiểu: `straight` (thẳng), `wavy` (xoăn nhẹ), `curly` (xoăn lọn), `wave` (uốn sóng)

Ví dụ:

```
images/design/female-long-wavy.jpg
images/design/male-short-curly.jpg
images/design/female-thin-straight.jpg
```

Kích thước gợi ý: 800 × 1000 (4:5). Danh sách đủ 32 tên nằm ở `README-ASSETS.md`, mục 4.

## 4. Xem trước nhanh bằng kéo – thả

Không cần đổi tên file trước:

1. Mở web trên máy tính.
2. Kéo một file ảnh từ thư mục ra, thả vào bất kỳ khung ảnh nào.
3. Ảnh hiện ngay trong khung kèm nhãn **Xem trước**. Bạn thử được nhiều tấm, thay qua lại tùy ý.
4. Khi ưng tấm nào, lưu file đó vào đúng đường dẫn ghi trong thông báo (hoặc trong mục 1–3 ở trên), rồi `Ctrl + F5`.

Lưu ý:

- Ảnh xem trước chỉ nằm tạm trong bộ nhớ trình duyệt, **tải lại trang là mất**, không tự ghi vào thư mục.
- Hỗ trợ JPG, PNG, WebP; ảnh xem trước được hiển thị tạm trong khung tương ứng.
- Tính năng kéo–thả dành cho máy tính; trên điện thoại bạn lưu file trực tiếp vào thư mục như mục 1–3.

## 5. Lưu ý quan trọng

- **Đuôi file**: tên mẫu ghi `.jpg`, nhưng trang tự tìm thêm `.webp`, `.png`, `.jpeg`. Ví dụ `wig-01.webp` vẫn hiện được dù tên mẫu là `wig-01.jpg`.
- **Đúng tên**: phân biệt chữ hoa/thường; không thêm chữ hoặc khoảng trắng vào tên file.
- **Tỷ lệ**: ảnh menu hiển thị trọn trong khung 3:4; ảnh xem trước thiết kế dùng `object-fit: contain`.
- **Dung lượng**: nên nén còn khoảng 200–400 KB mỗi ảnh để trang tải nhanh.
- **Không thấy ảnh mới**: nhấn `Ctrl + F5`. Nếu vẫn không thấy, kiểm tra lại thư mục và tên file (Windows có thể đang ẩn phần mở rộng).
- **Màn mở đầu**: hiện là hình vector động (mặt + tóc) nhúng trong `index.html`, không phải khung ảnh. Muốn thay bằng ảnh/video riêng thì báo để mình đổi cấu trúc.
