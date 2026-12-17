# Claude Code notes

## Skills — cài từ gói SEOKit

Bảy skill (`blog-write`, `blog-audit`, `blog-visuals`, `keyword-cleaner`, `keyword-analyzer`, `search-intent-analyzer`, `thumbnail-generator`) được cài từ gói SEOKit vào `.agents/skills/`; `.claude/skills/<skill>` là symlink tới `../../.agents/skills/<skill>`. Không sửa skill trực tiếp trong repo này.

Cập nhật: giải nén gói mới rồi chạy `node <thư-mục-gói>/install.mjs .` ở gốc repo. File đã sửa tay được backup vào `.seokit-backup/` (gitignore). Chi tiết site (brand, path, author, luật taste, từ khoá) nằm trong gói site `.editorial/` (bắt đầu từ `.editorial/site.md`). Bản ở `~/.claude/skills` cùng tên có thể che bản trong repo.
