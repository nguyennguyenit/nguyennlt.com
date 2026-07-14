# Deployment Guide — nguyennlt.com

## Architecture

```
GitHub (main branch)
   └─► GH Actions
         ├─► Cloudflare Pages (static site, nguyennlt.com)
         └─► Cloudflare Worker (newsletter API, api.nguyennlt.com)
```

- Static site: Astro `output:'static'` → HTML/CSS/JS in `dist/` → Pages CDN
- Newsletter: edge Worker at `api.nguyennlt.com/newsletter/subscribe`
- Secrets: Worker-only (`wrangler secret put`). Pages receives only `PUBLIC_*` vars.

## One-time setup

### 1. GitHub secrets

Repo Settings → Secrets and variables → Actions → New repository secret:

| Name                        | Source                                                                                        |
| --------------------------- | --------------------------------------------------------------------------------------------- |
| `CLOUDFLARE_API_TOKEN`      | https://dash.cloudflare.com/profile/api-tokens → Create (template: "Edit Cloudflare Workers") |
| `CLOUDFLARE_ACCOUNT_ID`     | Any CF dashboard page → right sidebar "Account ID"                                            |
| `PUBLIC_TURNSTILE_SITE_KEY` | Turnstile site key (already in local `.env`)                                                  |
| `INDEXNOW_KEY`              | Content of `public/indexnow-key.txt`                                                          |

### 2. Cloudflare Pages project

Dashboard → **Workers & Pages → Create application → Pages → Connect to Git** → select repo `nguyennguyenit/nguyennlt.com`.

- Project name: `nguyennlt`
- Production branch: `main`
- Build command: `pnpm install --frozen-lockfile && pnpm build`
- Build output directory: `dist`
- Node version (env var `NODE_VERSION`): `22.12.0`

Env vars (Settings → Environment variables → Production):

```
PUBLIC_SITE_URL=https://nguyennlt.com
PUBLIC_NEWSLETTER_WORKER_URL=https://api.nguyennlt.com/newsletter
PUBLIC_TURNSTILE_SITE_KEY=<site key>
```

Do NOT add `KIT_*` or `TURNSTILE_SECRET_KEY` here — those are worker-only.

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

If `api.nguyennlt.com` doesn't resolve: DNS step below.

### 4. Custom domain + DNS

**Pages → Custom domains** → add `nguyennlt.com` + `www.nguyennlt.com`. CF auto-creates CNAME.

**Worker route** — Workers & Pages → `nguyennlt-newsletter` → Triggers → Add route:

- Route: `api.nguyennlt.com/newsletter/*`
- Zone: `nguyennlt.com`

**DNS** — Cloudflare DNS tab:

- `CNAME @ nguyennlt.pages.dev` (proxied)
- `CNAME www nguyennlt.pages.dev` (proxied)
- `CNAME api nguyennlt.com` (proxied) ← for worker route

### 5. Turnstile allowlist update

Turnstile widget settings → Hostnames → add `nguyennlt.com` if not present.
Remove `localhost` when confident (optional; keep for dev).

### 6. Search Console + Bing WMT

**Google Search Console** → Add property → Domain property `nguyennlt.com` → TXT record verification → add TXT at Cloudflare DNS.

**Bing WMT** (https://www.bing.com/webmasters) → Add site → DNS TXT verification.

Both: submit `https://nguyennlt.com/sitemap-index.xml`.

### 7. Web Analytics

CF Pages project → **Metrics → Web Analytics → Enable**. Zero-code beacon auto-injects.

## DNS cutover timeline (WordPress → Cloudflare Pages)

> Current domain is likely on WordPress host. This is the ONLY irreversible step. Do in off-peak window.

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
