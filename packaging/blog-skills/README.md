# Blog skills: cài đặt và khởi tạo cho một website

Tài liệu này dành cho AI agent (Claude Code, Codex, Cursor) đọc rồi tự làm. Người dùng chỉ cần nói: "Đọc README này, cài skill và setup cho site của mình."

Mục tiêu khi xong: ba skill `blog-write`, `blog-audit`, `blog-visuals` chạy được trong repo của site, và site có gói `.editorial/` riêng do chủ site xác nhận.

## Trong gói có gì

- `skills/blog-write/`: quy trình viết, bộ máy luật (`scripts/`), luật lõi và thuật ngữ tiếng Việt (`data/`).
- `skills/blog-audit/`, `skills/blog-visuals/`: audit và ảnh minh họa. Hai skill này gọi bộ máy trong `blog-write`, nên cả ba phải nằm cạnh nhau.
- Không có dữ liệu của site nào. Danh tính, giọng văn, thương hiệu, gu của chủ site đều do bước khởi tạo tạo ra.

Chỉ cần Node.js 18 trở lên, không cài thêm package nào.

## Bước 1: cài skill

Chép **cả ba** thư mục trong `skills/` vào thư mục skill mà công cụ đang dùng, giữ chúng là thư mục anh em:

| Công cụ | Trong repo của site | Cấp người dùng |
|---|---|---|
| Claude Code | `.claude/skills/` | `~/.claude/skills/` |
| Codex | `.agents/skills/` | `~/.codex/skills/` |
| Cursor | `.cursor/skills/` | `~/.cursor/skills/` |

Nên cài trong repo của site để cả nhóm dùng cùng một bản. Có sẵn skill cùng tên thì hỏi người dùng trước khi ghi đè.

Kiểm tra, chạy từ gốc repo của site (`$BW` là đường dẫn tới thư mục `blog-write` vừa chép):

```bash
node $BW/scripts/editorial.mjs validate   # mong đợi: OK: core … rules, no site pack
```

## Bước 2: khởi tạo gói site (bước 0 của blog-write)

Lấy luật cho bước này rồi làm theo, luật là nguồn chính, mục dưới chỉ là hướng:

```bash
node $BW/scripts/editorial.mjs packet setup --guide
```

1. **Đọc repo trước, chưa hỏi gì.** Tìm bằng chứng: framework và lệnh build/check, thư mục chứa bài và frontmatter, chuyên mục và URL, trang giới thiệu và byline, màu và font, giọng của vài bài gần nhất, cách bài được đăng (git, CI, CMS). Site không có repo thì chuyển sang hỏi.
2. **Site card.** Một thẻ tiếng Việt, mỗi dòng ghi nguồn: đọc từ file nào, suy ra từ đâu, hay còn trống. Những thứ **không bao giờ tự suy ra**: xưng hô, người duyệt bài, quan hệ với sản phẩm và điều phải công khai, chính sách trải nghiệm thực tế, mục tiêu bán hàng, có viết mảng YMYL không. Hỏi một lượt, chỉ hỏi chỗ trống, chờ chủ site trả lời `ok` hoặc sửa từng dòng.
3. **Ghi gói site** vào `.editorial/` ở gốc repo, xem mục dưới.
4. **Hiệu chỉnh** nếu site đã có bài: chạy kiểm tra trên vài bài cũ; lỗi lặp lại thì hỏi chủ site đó là phong cách của site (ghi thành luật site) hay lỗi (giữ luật lõi).

## Gói site `.editorial/`

| File | Việc | Ghi chú |
|---|---|---|
| `site.md` | Hợp đồng site: đường dẫn, lệnh, chuyên mục, frontmatter, nhãn callout trả lời nhanh và tiêu đề FAQ của site, cách đăng bài, người duyệt | Văn bản tự do, agent đọc trước mọi bước |
| `site.json` | Đường dẫn cho script | `{ "contentRoot": "<thư mục chứa bài>", "assetRoot": "<thư mục ảnh>/{slug}" }` |
| `identity.yaml` | Danh tính và giọng văn | Phải có `voice.writer` và `voice.reader` (xưng hô); thêm hồ sơ, độc giả mặc định, quan hệ sản phẩm nếu có |
| `rules.json` | Lớp luật của site | `{ "version": 1, "updated": "YYYY-MM-DD", "rules": [], "disable": [] }`; bắt đầu rỗng |
| `learnings.jsonl` | Nhật ký bài học, chỉ ghi thêm | Có thể để trống |
| `terminology.json` | Thuật ngữ riêng của site | Tùy chọn, cùng dạng với `data/terminology.json` |

Thêm luật cho site bằng CLI thay vì sửa tay: `node $BW/scripts/editorial.mjs add --tier taste ...` (ghi vào `.editorial/rules.json`). Muốn thay một luật lõi thì đặt luật cùng `id` trong `rules`; muốn tắt thì thêm `id` vào `disable`.

Ranh giới:
- Không chép danh tính, gu, thương hiệu hay nhật ký của site khác, kể cả site mà gói skill này được tách ra.
- Không ghi đè hay tắt luật `hard`; CLI sẽ báo lỗi.
- Luật `taste` bắt đầu từ 0 và lớn dần theo những lần chủ site sửa bài.

## Xong khi

```bash
node $BW/scripts/editorial.mjs validate          # OK: core … rules, site … (không còn "no site pack")
node $BW/scripts/editorial.mjs packet brief      # không còn cảnh báo thiếu gói site
```

và chủ site đã xác nhận Site card. Từ đây gọi `blog-write` để viết bài như bình thường; lần sau skill tự đọc `.editorial/`, chỉ hỏi lại dòng nào đã lệch.
