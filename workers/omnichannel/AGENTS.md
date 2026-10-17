# Agent notes — omnichannel

- Standalone package inside the blog repo. Run every command with cwd `workers/omnichannel/`. No pnpm workspace.
- Use bare `pnpm` (v10). Never `corepack pnpm`.
- Never commit `.import-cache/` or `generated/`.
- Data edits go in `data/*.yaml` and must pass `pnpm validate`.
- The source brand may appear only in the allow-listed paths from `docs/permission.md`; never in `data/`, `generated/`, `dist/`, or any MCP/HTTP response.
- Run a single test file with `pnpm exec vitest run <file>` (`pnpm test -- <file>` does not filter).
- Cloudflare dashboard, Zero Trust and DNS changes require explicit user approval.
