# Agent notes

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

## Cursor Cloud specific instructions

This repo is an Astro 6 + Tailwind v4 static site (`nguyennlt-com`). Standard commands live in `README.md` and `package.json` scripts; the dev server (`pnpm dev`) serves on `http://localhost:4321/`.

- **Always use the bare `pnpm` (v10, matches CI's `pnpm/action-setup@v4` `version: 10`). Do NOT use `corepack pnpm`** — corepack resolves to pnpm 11, which auto-writes an invalid untracked `pnpm-workspace.yaml` (an `allowBuilds:` scaffold) and turns the ignored-build-scripts warning into a hard failure that breaks `pnpm check` and other `pnpm run` scripts. If an untracked `pnpm-workspace.yaml` containing `allowBuilds` appears, delete it.
- The `Ignored build scripts: esbuild, sharp, workerd` warning from `pnpm install` is harmless here — dev, `pnpm build`, unit tests, and e2e all work without them (OG images are generated via `satori` + `@resvg/resvg-js`, not `sharp`).
- e2e (`pnpm test:e2e`) needs Playwright browsers (`chromium` + `webkit`) and expects `PUBLIC_NEWSLETTER_WORKER_URL` set (see `.github/workflows/ci.yml`). It auto-runs `pnpm build && pnpm preview` on port 4321 as its web server.
- **Computer use:** Do not use computer use, screenshots, or screen recordings by default. Use them only when the task cannot be verified another way (shell, tests, quoted Markdown), or after proposing the use and waiting for Nguyên to approve. Writing or revising an article is not a reason: deliver the Markdown, quote changed passages, and run automated checks. Editorial images from `blog-visuals` still belong in chat as images; that is not computer use.
- Optional service: the Cloudflare newsletter worker under `workers/newsletter` (`wrangler dev`) is separate from the site and needs `KIT_API_KEY` / `KIT_FORM_ID` / `TURNSTILE_SECRET_KEY` secrets; it is not required to develop or test the static site.
