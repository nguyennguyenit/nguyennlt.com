# omnichannel

Internal tool at `https://omnichannel.nguyennlt.com`: an interactive phase × channel diagram (6 phases × 19 channels, 69 blocks, 219 links) and a read-only MCP server over the same data, plus an owner-only marketing + AI knowledge base. One Cloudflare Worker serves both. Cloudflare Access protects the diagram, `/api/*` and `/admin/*`. OAuth (Access for SaaS login) protects `/mcp`. Data permission: [`docs/permission.md`](docs/permission.md).

Run every command from `workers/omnichannel/`. Use bare `pnpm` (v10).

## Connect a client

The MCP URL is `https://omnichannel.nguyennlt.com/mcp`. Each client opens a consent page that shows where the token goes, then an Access one-time PIN login. Only allow-listed emails get in.

| Client | Setup |
|---|---|
| Claude Code | `claude mcp add --transport http omnichannel https://omnichannel.nguyennlt.com/mcp`, then `/mcp` → authenticate |
| Cursor | `~/.cursor/mcp.json`: `{"mcpServers":{"omnichannel":{"url":"https://omnichannel.nguyennlt.com/mcp"}}}` → Connect |
| Claude.ai | Settings → Connectors → Add custom connector → the MCP URL |
| ChatGPT | Settings → Connectors (Developer mode) → add the MCP URL → OAuth |

Tools (all read-only): `omni_overview`, `omni_phase`, `omni_channel`, `omni_block`, `omni_search`, `omni_path`, `omni_plan`, `omni_audit`, `omni_notes`. Every returned item carries a deep link (`?block=`, `?phase=`, `?channel=`, `?platform=`, `?link=`, `?notes=`). `omni_audit` with channels only runs in coverage mode and never reports a broken chain; pass block statuses to get chain mode.

Owner only (`OWNER_EMAIL`): `kb_search` (diacritic-insensitive BM25 over section chunks → `ref`, `path`, `kind` topic|note, title, section, snippet; topics get a modest preference over lesson notes) and `kb_read` (`ref` or knowledge-relative `path`, optional `section` by name or number → body, outline, `related` documents). Other allow-listed users never see these tools.

## Edit the data

1. Edit `data/*.yaml`. Set `rewritten: true` on any phase, channel, block, link or note item you rewrite.
2. `pnpm validate` must print `OK phases=6 platforms=10 channels=19 blocks=69 links=219 noteItems=42 brokenRefs=0`. An intentional change in counts updates `data/baseline.json` in the same commit.
3. `pnpm count:rewritten` reports rewrite progress per entity.

The source brand must never appear in `data/`, `generated/framework.json`, `dist/` or any `omni_*` response. `pnpm validate`, `pnpm build:data` and `pnpm scan:dist` enforce this.

## Update the knowledge base

`kb/` mirrors the owner's knowledge repo (marketing + AI): `kb/<domain>/sources/<course>/notes/*.md` (lesson notes) and `kb/<domain>/topics/**/*.md` (synthesized topics). No transcripts, frames or videos.

1. `pnpm import:kb --from <knowledge repo root>` replaces `kb/` with every `*/sources/*/notes/*.md` and `*/topics/**/*.md` under it (one import covers both domains; paths stay root-relative).
2. `pnpm build:data` writes `generated/kb.json` and prints `notes=… chunks=…`. Notes: the build drops the header (source file, video, cross-references), skips notes without a `## ` section, merges copies with identical bodies (`copies`). Topics: title and `aliases` come from the frontmatter (aliases are searchable; the `reviewed` map is ignored) and the lead becomes section `Tổng quan`. Links between documents become two-way `related` refs.
3. Commit `kb/` and push; CI deploys. The Worker bundle must stay under the plan's compressed size limit (`pnpm exec wrangler deploy --dry-run --outdir .wrangler/dry` prints it).

Agent CLI over `generated/kb.json` (run `pnpm build:data` first; owner-only data, never publish its output):

- `pnpm kb:search "<q>" [--limit N] [--json]` prints `KIẾN THỨC (bằng chứng)`, then per hit `[topic|note] <path> § <section> (score)` and a snippet.
- `pnpm kb:read <ref|path> [--section <name|number>] [--json]` prints one document or section with its outline and `related`.

Retrieval eval: `pnpm eval:kb --from <knowledge repo root> [--set <file>] [--json]` builds the KB in memory and scores `<root>/eval/kb.jsonl` (Hit@5, evidence-complete, mean context chars per group, holdout split, out-of-knowledge confidence, failing queries). Ranking constants (`TOPIC_BOOST`, `TITLE_BOOST`) sit at the top of `src/kb/index.ts`.

## Develop and test

| Command | What it does |
|---|---|
| `pnpm test` | Unit tests (schema, import, core, web state, scanner) |
| `pnpm test:worker` | Worker tests in workerd (Access JWT, OAuth, consent, MCP, revoke) |
| `pnpm test:e2e` | Playwright against the built SPA with real data |
| `pnpm typecheck` | Node/web project and Worker project |
| `pnpm build:web && pnpm scan:dist` | Build the SPA and prove `dist/` holds no framework data |
| `pnpm dev` | Local Worker on `http://localhost:8788` (needs `.dev.vars` from `.dev.vars.example`, `DEV=1`). Serves OAuth/MCP discovery, consent and routing. The diagram shows "HTTP 403" locally because `/api/framework` requires a real Access token; use `pnpm test:e2e` for the diagram |

Run a single test file with `pnpm exec vitest run <file>` (Worker: add `--config vitest.worker.config.ts`).

## Deploy

Pushes to `main` that touch this package run `.github/workflows/omnichannel.yml`: validate, typecheck, unit, Worker, e2e and dist scan, then `wrangler versions upload` → `versions deploy` → `triggers deploy`. The deploy refuses placeholder config.

Secrets (`pnpm exec wrangler secret put <NAME>`): `ACCESS_CLIENT_ID`, `ACCESS_CLIENT_SECRET`, `ALLOWED_EMAILS` (comma-separated, lowercase), `OWNER_EMAIL`. Never commit emails.

## Revoke access

- Remove the email from `ALLOWED_EMAILS` (`pnpm exec wrangler secret put ALLOWED_EMAILS`). Every MCP request re-checks the list, so the next call fails. Also remove the email from both Access policies.
- Revoke stored OAuth grants: as the owner, signed in at `https://omnichannel.nguyennlt.com/`, run in the browser console:

  ```js
  await (await fetch("/admin/revoke", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ email: "member@example.com" }) })).json()
  ```

  The response is `{ "revoked": n }`; that member's clients must sign in again.
