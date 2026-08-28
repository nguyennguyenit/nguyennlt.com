# Agent notes

## Skills — đồng bộ bắt buộc

Sửa **một** skill vẫn phải đồng bộ **cả ba** skill sang Codex, Claude Code, và Cursor.

| Skill          | Việc          |
| -------------- | ------------- |
| `blog-write`   | Viết bài      |
| `blog-audit`   | Audit bài     |
| `blog-visuals` | Ảnh editorial |

Canonical (Codex): `.agents/skills/`  
Mirrors: `.claude/skills/` (Claude Code), `.cursor/skills/` (Cursor)

Sau mọi create/edit/delete skill:

```bash
bash scripts/sync-agent-skills.sh
bash scripts/sync-agent-skills.sh --check
```

Lệnh mặc định chỉ đồng bộ hai mirror trong repo và giữ nguyên mọi sibling không thuộc allowlist. Cài đặt user-level là giao dịch riêng, chỉ chạy khi đã được cho phép rõ ràng:

```bash
bash scripts/sync-agent-skills.sh --home \
  --home-authorization /absolute/path/to/approved-home-install.json \
  --home-authorization-hash <sha256>
bash scripts/sync-agent-skills.sh --check-home \
  --home-authorization /absolute/path/to/approved-home-install.json \
  --home-authorization-hash <sha256>
```

`--check` phải pass cho cả ba skill ở cả ba thư mục trong repo. Không sửa mirror một mình. Không dùng `.codex/skills/` trong repo; `~/.codex/skills/` chỉ là bản user-level. Chi tiết site (brand, path, author) nằm trong `blog-write/references/project-contract.md`.

## Skill learning controller

`scripts/skill-learning-loop.mjs` chỉ được ghi evidence đã sanitize vào root do controller sở hữu. Nó không được sửa skill/Git/article, gọi model, chạy sync/promotion, hoặc tạo owner approval. Raw A/B artifacts và blind mapping phải ở user-data root ngoài mọi repo/worktree; approval JSON phải ở host-owned root riêng mà controller chỉ đọc. Thiếu fresh-process attestation, exact loaded-byte hash, isolation probe, raw artifact byte, sealed mapping, independent audit, hoặc user-role approval provenance thì kết quả là `BLOCKED`.

`scripts/promote-agent-skills.mjs` và `scripts/sync-agent-skills.sh` là mutation boundary tách biệt, dùng chung Git mutation lock và có journal/rollback/reconcile. Promotion chỉ được chạy sau khi trusted host resolver mở lại controller-owned ticket; resolver này chưa có thì CLI trả `HOST_CAPABILITY_BLOCKED`. Home install là giao dịch thứ hai, bắt buộc bind đúng source-tree hashes, promotion ticket/receipt, owner approval và user-role event, rồi được trusted host resolver xác minh chéo; chỉ file `0600` là chưa đủ. Bare `--home`/`--check-home` phải fail-closed. Không đưa model generation, approval ingress, hoặc home install vào CI.

## Cursor Cloud specific instructions

This repo is an Astro 6 + Tailwind v4 static site (`nguyennlt-com`). Standard commands live in `README.md` and `package.json` scripts; the dev server (`pnpm dev`) serves on `http://localhost:4321/`.

- **Always use the bare `pnpm` (v10, matches CI's `pnpm/action-setup@v4` `version: 10`). Do NOT use `corepack pnpm`** — corepack resolves to pnpm 11, which auto-writes an invalid untracked `pnpm-workspace.yaml` (an `allowBuilds:` scaffold) and turns the ignored-build-scripts warning into a hard failure that breaks `pnpm check` and other `pnpm run` scripts. If an untracked `pnpm-workspace.yaml` containing `allowBuilds` appears, delete it.
- The `Ignored build scripts: esbuild, sharp, workerd` warning from `pnpm install` is harmless here — dev, `pnpm build`, unit tests, and e2e all work without them (OG images are generated via `satori` + `@resvg/resvg-js`, not `sharp`).
- e2e (`pnpm test:e2e`) needs Playwright browsers (`chromium` + `webkit`) and expects `PUBLIC_NEWSLETTER_WORKER_URL` set (see `.github/workflows/ci.yml`). It auto-runs `pnpm build && pnpm preview` on port 4321 as its web server.
- **Computer use:** Do not use computer use, screenshots, or screen recordings by default. Use them only when the task cannot be verified another way (shell, tests, quoted Markdown), or after proposing the use and waiting for Nguyên to approve. Writing or revising an article is not a reason: deliver the Markdown, quote changed passages, and run automated checks. Editorial images from `blog-visuals` still belong in chat as images; that is not computer use.
- Optional service: the Cloudflare newsletter worker under `workers/newsletter` (`wrangler dev`) is separate from the site and needs `KIT_API_KEY` / `KIT_FORM_ID` / `TURNSTILE_SECRET_KEY` secrets; it is not required to develop or test the static site.
