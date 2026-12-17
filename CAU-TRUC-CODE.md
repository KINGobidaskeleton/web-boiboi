# Cấu trúc code

| Tệp | Nội dung |
| --- | --- |
| `index.html` | Khung trang: markup các mục (route) `#/ve-tui-minh`, `#/menu-toc`, `#/tu-thiet-ke`, `#/thu-toc-ai`, `#/thong-tin`, `#/chinh-sach` |
| `js/config.js` | **Cấu hình dễ sửa**: `IMAGE_CONFIG`, `PRODUCTS`, `AUDIO_TRACKS`, `INTRO_MEDIA`, `CONTACT_INFO` (nạp trong `<head>`) |
| `js/app.js` | Toàn bộ logic: dữ liệu giá/màu, định tuyến, tự thiết kế, thử tóc AI, giỏ hàng, chat, chuyển cảnh mây 3D |
| `js/dong-hanh.js` | Sợi tóc tự vẽ theo độ cuộn ở mục Mây đồng hành |
| `css/site.css` | Toàn bộ giao diện (đường dẫn ảnh trong CSS tính từ thư mục `css/`, nên viết `../images/...`) |
| `home/index.html` | Trang chủ 3D (Three.js) — chạy trong iframe |
| `menu3d/` | Mục sản phẩm 3D (Three.js) — chạy trong iframe |
| `api/` | Hàm serverless trên Vercel; `server.ps1` là bản chạy local |

Lưu ý khi sửa:

- `import()` trong `js/*.js` tính đường dẫn theo vị trí file script, không theo trang — dùng `new URL("...", document.baseURI)`.
- Sau khi sửa sản phẩm/giá/FAQ, chạy lại `scripts\build-knowledge.ps1` để cập nhật `knowledge.json` cho chat AI.

## Hiệu năng (máy không có card đồ hoạ rời)

- Trang chủ 3D tự điều chỉnh độ nét theo fps (`govern()` trong `home/index.html`): giật thì hạ, mượt lại thì tăng lại.
- Lớp vải phủ trang chủ (`weaveFX`) chỉ vẽ lại khi cuộn, rê chuột hoặc sơn còn ướt.
- Menu 3D tự chọn mức chất lượng theo GPU (`detectTier()` trong `menu3d/tm3d/tm3d.js`); thêm `?q=low|med|high` vào địa chỉ để ép mức.
- Chuyển cảnh mây tự hạ độ phân giải canvas khi máy không kịp 40fps.
- Tránh animate `box-shadow`, `filter`, `background-position` vòng lặp vô hạn: dùng `transform`/`opacity` trên lớp riêng.
