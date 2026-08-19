# Tư vấn ảnh tiêu đề cho thẻ bài viết

## Phạm vi đã xác nhận

**Vấn đề:** vùng đầu thẻ bài viết dạng `tile` đang là nền trang trí trống, làm giao diện thiếu điểm nhấn.

**Yêu cầu:** tự động tạo ảnh theo một template cố định; nội dung động chính là tiêu đề bài viết; ảnh được hiển thị trong vùng đầu thẻ.

**Mục tiêu:** mọi bài đồng bộ thương hiệu, bài cũ có ảnh tự động, không thiết kế thủ công, không gặp lỗi chữ do AI.

**Ngoài phạm vi:** không AI sinh minh hoạ, không lấy ảnh trong thân bài, không thêm hero vào trang chi tiết.

**Ràng buộc:** tiêu đề tiếng Việt dài phải xuống dòng an toàn; giao diện mobile không vỡ; không thêm gánh nặng frontmatter cho tác giả.

## Verdict

Nên làm. Repo đã có gần như toàn bộ nền tảng: `/og/<slug>.png` tự tạo PNG 1200×630 bằng Satori/Resvg và font Be Vietnam Pro thật. Giải pháp đúng là tái sử dụng ảnh này cho vùng đầu thẻ `tile`, không dùng AI và không tạo thêm trường ảnh. Đây là thay đổi nhỏ, đồng bộ, xác định được kết quả và áp dụng cho cả bài cũ.

## Nên làm

1. Dùng URL `/og/${slug}.png` làm ảnh đầu thẻ `tile` trong `src/components/blog/post-card.astro`.
2. Giữ route tạo ảnh và template hiện có tại `src/pages/og/[slug].png.ts` và `src/lib/ai-search/og-image-template.ts` làm nguồn duy nhất.
3. Điều chỉnh template nếu cần để tiêu đề dài tự co cỡ chữ hoặc giới hạn số dòng mà không tràn khung.
4. Render ảnh với kích thước nội tại 1200×630, `loading="lazy"`, `decoding="async"` và kiểu hiển thị phủ kín vùng ảnh.
5. Dùng `alt=""` cho thumbnail: tiêu đề đã xuất hiện ngay dưới ảnh và nằm trong liên kết, đọc lại tiêu đề từ ảnh sẽ gây lặp cho screen reader.
6. Giữ `ogImage` hiện tại chỉ cho phép override ảnh SEO. Thumbnail thẻ luôn dùng template sinh tự động để giao diện nhất quán.

## Không nên làm

- Không gọi mô hình AI khi build hoặc khi mở trang.
- Không thêm `thumbnail`, `coverImage` hay metadata ảnh mới; yêu cầu hiện tại không cần.
- Không lấy ảnh đầu tiên từ Markdown; ảnh bài viết có tỷ lệ và phong cách không đồng nhất.
- Không nhúng tiêu đề vào một ảnh do AI tạo; chữ được render bằng code và font thật đã giải quyết lỗi chữ.
- Không thay đổi thẻ dạng `list` nếu nó không có vùng trang trí trống; phạm vi trực tiếp là `tile` trên trang chủ.

## Phương án hiệu quả hơn

1. **Tái sử dụng OG hiện có — khuyến nghị:** ít code nhất, không tăng quy trình biên tập, đồng bộ card và chia sẻ mạng xã hội.
2. **Tạo template thumbnail riêng:** chỉ đáng làm nếu sau này card cần tỷ lệ/bố cục khác hẳn OG; hiện tại tạo thêm renderer là trùng lặp.
3. **Ảnh thủ công hoặc AI:** effort cao, chất lượng không ổn định, không phục vụ yêu cầu đã chốt.

## Lộ trình khuyến nghị

1. Kiểm tra template hiện tại với tiêu đề ngắn, dài và có dấu tiếng Việt.
2. Thay khối gradient đầu thẻ `tile` bằng ảnh `/og/<slug>.png`.
3. Giữ chiều cao hiện tại hoặc chuyển sang `aspect-ratio: 1200 / 630`; kiểm tra crop trên mobile.
4. Bổ sung kiểm thử route ảnh, thuộc tính ảnh, tải thành công và không tràn card.
5. Chạy kiểm thử tập trung, sau đó `pnpm check` và `pnpm build`.

## Lợi ích

- Bài cũ và bài mới tự có thumbnail.
- Một template duy nhất đảm bảo màu sắc, font và nhận diện đồng bộ.
- Không phí API, không phụ thuộc AI, build lặp lại cho cùng kết quả.
- Không đổi schema nội dung hoặc workflow viết bài.
- Ảnh thumbnail và ảnh chia sẻ có thể dùng chung cache dài hạn.

## Đánh đổi

- Tiêu đề xuất hiện cả trong ảnh và phần nội dung thẻ; đây là lặp thị giác có chủ đích để lấp vùng trống.
- PNG 1200×630 nặng hơn nền CSS; cần theo dõi dung lượng và lazy-load.
- Template chữ-only có thể đơn điệu khi số bài tăng; khi đó mới cân nhắc thumbnail template riêng có hoạ tiết theo chuyên mục.
- Khuyến nghị không còn phù hợp nếu card sau này cần ảnh minh hoạ nội dung khác nhau. Chuyển hướng lúc đó cần thêm trường ảnh hoặc pipeline media, nhưng không ảnh hưởng dữ liệu hiện tại nếu route OG vẫn được giữ.

## Work checklist

- [ ] Thêm ảnh `/og/${slug}.png` vào vùng đầu của `PostCard` variant `tile`.
- [ ] Thêm `width`, `height`, lazy loading, async decoding và `alt=""`.
- [ ] Kiểm tra/điều chỉnh template với tiêu đề tiếng Việt dài.
- [ ] Giữ nguyên fallback gradient chỉ khi ảnh không tải được nếu dự án muốn graceful degradation.
- [ ] Bổ sung unit test cho template và e2e test cho thumbnail card.
- [ ] Chạy kiểm thử tập trung, `pnpm check`, rồi `pnpm build`.

## Success metrics

- 100% thẻ bài viết `tile` đã xuất bản hiển thị ảnh trả HTTP 200 từ `/og/<slug>.png`.
- Ảnh có tỷ lệ nguồn 1200×630, không gây tràn ngang ở viewport mobile và desktop được kiểm thử.
- Tiêu đề dài nhất trong fixture không tràn hoặc bị cắt ngoài canvas ảnh.
- Screen reader không đọc tiêu đề hai lần từ thumbnail và liên kết tiêu đề.
- Không thêm trường frontmatter mới; bài cũ build thành công không cần migration.
- Unit/e2e liên quan, `pnpm check` và `pnpm build` đều exit code 0.

## Câu hỏi chưa giải quyết

Không có.
