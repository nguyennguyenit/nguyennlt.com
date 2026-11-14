# blog-mcp

Public, read-only [MCP](https://modelcontextprotocol.io) server for the blog, so agents can search and read posts. Cloudflare Worker `nguyennlt-blog-mcp`, Streamable HTTP at `https://nguyennlt.com/mcp`. No auth, no KV, no D1: every request is answered from a post index bundled into the Worker.

The human-facing explanation lives on the site at `/ket-noi-mcp`. Each post also has a static Markdown copy at `/<category-slug>/<slug>.md`.

## Data flow

```
src/content/blog/** --(pnpm mcp:index, repo root)--> workers/blog-mcp/generated/posts.json --(bundled)--> Worker
```

`generated/posts.json` is gitignored. The production bundle imports it, so `wrangler deploy` / `wrangler dev` **fail at the bundling step if it is missing**. Type-checking and tests do not need it: tests alias the import to `tests/fixtures/posts.json`.

Search reuses `src/lib/search/phrase-rank.ts` from the site (imported by relative path, bundled by wrangler): whole-phrase ranking that ignores Vietnamese tone marks and `đ`. When whole-phrase hits do not fill `limit`, posts matching individual words follow.

## Tools

All tools are read-only. Every result carries the canonical `url`; clients should cite it.

| Tool | Input | Output |
| --- | --- | --- |
| `search` | `q` (required), `limit` 1-20 (default 5) | `{ query, results: [{ slug, category, title, description, url, markdownUrl, pubDatetime, excerpt }] }` |
| `list` | `category` (`ai` / `seo` / `digital-marketing`), `tag`, `limit` 1-50 (default 20), `offset` | `{ total, posts: [metadata without body] }`, newest first |
| `get` | `url` or `slug` (`<slug>` or `<category-slug>/<slug>`) | the full post, Markdown in `body`; unknown post is a tool error (`isError`) explaining how to find slugs |

`GET /` returns a JSON pointer to the connect page; any other path outside `/mcp` returns a JSON 404.

## Local development

Use pnpm 10 (`packageManager: pnpm@10.32.0`).

```bash
pnpm install                 # repo root
pnpm mcp:index               # repo root: writes workers/blog-mcp/generated/posts.json
cd workers/blog-mcp
pnpm install
pnpm dev                     # http://localhost:8789/mcp
```

Re-run `pnpm mcp:index` after changing posts.

## Tests

```bash
cd workers/blog-mcp
pnpm typecheck               # tsc over the worker, tests and phrase-rank.ts
pnpm test                    # vitest in workerd (@cloudflare/vitest-plugin), fixture data
```

## Deploy

`.github/workflows/deploy-blog-mcp.yml` runs `pnpm mcp:index`, typecheck, tests and a `wrangler deploy --dry-run` bundle on pull requests, and on push to `main` also runs `wrangler deploy` (applies the routes `nguyennlt.com/mcp` and `nguyennlt.com/mcp/*`, zone `nguyennlt.com`) followed by a smoke test against production. It uses the `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID` secrets (the token needs Workers Scripts edit plus Workers Routes edit on the zone). A post-only change redeploys the Worker because the index is bundled.

Manual deploy: `pnpm mcp:index` at the root, then `pnpm exec wrangler deploy` here. Dry run: `pnpm exec wrangler deploy --dry-run --outdir /tmp/blog-mcp-dry`.

Do not widen the route to `nguyennlt.com/mcp*`: it would also capture site pages whose path starts with `mcp`.

## Connect

```bash
# Claude Code
claude mcp add --transport http nguyennlt https://nguyennlt.com/mcp

# Codex CLI (~/.codex/config.toml)
#   [mcp_servers.nguyennlt]
#   url = "https://nguyennlt.com/mcp"

# Inspect
npx @modelcontextprotocol/inspector   # transport: Streamable HTTP, URL: https://nguyennlt.com/mcp
```

Raw check:

```bash
curl -s https://nguyennlt.com/mcp \
  -H 'content-type: application/json' -H 'accept: application/json, text/event-stream' \
  -d '{"jsonrpc":"2.0","id":1,"method":"tools/list"}'
```
