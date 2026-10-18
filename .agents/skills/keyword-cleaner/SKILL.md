---
name: keyword-cleaner
description: Làm sạch và chuẩn hoá danh sách từ khoá SEO trước khi phân tích. Input CSV/Excel (có thể kèm volume). Output Excel 5 sheet - Cleaned, Removed (kèm lý do), Variants, Needs_review, Report. Gồm - chuẩn hoá Unicode NFC + lowercase + trim, khử trùng lặp exact + fuzzy 2-ngưỡng, lọc rác (quá ngắn/dài, numeric, URL, email, stopwords), loại keyword lạc chủ đề, gộp biến thể có dấu/không dấu. Tối ưu cho tiếng Việt. MANDATORY TRIGGERS - keyword cleaner, keyword normalizer, làm sạch từ khoá, chuẩn hoá từ khoá, clean keyword list, lọc từ khoá rác, off-topic keyword, dedup từ khoá, keyword preprocessing, tiền xử lý keyword. Kích hoạt khi user upload file keyword và nói clean, làm sạch, lọc bỏ, dedup. Sau khi clean gợi ý chạy keyword-analyzer.
---

# Keyword Cleaner

Làm sạch và chuẩn hoá danh sách từ khoá SEO trước khi phân tích hay phân nhóm. Script Node (>= 22, không cần cài thêm gì) chạy toàn bộ phần xử lý; không tự code lại.

Output là 1 file `.xlsx` 5 sheet để audit được từng quyết định:

- **Cleaned**: `keyword` (đã chuẩn hoá), `original`, `volume`; sắp theo volume giảm dần rồi alpha.
- **Removed**: `keyword` (gốc), `normalized`, `reason` (`too_short`, `too_long`, `numeric_only`, `url`, `email`, `stopwords_only`, `junk_chars`, `off_topic`, `outdated_year`, `duplicate`).
- **Variants**: `canonical`, `variant`, `original`, `volume`, `status` (`kept_canonical`, `merged`, `variant_kept`).
- **Needs_review**: cặp gần-trùng chưa đủ chắc để gộp, similarity từ ngưỡng review (mặc định 92) tới dưới ngưỡng gộp: 92-96 với `vi` (gộp từ 97), 92-94 với `en`/`mixed` (gộp từ 95). Đặt `--fuzzy-review-threshold` bằng ngưỡng gộp thì tắt review. Keyword vẫn nằm trong Cleaned.
- **Report**: thống kê trước/sau, số trùng, số rác theo lý do, nhóm variants lớn nhất.

## Khi nào dùng

Khi user đưa danh sách từ khoá (`.csv`/`.xlsx`, export từ công cụ SEO) và muốn làm sạch, chuẩn hoá, lọc rác, dedup hoặc tiền xử lý. Không dùng khi danh sách đã sạch và user muốn phân nhóm: đó là việc của `keyword-analyzer`. Xong thì gợi ý chạy `keyword-analyzer` trên sheet Cleaned (một dòng).

## Cách chạy

```bash
node scripts/clean.mjs --input "<file.csv|xlsx>" --output "<out.xlsx>" [--volume-col volume] [--language vi]
```

- Tự dò encoding (utf-8, cp1258, latin1), delimiter (`,` `;` tab `|`, hoặc file một cột) và cột keyword/volume. Cột volume được dò kể cả khi không truyền `--volume-col`.
- stdout là JSON tóm tắt (`total_input`, `after_clean`, `junk_removed`, `junk_breakdown`, `exact_duplicates`, `fuzzy_duplicates`, `fuzzy_flagged_for_review`, `needs_review`, `output_path`); đọc rồi báo lại cho user: tổng input, sau clean, bao nhiêu trùng/rác/cần review, đường dẫn file.
- Ngưỡng fuzzy mặc định: **97** cho `vi`, **95** cho `en`/`mixed` (tiếng Việt cần chặt hơn vì `hô`/`hóp`/`chó` giống nhau sau khi bỏ dấu).

Cờ tuỳ chọn:

- `--keyword-col`, `--volume-col`: tên cột (không khớp thì tự dò)
- `--language vi|en|mixed`, `--min-length N` (2), `--max-length N` (80)
- `--keep-stopwords`, `--keep-numeric`
- `--no-fuzzy`, `--no-variants`, `--no-off-topic`, `--no-outdated-year`, `--no-auto-tune`
- `--fuzzy-threshold N`, `--fuzzy-review-threshold N` (92), `--review-cap N` (-1 tự động, 0 tắt)
- `--topic-seeds "a,b"`, `--topic-threshold-pct N` (30)
- `--outdated-year-cutoff N` (2): loại keyword gắn năm nhỏ hơn năm hiện tại trừ N
- `--date YYYY-MM-DD`: ngày dùng để tính "năm quá cũ" (mặc định hôm nay)

## Ghi vào bản đồ từ khoá (`--map`)

```bash
node scripts/clean.mjs --input kw.csv --output cleaned.xlsx --map [--replace]
```

Cleaner là nơi duy nhất tạo entry trong `.editorial/keyword-map.json`. `--map` tìm `.editorial` từ thư mục hiện tại lên tới gốc git (không tự tạo; thiếu thì báo lỗi), rồi nhập các dòng Cleaned cùng các bản trùng đã bị gộp vào mỗi dòng (cột Variants, status `merged`) làm alias. Chạy lại với volume khác thì từ sống sót có thể đổi: `id` giữ nguyên, keyword cũ chuyển vào `aliases`. `--replace` đánh dấu `removed` cho entry không còn trong lần chạy này. Đường dẫn bản đồ in ra stderr và nằm trong JSON (`map.path`).

## Thứ tự chạy với `--map`

Ba skill từ khoá nối nhau qua `.editorial/keyword-map.json` (chạy từ thư mục repo của site): `keyword-cleaner --map` (tạo entry, chạy trước) → `keyword-analyzer --map` (cụm, `eligible`) → `search-intent-analyzer --map` (intent) → `node <BW>/scripts/keyword-map.mjs next` chọn từ khoá kế tiếp cho blog-write, bài ghi `keyword: <id>` vào frontmatter. Trạng thái bài (none/draft/live) suy ra từ frontmatter các bài ở mọi nhánh, không ghi vào map; `keyword-map.mjs plan --id <id> planned|skipped|clear` là lệnh ghi duy nhất của chủ site. Chạy lại cleaner không làm mất liên kết bài: `id` giữ nguyên. Cleaner dùng `site.json` (`contentRoot`) để biết bài nào đã gắn id, nên cần có sẵn. Cleaner dừng, không sửa gì, nếu một lần gộp khớp từ 2 entry cùng đã có bài hoặc `plan` (gộp tay trước).

## Nguyên tắc

- **Thiếu còn hơn cắt nhầm**: không chắc là rác thì giữ lại. Mọi keyword bị loại phải có trong Removed với lý do; `original` luôn được giữ.
- Có sheet Needs_review thì nhắc user: skill không đủ chắc để tự gộp, mời mở sheet xem.
- Input dưới 10 keyword không chạy fuzzy dedup (đã tự động); dataset đa chủ đề thì off-topic dễ cắt nhầm, đề nghị `--no-off-topic` hoặc `--topic-seeds` cho từng batch.
- Dataset lớn: auto-tune theo số keyword còn giữ sau exact dedup: dưới 500 không cap; 500-1999 cap 100; 2000-4999 cap 50 và nâng ngưỡng review lên 94 (nếu đang thấp hơn); từ 5000 tắt review. Muốn tự kiểm soát: `--no-auto-tune` cùng `--fuzzy-review-threshold` và `--review-cap`.

Chi tiết quy tắc: `references/cleaning_rules.md`, `references/vietnamese.md`. Đọc khi cần giải thích vì sao một keyword bị loại/gộp hoặc tinh chỉnh quy tắc theo ngành.

## Ví dụ

Input:

```
Nha khoa Ví Dụ
nha khoa vi du
nha-khoa-vi-du
https://nhakhoavidu.com
123
```

Cleaned: `nha khoa ví dụ` (original `Nha khoa Ví Dụ`) và `nha khoa vi du`; trong Variants, `nha khoa vi du` được ghi là `variant_kept` của `nha khoa ví dụ` (bản có dấu thắng canonical). Removed: `https://nhakhoavidu.com` (url), `123` (numeric_only), `nha-khoa-vi-du` (duplicate của `nha khoa vi du`, hiện ở Variants với status `merged`). Từ 10 keyword trở lên, fuzzy dedup mới gộp thêm các cặp gần-trùng.
