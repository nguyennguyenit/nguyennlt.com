# Skill cũ trước khi chuyển sang dataset (26/09/2026)

Ba lớp, từ cũ nhất tới mới nhất:

| Phiên bản | Ở đâu | Cách xem |
|---|---|---|
| Skill gốc trên `main` (trước khi nới lỏng) | commit `15522fd` | `git show 15522fd:.agents/skills/blog-write/SKILL.md`; bản trên đĩa: `/Users/plateau/Project/nguyennlt.com/.agents/skills/` |
| Skill đã nới lỏng, đã commit | commit `de98d7e` (nhánh `codex/loosen-blog-skills`) | `git show de98d7e:.agents/skills/<skill>/<file>` |
| Bản đang sửa dở, chưa commit, ngay trước khi chuyển | thư mục này | mở trực tiếp |

Thư mục này giữ đúng cấu trúc `.agents/skills/`:

- `*/references/*.md`: 10 file references, chuyển nguyên vẹn (kể cả `search-publication.md` chưa từng commit).
- `*/SKILL.md`: 3 file SKILL.md khôi phục từ transcript phiên làm việc (lần đọc ngay trước khi viết lại). Dòng bị cắt 768 ký tự khi đọc được bù từ `de98d7e` khi phần đầu trùng khớp; mọi dòng khác là nguyên văn.

Bảng ánh xạ luật cũ → mục trong `data/editorial-rules.json`: `../merge-log.md`.
