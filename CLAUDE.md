# Claude Code notes

## Skills — đồng bộ bắt buộc

Sửa **một** skill vẫn phải đồng bộ **cả ba** skill sang Codex, Claude Code, và Cursor.

| Skill | Việc |
|---|---|
| `blog-write` | Viết bài |
| `blog-audit` | Audit bài |
| `blog-visuals` | Ảnh editorial |

Canonical (Codex): `.agents/skills/`  
Mirrors: `.claude/skills/` (Claude Code), `.cursor/skills/` (Cursor)

Sau mọi create/edit/delete skill:

```bash
bash scripts/sync-agent-skills.sh
bash scripts/sync-agent-skills.sh --check
```

`--check` phải pass cho cả ba skill ở cả ba thư mục. Không sửa mirror một mình. Không dùng `.codex/skills/` trong repo; `~/.codex/skills/` chỉ là bản user-level. Chi tiết site (brand, path, author, luật taste) nằm trong gói site `.editorial/` (bắt đầu từ `.editorial/site.md`).
