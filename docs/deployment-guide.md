# Deployment Guide — nguyennlt.com

## Architecture

```
GitHub (main branch)
   └─► GH Actions
         ├─► Cloudflare Pages (static site, nguyennlt.com)
         ├─► Cloudflare Worker (newsletter API, api.nguyennlt.com)
         └─► Cloudflare Worker (blog MCP, nguyennlt.com/mcp)
```

- Static site: Astro `output:'static'` → HTML/CSS/JS in `dist/` → Pages CDN
- Newsletter: edge Worker at `api.nguyennlt.com/newsletter/subscribe`
- Blog MCP: read-only Worker `nguyennlt-blog-mcp` on route `nguyennlt.com/mcp` (see "Blog MCP Worker")
- Secrets: Worker-only (`wrangler secret put`). Pages receives only `PUBLIC_*` vars.

## Current status

- Production: `https://nguyennlt.com` is canonical. `https://www.nguyennlt.com` stays attached to the
  Pages project but a zone Redirect Rule sends it to the apex with 301 (added 2026-09-26). DNS
  cutover from WordPress completed 2026-07-23; 22/22 production smoke checks passed.
- Pages production alias: `https://nguyennlt.pages.dev` remains available for comparison.
- Newsletter Worker: `https://api.nguyennlt.com/newsletter/subscribe` is live with exact-origin CORS
  for `https://nguyennlt.com`. Production smoke against the custom domain and the newsletter route
  is not blocked.

### Manual deploy (bypass GitHub Actions)

```bash
PUBLIC_SITE_URL=https://nguyennlt.com \
PUBLIC_NEWSLETTER_WORKER_URL=https://api.nguyennlt.com/newsletter \
pnpm build

wrangler pages deploy dist \
  --project-name=nguyennlt \
  --branch=main \
  --commit-hash=<git-sha>
```

Only variable *names* belong in this document. Values and worker secrets stay in ignored local env
files or the platform secret store.

### Route verification

`https://nguyennlt.com` and the Pages production alias must return `200` for live routes and
generated endpoints. The consolidated profile routes declared in `public/_redirects` must return
exact `301` to `/`: `/about`, `/about/`, `/projects`, `/projects/`.

## One-time setup

### 1. GitHub secrets

Repo Settings → Secrets and variables → Actions → New repository secret:

| Name                        | Source                                                               |
| --------------------------- | -------------------------------------------------------------------- |
| `CLOUDFLARE_API_TOKEN`      | Custom token: Account → Cloudflare Pages Edit + Workers Scripts Edit |
| `CLOUDFLARE_ACCOUNT_ID`     | Any CF dashboard page → right sidebar "Account ID"                   |
| `PUBLIC_TURNSTILE_SITE_KEY` | Turnstile site key (already in local `.env`)                         |
| `INDEXNOW_KEY`              | Content of `public/indexnow-key.txt`                                 |

### 2. Cloudflare Pages Direct Upload project

The existing `nguyennlt` project is deployed by GitHub Actions through Wrangler. Do not create a
second Git-integrated Pages project.

- Project name: `nguyennlt`
- Production branch: `main`
- Build command: `pnpm build` in `.github/workflows/deploy-pages.yml`
- Build output directory: `dist`
- Node version: `22.12.0`

The workflow supplies public build variables:

```
PUBLIC_SITE_URL=https://nguyennlt.com
PUBLIC_NEWSLETTER_WORKER_URL=https://api.nguyennlt.com/newsletter
PUBLIC_TURNSTILE_SITE_KEY=<site key>
```

Do NOT add `KIT_*` or `TURNSTILE_SECRET_KEY` to Pages — those are Worker-only.

### 3. Newsletter Worker

Local machine (one-time):

```bash
cd workers/newsletter
npx wrangler login
npx wrangler secret put KIT_API_KEY          # paste Kit API key
npx wrangler secret put KIT_FORM_ID          # paste 9357495
npx wrangler secret put TURNSTILE_SECRET_KEY # paste Turnstile secret
npx wrangler deploy
```

Verify route:

```bash
curl -i -X OPTIONS https://api.nguyennlt.com/newsletter/subscribe \
  -H "Origin: https://nguyennlt.com"
# Expect: 204 + Access-Control-Allow-Origin header
```

`workers/newsletter/wrangler.toml` owns the `api.nguyennlt.com` Custom Domain. Cloudflare creates
its DNS record and certificate during `wrangler deploy`.

### 3.1 Blog MCP Worker

Public, read-only MCP server (`search`, `list`, `get`) in `workers/blog-mcp`. No secrets, no
bindings. It serves from a post index generated from the site content, so it ships together with
content changes.

Deploy: `.github/workflows/deploy-blog-mcp.yml` runs on push to `main`. It runs `pnpm mcp:index`
(writes `workers/blog-mcp/generated/posts.json` from `src/content/blog`) and then `wrangler deploy`.
Manual equivalent:

```bash
pnpm mcp:index
cd workers/blog-mcp && pnpm install && pnpm exec wrangler deploy
```

`CLOUDFLARE_API_TOKEN` (the same repo secret used for Pages) needs, in addition to Pages edit:

- Account → Workers Scripts → Edit
- Zone (`nguyennlt.com`) → Workers Routes → Edit

Route patterns (zone `nguyennlt.com`): `nguyennlt.com/mcp` and `nguyennlt.com/mcp/*`. Do not use
`nguyennlt.com/mcp*`: it would also capture site pages whose path starts with `mcp`.

Worker routes take precedence over Pages for the same hostname. Verify after the first deploy:

```bash
curl -si https://nguyennlt.com/mcp -X POST \
  -H 'content-type: application/json' -H 'accept: application/json, text/event-stream' \
  -d '{"jsonrpc":"2.0","id":1,"method":"tools/list"}'
# Expect: 200 with search, list, get. https://nguyennlt.com/ket-noi-mcp must still be the Pages page.
```

Fallback: if the apex route does not take precedence over Pages (the request reaches Pages and
returns 404/HTML), serve the Worker on its own host instead: add a Custom Domain
`mcp.nguyennlt.com` in `workers/blog-mcp/wrangler.jsonc`, then update the endpoint URL in
`src/pages/ket-noi-mcp.astro`, `src/lib/ai-search/generate-llms-txt.ts` and the docs.

Site side: every post also exists as `/<category>/<slug>.md`. `public/_headers` gives those files
`Content-Type: text/markdown`, `X-Robots-Tag: noindex` and a `Link: <canonical>; rel="canonical"`
built from Pages `_headers` placeholders (`/:category/:slug.md`). `deploy-pages.yml` ignores only
root-level `*.md` (README etc.), so editing a post under `src/content/` deploys the site.

### 4. Custom domain + DNS

**Pages → Custom domains** → add `nguyennlt.com` + `www.nguyennlt.com`. CF auto-creates CNAME.

**Worker Custom Domain** — managed by `workers/newsletter/wrangler.toml`:

```toml
[[routes]]
pattern = "api.nguyennlt.com"
custom_domain = true
```

**DNS** — Cloudflare DNS tab:

- `CNAME @ nguyennlt.pages.dev` (proxied)
- `CNAME www nguyennlt.pages.dev` (proxied)

Do not add a manual `api` CNAME; the Worker Custom Domain owns that hostname.

**Redirect Rule** — Rules → Redirect Rules, "Redirect www to apex (nguyennlt.com)": wildcard
`https://www.nguyennlt.com/*` → `https://nguyennlt.com/${1}`, 301, preserve query string. Pages
`_redirects` cannot redirect by hostname, so this lives in the zone. `http://www` reaches it after
the HTTPS upgrade (two hops). Check: `curl -sI https://www.nguyennlt.com/` returns `301` with
`location: https://nguyennlt.com/`.

### 5. Turnstile allowlist update

Turnstile widget settings → Hostnames → add `nguyennlt.com` if not present.
Remove `localhost` when confident (optional; keep for dev).

### 6. Search Console + Bing WMT

**Google Search Console** → Add property → Domain property `nguyennlt.com` → TXT record verification → add TXT at Cloudflare DNS.

**Bing WMT** (https://www.bing.com/webmasters) → Add site → DNS TXT verification.

Both: submit `https://nguyennlt.com/sitemap-index.xml`.

### 6.1 Cloudflare: do not override origin robots.txt

Origin `/robots.txt` (`src/pages/robots.txt.ts`) **allows** search and training
crawlers (`OAI-SearchBot`, `GPTBot`, `Claude-SearchBot`, `ClaudeBot`,
`PerplexityBot`, `Google-Extended`) because the site wants citation. Cloudflare
can still prepend managed `Disallow: /` groups and **403** those user-agents at
the edge. Origin `Allow` cannot override a WAF block.

In the Cloudflare dashboard for `nguyennlt.com`:

1. **Security Settings → Bot traffic → Set your preference to block training in
   robots.txt** → **Off**. Live `/robots.txt` must **not** contain
   `# BEGIN Cloudflare Managed content`.
   Docs: https://developers.cloudflare.com/bots/additional-configurations/managed-robots-txt/
2. **Security Settings → Configure AI bot policies** (legacy: **Block AI bots**)
   → **Allow (do not block)** for Search. If origin continues to allow
   `GPTBot` / `ClaudeBot`, also allow Training. Mixed-purpose crawlers blocked
   for training will also miss search.
   Docs: https://developers.cloudflare.com/bots/additional-configurations/block-ai-bots/

Verify after saving (expect `HTTP/2 200` and no Cloudflare managed preamble):

```bash
curl -sI -A 'GPTBot' https://nguyennlt.com/ | head -n 1
curl -sI -A 'OAI-SearchBot' https://nguyennlt.com/ | head -n 1
curl -s https://nguyennlt.com/robots.txt | head -n 20
```

`production-smoke` fails if the managed preamble is present or those user-agents
get 403.

### 7. Web Analytics

CF Pages project → **Metrics → Web Analytics → Enable**. Zero-code beacon auto-injects.

## DNS cutover timeline (WordPress → Cloudflare Pages)

> Completed 2026-07-23. Root and `www` resolve to Cloudflare Pages. Keep this sequence as the
> rollback playbook; do not treat it as a pending launch step.

- **T-48h:** Lower existing WP DNS A/CNAME **TTL to 300s** on current DNS provider.
- **T-1h:** Deploy newsletter worker + verify reachable (`curl`).
- **T-0:** Switch nameservers to Cloudflare (if not already on CF DNS) OR point CNAME to `nguyennlt.pages.dev`. WordPress server **stays running** — do NOT shut down.
- **T+15min:** `curl https://nguyennlt.com` returns CF headers. Run production smoke locally:
  ```bash
  PLAYWRIGHT_BASE_URL=https://nguyennlt.com pnpm exec playwright test production-smoke
  ```
  Enable DNSSEC + Web Analytics.
- **T+24h:** Raise TTL back to `3600s`.
- **T+72h:** If no 5xx spike + GSC healthy → decommission WP (delete DB + files).

## Publishing workflow

```
1. git checkout -b post/<slug>
2. pnpm new:post <slug>
   # interactive: choose category → creates
   # src/content/blog/<category>/YYYY-MM-DD-<slug>.md with draft:true
3. Edit the file — body, title, description, tags, ogImage (optional)
4. Flip draft:false when ready
5. git add . && git commit -m "post: <slug>"
6. git push -u origin post/<slug>
7. CF Pages auto-creates preview URL:
   https://<branch>.nguyennlt.pages.dev
8. Review preview on desktop + mobile:
   - dark/light toggle
   - OG image at /og/<slug>.png
   - mobile hamburger
9. Open PR → GH Actions: lint + typecheck + tests + build + e2e
10. Merge to main → prod deploy fires automatically
```

## A11y pre-launch checklist (manual keyboard-only QA)

Automated axe rules are covered by Playwright. Before first launch, manually tab through:

- `/` (homepage)
- `/ai` (pillar listing)
- `/ai/sample-ai-trends-2026` (post page)
- `/contact`

Per page:

- [ ] Tab through entire page without mouse — focus ring visible at every stop
- [ ] Logical tab order (left→right, top→bottom; no focus traps)
- [ ] Esc closes search dialog
- [ ] Theme toggle activates with Enter/Space
- [ ] TOC links navigable by keyboard; Enter jumps to heading
- [ ] Screen reader spot-check one page (macOS VoiceOver `Cmd+F5`)

## Monthly backup

No automation — set calendar reminder:

```bash
cd /Users/plateau/Project/nguyennlt.com
git bundle create ~/backups/nguyennlt-$(date +%Y%m).bundle --all
# Upload bundle to iCloud / Google Drive manually
```

Restore: `git clone nguyennlt-YYYYMM.bundle <new-dir>`.

## Security rotations

| Secret                 | When to rotate                                                                                                       |
| ---------------------- | -------------------------------------------------------------------------------------------------------------------- |
| `KIT_API_KEY`          | **Before first production deploy** (the one currently in `.env` was posted in a Claude session — potentially logged) |
| `TURNSTILE_SECRET_KEY` | If suspected leak, or annually                                                                                       |
| `CLOUDFLARE_API_TOKEN` | Annually, or if team member leaves                                                                                   |

Rotation flow for Kit:

```
1. Kit dashboard → Settings → Advanced → API → Generate new key
2. wrangler secret put KIT_API_KEY   # paste new key
3. Test: curl -X POST https://api.nguyennlt.com/newsletter/subscribe ...
4. Kit dashboard → delete old key
```

## Rollback

| Symptom                     | Action                                                                        |
| --------------------------- | ----------------------------------------------------------------------------- |
| 5xx rate > 2% after cutover | Cloudflare Pages → Deployments → "Rollback" to previous green deploy          |
| Newsletter signups 500      | Worker bug — redeploy worker with `wrangler deploy` from last green commit    |
| Full outage                 | DNS revert: swap nameservers back to WP host, TTL 300s means <5 min effective |

## Unresolved / deferred

- Giscus comments (defer post-launch when traffic justifies)
- CSP header via `_headers` (stretch goal)
- Self-host web fonts for CLS improvement (currently relying on system fallbacks)
