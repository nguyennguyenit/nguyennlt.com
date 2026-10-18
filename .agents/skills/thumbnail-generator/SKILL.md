---
name: thumbnail-generator
description: "Tạo ảnh bìa (thumbnail/cover) cho bài blog từ một khuôn thương hiệu cố định: setup một lần, mỗi bài chỉ cần tiêu đề + ảnh, xuất PNG/WebP bằng Chrome/Edge headless hoặc file HTML có nút tải khi không có trình duyệt. Dùng khi: tạo thumbnail, ảnh bìa, featured image, cover image, ảnh đại diện bài. Không dùng cho ảnh minh hoạ trong thân bài (thuộc blog-visuals)."
---

# thumbnail-generator

Thumbnail là **ảnh bìa** của bài. Ảnh minh hoạ trong bài thuộc `blog-visuals`. Đường dẫn `ogImage` theo hợp đồng của site (`.editorial/site.md`), không tự đặt.

Yêu cầu: Node >= 22. Render bằng Chrome/Edge/Chromium; không cần mạng, không cần cài gói.

## Setup (một lần cho mỗi site)

Chạy ở thư mục gốc site (nơi có `.editorial/`):

```bash
node skills/thumbnail-generator/scripts/thumbnail.mjs init --ratio 16:9 --width 1200 \
  --primary "#0B3D6E" --accent "#FFC531" --text "#FFFFFF" [--logo logo.png] [--background nen.png]
```

- Hỏi chủ site: tỷ lệ (16:9, 1.91:1, 4:3…), màu thương hiệu, logo. Chiều cao = `round(width / ratio)`.
- Không có `--background`: tự sinh `background.svg` (nền gradient, mép sóng, chấm bi, dấu "+").
- Khuôn lưu ở `.editorial/thumbnail/` (`template.json`, nền, logo) và ảnh `sample.png`. **Cho chủ site duyệt `sample.png`** trước khi dùng hàng loạt; muốn đổi thì chạy lại `init`.

### Nền do Codex `image_gen` vẽ (tuỳ chọn)

Nếu chủ site muốn nền riêng, tạo ảnh bằng `image_gen` rồi truyền `--background`. Prompt phải nêu: đúng tỷ lệ và kích thước khuôn; **không chữ, không logo**; chừa nửa trái cho tiêu đề và nửa phải cho ảnh; dùng màu thương hiệu; bố cục phẳng, hiện đại. Ảnh sai tỷ lệ bị `init` từ chối.

## Render mỗi bài

```bash
node skills/thumbnail-generator/scripts/thumbnail.mjs render --title "Tiêu đề: phần nhấn màu" \
  --photo anh.jpg [--out path/cover.png] [--format png|webp] [--slug slug]
```

- Chỉ nhận tiêu đề và ảnh; bố cục, font (Be Vietnam Pro, nhúng sẵn), màu, logo lấy từ khuôn.
- Phần tiêu đề sau dấu ":" đầu tiên được tô màu nhấn. Tiêu đề dài tự xuống dòng và giảm cỡ chữ.
- Không có `--out`: ghi vào `assetRoot` của `.editorial/site.json` (thay `{slug}`) + `cover.<format>`.
- Ảnh người dùng đưa vào phải là ảnh thật của bài (PNG/JPEG/WebP); không dùng ảnh stock không rõ nguồn.

## Không có trình duyệt

`render` ghi `<out>.html` (ví dụ `cover.png.html`). Mở file bằng trình duyệt, bấm **Tải ảnh** để lưu ảnh. Cùng một renderer, hoạt động offline. Ép dùng đường này bằng `--html`.

Chỉ định trình duyệt riêng: `SEOKIT_BROWSER=/đường/dẫn/tuyệt/đối/tới/chrome`. Đã kiểm trên macOS Chrome; Windows/Edge chưa kiểm.

## Quy tắc

- Thumbnail ≠ ảnh trong bài; không chèn vào `visual-manifest` của blog-visuals như ảnh minh hoạ.
- Không sửa `template.json` bằng tay; đổi thiết kế thì chạy lại `init`.
- Font Be Vietnam Pro theo giấy phép OFL (`assets/fonts/OFL.txt`).
