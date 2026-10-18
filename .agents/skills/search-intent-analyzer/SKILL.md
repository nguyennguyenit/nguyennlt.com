---
name: search-intent-analyzer
description: Phân tích Search Intent cho từ khoá SEO theo framework lai 6 Primary Intent × 3 Customer Journey Stage (TOFU/MOFU/BOFU). Input - 1 keyword HOẶC file CSV/Excel. Output - Excel chi tiết (intent, journey, content type, SERP features, pain points, content gap, H1 đề xuất) + Markdown insight & content brief. Tối ưu tiếng Việt, nhận dạng pattern "mua/giá/đặt/gần đây/review/cách/là gì". MANDATORY TRIGGERS - search intent, phân tích intent, intent từ khoá, mục đích tìm kiếm, ý định tìm kiếm, user intent, keyword intent, intent classification, intent mapping, phân loại intent, xác định intent, customer journey keyword, TOFU MOFU BOFU, buyer intent, transactional keyword, informational keyword. Kích hoạt khi user nhập 1 keyword hoặc upload file keyword muốn phân tích intent/journey/content type - kể cả không nhắc từ "intent". Sau phân tích, gợi ý chạy keyword-analyzer để gom pillar-cluster.
---

# Search Intent Analyzer

Phân loại **Search Intent** cho keyword SEO: 6 Primary Intent (Local, Transactional, Comparison, Commercial, Navigational, Informational) × 3 giai đoạn Customer Journey (TOFU/MOFU/BOFU), kèm sub-intent, content type, SERP features, pain points, content gap và H1 đề xuất. Phân loại theo quy tắc cố định (không gọi mạng), tối ưu tiếng Việt.

## Khi nào dùng

- User đưa 1 keyword hoặc file CSV/Excel và muốn biết intent/journey/content type.
- Đang làm content planning, content brief hoặc keyword mapping.
- Có file > 10 keyword: sau khi phân tích, gợi ý chạy `keyword-analyzer` để gom pillar-cluster.

Nếu user chưa đưa keyword hay file, hỏi lại một câu.

## Chạy

Cần Node >= 22, không cần cài gói nào. Đường dẫn tính từ thư mục skill:

```bash
node scripts/analyze-intent.mjs --input "niềng răng invisalign" --output-dir ./out
node scripts/analyze-intent.mjs --input keywords.csv --output-dir ./out --slug nieng-rang
```

| Tham số | Ý nghĩa |
|---------|---------|
| `--input` | Một keyword, hoặc file `.csv`/`.xlsx`/`.xls` (cột `keyword`, `từ khoá`, `query`… nếu không có thì lấy cột đầu; cột `volume` tuỳ chọn) |
| `--output-dir` | Thư mục ghi output (tự tạo) |
| `--slug` | Slug trong tên file (mặc định lấy từ keyword đầu) |
| `--date YYYY-MM-DD` | Ngày ghi vào tên file, nội dung và năm trong H1 (mặc định hôm nay) |
| `--map` | Ghi intent vào bản đồ từ khoá `.editorial/keyword-map.json` (tìm từ thư mục hiện tại). Chỉ cập nhật keyword đã có, in danh sách keyword chưa có; chưa có bản đồ thì báo lỗi, chạy `keyword-cleaner --map` trước |
| `--quiet` | Chỉ in tên file, không in đường dẫn đầy đủ |

Output: `search_intent_<slug>_<YYYYMMDD>.xlsx` (3 sheet: `Intent_Analysis`, `Summary`, `Recommendations`) và `.md` (tóm tắt, phân bố intent, journey map, chi tiết tối đa 50 keyword, action plan).

## Thứ tự chạy với `--map`

Ba skill từ khoá nối nhau qua `.editorial/keyword-map.json` (chạy từ thư mục repo của site): `keyword-cleaner --map` (tạo entry, chạy trước) → `keyword-analyzer --map` (cụm, `eligible`) → `search-intent-analyzer --map` (intent) → `node <BW>/scripts/keyword-map.mjs next` chọn từ khoá kế tiếp cho blog-write, bài ghi `keyword: <id>` vào frontmatter. Trạng thái bài (none/draft/live) suy ra từ frontmatter các bài ở mọi nhánh, không ghi vào map; `keyword-map.mjs plan --id <id> planned|skipped|clear` là lệnh ghi duy nhất của chủ site. Chạy lại cleaner không làm mất liên kết bài: `id` giữ nguyên. Cleaner dùng `site.json` (`contentRoot`) để biết bài nào đã gắn id, nên cần có sẵn.

## Cách phân loại

Thứ tự ưu tiên: Local → Transactional → Comparison → Commercial → Navigational → Informational (xem `references/intent_patterns.md`). Local thắng khi có yếu tố địa lý ("giá niềng răng quận 1" → Local-pricing); Transactional xét trước Commercial ("review iphone 15 có nên mua" → Transactional/Purchase). Bảng pattern và các bảng content type/SERP/H1/pain point nằm trong `scripts/patterns.mjs`; mapping giải thích ở `references/content_mapping.md`.

Keyword không khớp pattern nào được gán Confidence `Low` (ngắn → Commercial, dài → Informational); báo cho user biết những keyword này và gợi ý rà soát tay.

## Báo cáo

Sau khi chạy, trả lời gọn: số keyword, intent chính, đường dẫn hai file output, và bước tiếp theo (`keyword-analyzer` nếu input là file lớn). Nếu output chỉ có header hoặc lỗi, báo lỗi thay vì báo xong.

## Ghi chú

- Brand + thông số ("samsung galaxy s24") → Commercial/Pros-Cons, Confidence Medium; brand đứng riêng → Navigational.
- Keyword đa nghĩa ("java") không phát hiện được bằng pattern: nêu hai cách hiểu trong báo cáo.
- Journey Stage là mặc định theo Primary Intent; ngoại lệ ghi ở `references/intent_patterns.md`.
