# Thiết kế giao diện & quy chuẩn ảnh sản phẩm — Tóc Mây

Tài liệu này ghi lại bố cục đang dùng trong `index.html` và cách chuẩn bị ảnh để khi thay ảnh mới, mọi bộ ảnh của một sản phẩm có cùng tỉ lệ, cùng kích thước và hiển thị đồng bộ.

Cập nhật lần cuối: 09/12/2026.

---

## 1. Cấu trúc trang

| Khu vực | Thành phần | Ghi chú |
|---|---|---|
| Thanh ưu đãi | `.promo-bar` | Cao 42px desktop (38px tablet, 36px mobile), thu nhỏ khi cuộn |
| Header | `.site-top` + `.site-header` | Cao 94 / 84 / 74px theo breakpoint; sticky, ẩn khi cuộn xuống |
| Banner bộ sưu tập | `.showcase` | Ảnh tràn viền, chữ phủ lên ảnh, sticky và bị khối sau che dần |
| Chọn theo nhu cầu | `.needs-section` | Ảnh nền tràn viền đổi luân phiên, ghi chú kính ở góc dưới trái |
| Câu chuyện / thơ / cách hoạt động | `.section` | Nền sáng, tiêu đề Montserrat |
| Menu tóc | `#route-menu` | Lưới sản phẩm 4 cột, thẻ tỉ lệ 3:4 |
| Hộp chi tiết sản phẩm | `#productDialog` | 2 cột: ảnh trái, thông tin phải |

Breakpoint chính: **1050px**, **900px**, **720px**, **540px**.

---

## 2. Nhận diện & typography

- Font toàn site: **Montserrat** (300/400/500/600/700, có italic).
- Màu nền: `--bg #FFF8F0`; chữ `--text #4A3B35`; nhấn hồng đất `--accent #B04A57` (Nữ) / xanh slate (Nam).
- Bo góc thường dùng: 16–24px; nút và chip dùng bo tròn hoàn toàn.
- Khoảng cách section: `clamp(82px, 10vw, 132px)`.

---

## 3. Bố cục khu sản phẩm

### 3.1 Lưới Menu tóc

```css
/* desktop */
grid-template-columns: repeat(4, minmax(0, 1fr));
gap: 18px 14px;
/* ≤1050px: 3 cột · ≤720px: 2 cột */
```

Thẻ sản phẩm:

```css
.product-card        { border-radius: 10px; border: 1px solid line; overflow: hidden; }
.product-card__media { aspect-ratio: 3 / 4; }
.product-card__media img { width: 100%; height: 100%; object-fit: cover; object-position: center 22%; }
.product-card__body  { padding: 10px 12px 12px; }
```

- Ảnh thẻ luôn là **3:4**, dùng `cover` (chỉ cắt nền, không cắt mặt/đỉnh tóc).
- Thẻ có 3 chấm màu; bấm màu đổi ảnh ngay trên thẻ.
- Giá và nhãn nằm dưới ảnh; thẻ cùng hàng cao bằng nhau.

### 3.2 Hộp chi tiết sản phẩm

```css
.product-dialog__panel   { grid-template-columns: 1.08fr 0.92fr; max-height: 92vh; border-radius: 32px; }
.product-gallery         { padding: 10–16px; gap: 12px; }
.product-dialog__media   { width: 100%; aspect-ratio: 3 / 4; border-radius: 22px; overflow: hidden; }
.product-dialog__media img { width: 100%; height: 100%; object-fit: contain; }
.product-gallery__thumbs { width: 100%; margin-top: 6px; }
.gallery-thumb           { width: 50px; aspect-ratio: 3 / 4; border-radius: 10px; }
```

- Sản phẩm ảnh vuông (Mây Chiều) thêm class `product-dialog--square`:
  - ảnh chính `aspect-ratio: 1 / 1`
  - thumbnail `aspect-ratio: 1 / 1`
- Ảnh chính to, canh giữa; hàng thumbnail nằm dưới, không đè lên ảnh.
- Mobile (≤720px): hộp xếp 1 cột; ảnh chính bo 18px; thumbnail 48px.

---

## 4. Quy chuẩn ảnh sản phẩm

### 4.1 Nguyên tắc chung

1. **Mỗi sản phẩm chọn một tỉ lệ chung** cho toàn bộ ảnh (ảnh chính + ảnh phụ + các màu).
2. **Cùng kích thước pixel** cho tất cả ảnh của sản phẩm đó.
3. **Không thêm viền/nền phụ** để bù tỉ lệ; hãy crop đúng tỉ lệ đã chọn.
4. Với ảnh infographic (chữ, bảng quà tặng), không crop mất chữ; nếu cần, chọn tỉ lệ vuông 1:1 cho cả bộ.
5. Ảnh người mẫu: crop bớt nền phía trên, giữ trọn từ đỉnh đầu đến hết trang phục; chừa 8–12% khoảng trống trên đầu.
6. Dung lượng mỗi ảnh nên 100–300 KB (JPEG quality 85–88).

### 4.2 Hai tỉ lệ đang dùng

| Loại sản phẩm | Tỉ lệ | Kích thước chuẩn | Ghi chú |
|---|---|---|---|
| Có ảnh infographic vuông | **1:1** | 1000 × 1000 | Mây Chiều đang dùng |
| Bộ ảnh chụp dọc | **3:4** | 1000 × 1333 | Các mẫu tóc còn lại |

Chỉ chọn **một** trong hai tỉ lệ cho mỗi sản phẩm.

### 4.3 Ảnh người mẫu — cách crop

- Nguồn thường là ảnh dọc 2:3.
- Crop vuông (1:1): lấy đủ chiều rộng, cắt bớt nền phía trên; mép dưới trùng mép ảnh gốc để giữ tối đa dáng người.
- Crop 3:4: cắt bớt nền trên, giữ nguyên chiều cao còn lại.
- Không zoom quá sát làm mất vai/tay; không cắt đỉnh đầu.
- Nếu ảnh gốc chỉ chụp đến ngang hông, ảnh chuẩn cũng sẽ dừng ở đó — muốn thấy toàn thân cần ảnh gốc full-body.

### 4.4 Ảnh phụ

- Mặt trước/sau, quà tặng combo, chi tiết chất liệu: crop về đúng tỉ lệ chung.
- Với ảnh vuông 2048 × 2048: giữ nguyên bố cục, resize về 1000 × 1000.
- Không thêm khoảng trắng/viền để đổi tỉ lệ.

---

## 5. Đặt tên file & khai báo trong code

### 5.1 Tên file

Ảnh nằm trong `images/menu/`, dùng đuôi `.jpg` (trang tự thử `.webp`, `.png`, `.jpeg` nếu thiếu):

```
wig-01.jpg          ảnh chính (màu đầu tiên)
wig-01-2.jpg        ảnh phụ 2
wig-01-3.jpg        ảnh phụ 3
wig-01-4.jpg        ảnh phụ 4

wig-01-honey.jpg        ảnh chính màu Vàng Mật Ong
wig-01-honey-2.jpg
wig-01-honey-3.jpg
wig-01-honey-4.jpg

wig-01-plumBrown.jpg    ảnh chính màu Nâu Ánh Tím
wig-01-plumBrown-2.jpg ...
```

Quy tắc:

- `wig-XX` là mã sản phẩm.
- `-2`, `-3`… là thứ tự ảnh phụ.
- Màu khác màu gốc: thêm `-<colorId>` trước số thứ tự.
- Màu gốc dùng bộ không có hậu tố màu.

ID màu hợp lệ: `black`, `brownDark`, `chestnut`, `honey`, `silver`, `wine`, `roseAsh`, `plumBrown`.

### 5.2 Khai báo trong `PRODUCTS`

Ví dụ Mây Chiều:

```js
{
  id: "wig-01",
  image: IMAGE_CONFIG.menu.wig01,   // images/menu/wig-01.jpg
  colors: ["chestnut", "honey", "plumBrown"],
  imageCount: 4,                     // tổng số ảnh mỗi màu (gồm ảnh chính)
  imageAspect: "1 / 1",              // bật khung vuông trong hộp chi tiết
  // ...
}
```

- `imageCount`: số ảnh thực tế của bộ. Không khai báo thì mặc định 7.
- `imageAspect`: chỉ đặt `"1 / 1"` khi bộ ảnh là vuông. Bỏ trống nếu ảnh 3:4.
- `image` phải trỏ đúng ảnh chính (màu đầu tiên trong `colors`).

`IMAGE_CONFIG` ở đầu file chứa đường dẫn gốc:

```js
menu: {
  wig01: "images/menu/wig-01.jpg",
  // ...
}
```

---

## 6. Quy trình thêm/thay một bộ ảnh

1. Chọn tỉ lệ chung: **1:1** hoặc **3:4**.
2. Crop toàn bộ ảnh của bộ về đúng tỉ lệ; ảnh người mẫu cắt bớt nền trên, giữ trọn dáng.
3. Resize tất cả về cùng kích thước (1000 × 1000 hoặc 1000 × 1333), JPEG 85–88.
4. Đặt tên theo mục 5.1, lưu vào `images/menu/`.
5. Cập nhật `PRODUCTS`: `image`, `imageCount`, `imageAspect` (nếu vuông), thứ tự `colors`.
6. Nếu thêm màu mới: thêm ID màu vào `colors` và bộ ảnh `-<colorId>`.
7. Mở `#/menu-toc`, mở hộp sản phẩm, kiểm tra:
   - ảnh chính hiển thị trọn, không cắt dáng;
   - đủ số thumbnail, các thumbnail cùng tỉ lệ;
   - bấm từng màu đổi đúng bộ ảnh;
   - thẻ ngoài Menu không lệch chiều cao.
8. `Ctrl + F5` để tránh cache ảnh cũ.

---

## 7. Script mẫu (PowerShell + System.Drawing)

Chạy trên Windows. Sửa `$src`, `$dst`, toạ độ crop nếu cần.

### 7.1 Crop vuông 1:1 và resize 1000 × 1000

```powershell
Add-Type -AssemblyName System.Drawing
function Save-Square($src, $dst, $cropY) {
  $img  = [System.Drawing.Image]::FromFile($src)
  $side = [Math]::Min($img.Width, $img.Height)
  $x    = [int](($img.Width  - $side) / 2)
  $y    = if ($null -ne $cropY) { [int]$cropY } else { [int](($img.Height - $side) / 2) }
  if ($y + $side -gt $img.Height) { $y = $img.Height - $side }

  $crop = New-Object System.Drawing.Bitmap($side, $side)
  $g = [System.Drawing.Graphics]::FromImage($crop)
  $g.DrawImage($img,
    (New-Object System.Drawing.Rectangle(0, 0, $side, $side)),
    (New-Object System.Drawing.Rectangle($x, $y, $side, $side)),
    [System.Drawing.GraphicsUnit]::Pixel)
  $g.Dispose()

  $out = New-Object System.Drawing.Bitmap(1000, 1000)
  $g2 = [System.Drawing.Graphics]::FromImage($out)
  $g2.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
  $g2.DrawImage($crop, 0, 0, 1000, 1000)

  $codec  = [System.Drawing.Imaging.ImageCodecInfo]::GetImageEncoders() |
            Where-Object { $_.MimeType -eq 'image/jpeg' }
  $params = New-Object System.Drawing.Imaging.EncoderParameters(1)
  $params.Param[0] = New-Object System.Drawing.Imaging.EncoderParameter(
    [System.Drawing.Imaging.Encoder]::Quality, 87L)
  $out.Save($dst, $codec, $params)

  $g2.Dispose(); $out.Dispose(); $crop.Dispose(); $img.Dispose()
}

# Ví dụ: ảnh người mẫu crop vuông, bắt đầu từ y = 834
Save-Square 'D:\anh-goc\nguoi-mau.png' 'D:\test\toc-may\images\menu\wig-01.jpg' 834
# Ảnh vuông có sẵn: truyền $null để lấy giữa
Save-Square 'D:\anh-goc\truoc-sau.png' 'D:\test\toc-may\images\menu\wig-01-2.jpg' $null
```

### 7.2 Crop 3:4 và resize 1000 × 1333

```powershell
# Gợi ý: dùng cùng logic trên nhưng side theo tỉ lệ 3:4
# Chọn vùng crop rộng = w, cao = w * 4 / 3, sau đó resize 1000 × 1333.
```

Với ảnh 3:4, nên crop theo chiều rộng rồi tính chiều cao `h = w * 4 / 3` để tránh méo.

---

## 8. Những điều không nên

- Trộn ảnh vuông và ảnh dọc trong cùng một sản phẩm.
- Thêm nền/viền để bù tỉ lệ (gây cảm giác ảnh nằm trong khung).
- Crop mất chữ trong ảnh infographic.
- Để ảnh gốc 2000–3000px, dung lượng 5–6 MB (trang sẽ chậm).
- Đặt tên có dấu, khoảng trắng hoặc chữ hoa tuỳ tiện.
- Quên `imageCount` khi bộ ảnh ít hơn 7 tấm (sẽ hiện ô trống).
- Quên `imageAspect: "1 / 1"` khi bộ ảnh vuông (hộp chi tiết sẽ để khung 3:4).

---

## 9. Checklist nhanh trước khi đưa ảnh vào

- [ ] Đã chọn 1 tỉ lệ cho cả bộ (1:1 hoặc 3:4)
- [ ] Tất cả ảnh cùng kích thước pixel
- [ ] Ảnh người mẫu giữ trọn dáng, không cắt đỉnh đầu
- [ ] Ảnh infographic không mất chữ
- [ ] Tên file đúng quy tắc, đuôi `.jpg`
- [ ] `image`, `imageCount`, `imageAspect` đã cập nhật
- [ ] Đủ bộ ảnh cho từng màu trong `colors`
- [ ] Đã thử mở hộp sản phẩm, đổi màu và tải lại trang
