# Editorial skills: cấu trúc, lịch sử, cách tra cứu

Cập nhật: 2026-10-23. Skill cài từ gói SEOKit (`node <gói>/install.mjs .`), không sửa trực tiếp trong repo này. Bản đang cài: SEOKitSkills `f5c3558` (sau `v1.0.0`, mục "Chưa phát hành" trong CHANGELOG của gói).

## Cấu trúc hiện tại

Skill chỉ giữ quy trình và lệnh gọi. Luật nằm trong dataset, nạp theo từng bước. Có hai lớp: **lõi** đi kèm skill (dùng chung mọi site) và **gói site** `.editorial/` nằm trong repo của từng site.

| Phần | Đường dẫn |
|---|---|
| Quy trình | `.agents/skills/<skill>/SKILL.md` cho 7 skill SEOKit; Claude Code đọc qua symlink `.claude/skills/<skill>`, Cursor đọc thẳng `.agents/skills/` |
| Luật lõi (hard, default, lint, guide) | `.agents/skills/blog-write/data/rules.json` |
| Thuật ngữ lõi | `.agents/skills/blog-write/data/terminology.json` |
| CLI | `.agents/skills/blog-write/scripts/{editorial,terminology,keyword-map}.mjs` (thư viện `scripts/lib/`); test của skill nằm ở repo SEOKit, repo này chỉ giữ `tests/unit/site-pack.test.ts` |
| Script kiểm tra | `.agents/skills/blog-audit/scripts/analyze-article.mjs`, `.agents/skills/blog-visuals/scripts/validate-visual-manifest.mjs` |
| Gói site nguyennlt | `.editorial/`: `site.md` (hợp đồng site), `site.json`, `identity.yaml`, `rules.json` (taste + thương hiệu; `house-opening-callout-sapo`, `house-faq-before-close`, `house-h2-chain` giữ khuôn bài cũ sau khi lõi nới thành `default`), `terminology.json`, `learnings.jsonl`; thêm khi thiết lập từ khoá: `keyword-rules.json`, `keyword-map.json`; ảnh bìa: `thumbnail/` |
| Cập nhật skill | Giải nén gói SEOKit mới, chạy `node <gói>/install.mjs .`; bản cũ đã sửa tay được backup vào `.seokit-backup/` |

Placeholder trong `SKILL.md` là thư mục skill tương ứng trong `.agents/skills/`: `<BW>` blog-write, `<BA>` blog-audit, `<BV>` blog-visuals, `<KC>` keyword-cleaner, `<KA>` keyword-analyzer, `<SI>` search-intent-analyzer, `<TG>` thumbnail-generator.

```bash
node <BW>/scripts/editorial.mjs packet <setup|brief|research|outline|draft|links|visuals|audit|publish|learn> [--format la-gi] [--funnel TOFU] [--first-hand khong]
node <BW>/scripts/editorial.mjs search "<câu hỏi>"          # tìm được cả không dấu; mục guide chỉ ra khi search
node <BW>/scripts/editorial.mjs show <id>
node <BW>/scripts/editorial.mjs add --tier taste --source "owner:<ngày> <bài>" ...   # gu của site, ghi vào .editorial/rules.json
node <BW>/scripts/editorial.mjs validate
node <BW>/scripts/keyword-map.mjs next                       # keyword tiếp theo chưa có bài
```

Thêm luật vào dataset của site (`.editorial/`), không sửa SKILL.md hay luật lõi trong repo này: luật dùng chung đi vào repo SEOKit và đến đây qua gói mới. Site không được ghi đè hay tắt luật `hard`.

## Skill cũ ở đâu (chỉ để tra cứu lịch sử)

Đây là bản lưu trữ, không phải hướng dẫn đang áp dụng. Khi viết, audit hay làm ảnh, chỉ dùng `SKILL.md` hiện tại và `node .agents/skills/blog-write/scripts/editorial.mjs`; không đọc các bản dưới đây trừ khi chủ site yêu cầu so sánh hoặc khôi phục.

| Phiên bản | Chỗ tìm |
|---|---|
| Skill gốc trên `main`, trước khi nới lỏng (markdown dài, khoảng 24 nghìn chữ) | commit `15522fd`: `git show 15522fd:.agents/skills/blog-write/SKILL.md`; bản trên đĩa `/Users/plateau/Project/nguyennlt.com/.agents/skills/` |
| Skill đã nới lỏng, đã commit | commit `de98d7e`: `git show de98d7e:.agents/skills/<skill>/<file>` |
| Bản đang sửa dở ngay trước khi chuyển sang dataset (có cập nhật Google Search 2026-09-26, `search-publication.md` chưa từng commit) | `plans/260925-1511-loosen-blog-skills/reports/dataset-migration/retired-references/` (xem `README.md` trong đó) |
| Ánh xạ luật cũ → id trong dataset | `plans/260925-1511-loosen-blog-skills/reports/dataset-migration/merge-log.md` |

## Vì sao đổi

- Phase 5 (`plans/260925-1511-loosen-blog-skills/reports/comparison.md`): bản skill nới lỏng thua bản cũ 2/3 cặp; lỗi chính do công thức viết ép quá (ví dụ bị ép vào sapo, lộ marker, Trả lời nhanh lê thê).
- Test `n8n là gì` (`plans/reports/n8n-la-gi-test/`): bản không dùng skill và bản Opus viết ngoài repo ngang chất lượng; chất lượng đến từ research, không từ công thức. Nhận xét của chủ site thành 18 luật `taste`.

## Việc còn mở

- Chưa kiểm chứng bằng đọc bài: viết lại `n8n là gì` bằng skill mới, đọc mù cùng hai bản trong `plans/reports/n8n-la-gi-test/` (Phase 7 trong `plans/260925-1511-loosen-blog-skills/plan.md`).
- Bản skill cũ ở cấp user (`~/.claude/skills`, `~/.codex/skills`, `~/.cursor/skills`, `~/.agents/skills`) đã xoá (2026-10-19); chỉ còn bản trong repo.
