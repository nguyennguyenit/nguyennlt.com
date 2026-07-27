# Phase 10 — Deploy & Launch

## Context Links

- Research `astro-tailwind-setup.md` §7 (Cloudflare deploy)
- Research `integrations-setup.md` §§3–5, 8–9 (CF WA, GSC, Bing, WAF, checklist)
- Brainstorm §8 Phase 1 roadmap

## Overview

- **Priority:** P1
- **Status:** 🟡 code ready (awaiting manual deploy and DNS cutover)
- **Effort:** 7h
- **Brief:** Create Cloudflare Pages project (static build), GitHub Actions CI (test + build + deploy), `_redirects`, env vars, DNS cutover from WP to CF Pages (with TTL prep), submit sitemap to GSC + Bing, deploy newsletter Worker (from Phase 9), post-deploy IndexNow ping via `curl`, prod smoke tests, Lighthouse audit.

## Key Insights

- Astro stays `output: 'static'` — no `@astrojs/cloudflare` adapter needed (static builds don't require one). Architecture locked in Phase 9: newsletter is a Worker; no Astro API routes.
- DNS cutover is the only irreversible step — lower WP DNS TTL to 300s 48h BEFORE cutover to shrink the switch window.
- "Dual-live" means: WP server remains RUNNING (unrouted) as rollback target while CF Pages serves traffic. NOT dual-routed.
- Post-deploy IndexNow ping: single `curl` to `https://api.indexnow.org/indexnow` (no Worker, per Phase 6 revision).
- Newsletter Worker secrets injected via `wrangler secret put` BEFORE the Pages deploy flips DNS — otherwise signups 500 during the window.
- PR previews auto-deploy to `<sha>.nguyennlt-com.pages.dev` (CF Pages default for non-prod branches) — no extra config.

## Requirements

**Functional**

- PR branch push → CF Pages preview URL auto-deployed (non-prod).
- `main` branch push → GH Actions → build + tests → `wrangler pages deploy dist` → prod smoke e2e → mark success.
- `workers/newsletter/` deployed via separate wrangler job BEFORE DNS cutover.
- `_redirects` file covers obvious WP paths (`/wp-admin`, `/wp-login.php`, `/wp-json/*` → 410; `/?p=*` → `/`; `/feed` → `/rss.xml` 301).
- Custom domain `nguyennlt.com` + `api.nguyennlt.com` attached (Pages + Worker respectively) with SSL.
- Post-deploy IndexNow `curl` pings `api.indexnow.org`.

**Non-functional**

- Lighthouse (mobile): Performance ≥90, Accessibility ≥95, SEO ≥95, Best-Practices ≥90 on `/`, `/ai`, one post, and `/contact`.
- CI green on `main` + PR branches.
- Launch content gate fails while any non-draft `sample-*` entry or `Không dùng khi deploy` marker remains. Replace with reviewed editorial content or explicitly retire it before preview approval, DNS, or production deploy.

## Architecture

```
.github/workflows/
├── ci.yml                         (lint + typecheck + unit + build + e2e on PR)
├── deploy-pages.yml               (deploy dist on main, then prod smoke, then IndexNow ping)
└── deploy-newsletter-worker.yml   (on workers/newsletter/** changes)
workers/newsletter/                (from Phase 9 — already built)
public/_redirects
public/indexnow-key.txt            (from Phase 6)
astro.config.mjs                    (output:'static' — NO adapter)
src/pages/404.astro                 (top-level 404.html disables Pages SPA fallback)
scripts/new-post.ts                (pnpm new:post <slug> scaffolds a draft)
scripts/check-launch-content.ts    (fails on live sample/fixture content)
docs/deployment-guide.md
tests/e2e/production-smoke.spec.ts  (runs against PLAYWRIGHT_BASE_URL)
lighthouserc.json
```

## Related Code Files

**Create:** workflows, `_redirects`, `lighthouserc.json`, `docs/deployment-guide.md`, `scripts/new-post.ts`, `scripts/check-launch-content.ts`, `tests/e2e/production-smoke.spec.ts`.
**Modify:** `package.json`, CI/deploy workflows, and tests. No change in `astro.config.mjs` (stays static per Phase 9 lock-in — no adapter switch here).
**Delete:** none. (No `src/pages/api/newsletter/subscribe.ts` ever existed — Phase 9 was Worker-first.)

## Implementation Steps (TDD)

1. **Astro config finalize** (no changes — already `output:'static'` from Phase 9):
   ```js
   export default defineConfig({
     site:'https://nguyennlt.com',
     output:'static',
     // NO adapter — static builds don't need one
     integrations:[ sitemap({...}), mdx(), llmsTxt(), pagefind() ], // order matters: llms before pagefind
     vite:{ plugins:[ tailwindcss() ] },
   });
   ```
2. **Newsletter Worker — already exists from Phase 9** (`workers/newsletter/`). Actions here:
   - `wrangler secret put MAILERLITE_API_KEY` (prompt paste)
   - `wrangler secret put MAILERLITE_GROUP_ID`
   - `wrangler secret put TURNSTILE_SECRET_KEY`
   - `wrangler deploy` → verify route `api.nguyennlt.com/newsletter/*` registered.
3. **`public/_redirects`** (N4 — `/wp-json/*` → 410; V7 — no `/blog` destination, send WP legacy `?p=*` to homepage):
   ```
   /wp-admin*             /                   410
   /wp-login.php          /                   410
   /wp-json/*             /                   410
   /feed                  /rss.xml            301
   /?p=*                  /                   301
   ```
   NOTE (V7): greenfield — no WP posts were ever indexed, so no `/blog/*` legacy redirects needed. If Search Console later surfaces legacy `/blog/*` references from external links, add entries then.
4. **Test first — `tests/e2e/production-smoke.spec.ts`** (gated by exact `PLAYWRIGHT_BASE_URL=https://nguyennlt.com`). Live pages and generated endpoints assert 200; `/about`, `/about/`, `/projects`, and `/projects/` assert no-follow 301 to the same-origin homepage and followed 200; `/blog` asserts 404. The newsletter Worker CORS/reachability checks remain required.
5. **Launch-content gate first:** add `scripts/check-launch-content.ts` and `pnpm launch:content-check`. Parse the blog frontmatter rather than filename-only grep; fail when a non-draft entry has a `sample-*` ID/filename or body marker `Không dùng khi deploy`. Add focused unit coverage for draft allowance, reviewed real entry, sample non-draft rejection, and marker rejection. Run this command before every preview approval and in both CI/deploy workflows before `pnpm build`.
6. **GH Actions `ci.yml`**
   ```yaml
   on: [pull_request, push]
   jobs:
     check:
       runs-on: ubuntu-latest
       steps:
         - uses: actions/checkout@v4
         - uses: actions/setup-node@v4
           with: { node-version:'22.12.0', cache:'pnpm' }
         - uses: pnpm/action-setup@v4
         - run: pnpm install --frozen-lockfile
         - run: pnpm launch:content-check
         - run: pnpm check
         - run: pnpm lint
         - run: pnpm test
         - run: pnpm build
         - uses: actions/cache@v4
           with: { path: ~/.cache/ms-playwright, key: playwright-${{ runner.os }} }
         - run: pnpm exec playwright install chromium
         - run: pnpm test:e2e
   ```
7. **GH Actions `deploy-pages.yml`** — only on `main`:
   - `pnpm launch:content-check` → `pnpm build` → `cloudflare/wrangler-action@v3` `pages deploy dist --project-name=nguyennlt-com`
   - RUN `PLAYWRIGHT_BASE_URL=https://nguyennlt.com pnpm exec playwright test production-smoke` → if fail, log + alert (manual rollback via previous Pages deployment in dashboard)
   - Run the IndexNow job inline on smoke pass.
8. **`deploy-newsletter-worker.yml`** — on changes to `workers/newsletter/**`; `wrangler deploy` (secrets previously set via `wrangler secret put`).
9. **Post-deploy IndexNow job** — in `deploy-pages.yml`, fetch the generated sitemap URLs and `curl -X POST https://api.indexnow.org/indexnow` with key + urlList.
10. **CF Pages project creation (manual one-off)**

- Dashboard → Pages → Connect GitHub → build command `pnpm build`, output `dist/`, Node 22.
- Env vars: all `PUBLIC_*` + worker URL. Secrets (`MAILERLITE_API_KEY` etc) go to workers, NOT Pages.
- Enable Web Analytics under Metrics.

11. **DNS cutover sequence (ordered timeline)**
    - **T-48h**: Lower existing WP DNS A/CNAME TTL to **300s** (shrinks switch window).
    - **T-1h**: Deploy newsletter Worker + set secrets; verify `curl https://api.nguyennlt.com/newsletter/subscribe` returns 400 (reachable, rejects empty body).
    - **T-0**: Pages project → Custom domains → add `nguyennlt.com` + `www.nguyennlt.com`. In Cloudflare DNS: set `CNAME @ nguyennlt-com.pages.dev proxied`. WP server STAYS RUNNING (unrouted — do NOT shut down).
    - **T+15min**: Prod smoke passes. Enable DNSSEC. Enable Web Analytics.
    - **T+24h**: Raise TTL back to default (3600s or 86400s).
    - **T+0 through T+72h**: WP server remains RUNNING (unrouted) as a rollback target. If CF Pages shows >2% 5xx, revert DNS to WP CNAME.
    - **T+72h**: After 72h green (no 5xx spike, GSC reporting normal, no rollback triggered), decommission WP (delete DB + files).
12. **GSC + Bing WMT DNS TXT verification** — add TXT records, verify both, submit `https://nguyennlt.com/sitemap-index.xml`.
13. **Lighthouse CI**
    - `lighthouserc.json` asserts: `performance ≥0.90` (mobile), `accessibility ≥0.95`, `seo ≥0.95`, `best-practices ≥0.90`.
    - GH Action `lhci` runs against prod URL post-deploy.
14. **Final manual QA** — Rich Results test on one reviewed non-fixture blog post plus the homepage Person entity; verify all four retired-route redirect variants; OG image preview via opengraph.xyz; MailerLite double-opt-in email round-trip; Giscus post a test comment.
15. **Publishing ergonomics** (M7 + V3 + V5):
    - Create `scripts/new-post.ts` — `pnpm new:post <slug>` generates `src/content/blog/<category>/YYYY-MM-DD-<slug>.md` with frontmatter template (pubDatetime=now, draft=true). Date prefix matches Phase 3 V6 convention. Prompts interactively for category.
    - Create `docs/deployment-guide.md` with sections below:

    **Deployment guide sections (V3 + V4 + V5 additions):**

    **Section: Publishing workflow (V3)**

    ```
    1. Create branch: git checkout -b post/<slug>
    2. pnpm new:post <slug> → edit the generated MD
    3. git add . && git commit -m "post: <slug>"
    4. git push -u origin post/<slug>
    5. CF Pages auto-creates preview URL (any non-main branch triggers preview build).
       Preview URL: <branch-name>.nguyennlt-com.pages.dev
    6. Review preview on desktop + mobile. Test dark/light toggle. Verify OG image renders.
    7. Open PR → GH Actions run lint+typecheck+tests+build+Lighthouse smoke.
    8. Merge to main → prod deploy fires.
    ```

    GH Actions hint: optional `.github/workflows/pr-preview-comment.yml` uses `cloudflare/pages-action` output to post preview URL as PR comment.

    **Section: A11y pre-launch checklist (V4 Level 2)**
    Playwright covers automated rules for the homepage, `/ai`, `/ai/[slug]`, and `/contact`. Before launch, run MANUAL keyboard-only QA on:
    - `/` (homepage)
    - `/ai` (pillar listing)
    - `/ai/<slug>` (post page)
    - `/contact`
      Checklist per page:
    - [ ] Tab through entire page without mouse — focus ring visible at every stop
    - [ ] Logical tab order (left-to-right, top-to-bottom; no focus traps)
    - [ ] Skip-to-main link appears on first Tab, activates with Enter
    - [ ] Esc closes any open modal (search dialog, mobile nav)
    - [ ] Theme toggle reachable + activatable by keyboard
    - [ ] Post TOC links navigable by keyboard; Enter jumps to heading
    - [ ] Screen reader announces page title + main landmarks (spot-check one page with VoiceOver `Cmd+F5`)

    **Section: Backup (V5 — monthly git bundle)**

    ```bash
    # Monthly (set calendar reminder — no automation)
    cd /path/to/repo
    git bundle create ~/backups/nguyennlt-$(date +%Y%m).bundle --all
    # Upload manually to iCloud / Google Drive / Dropbox
    ```

    Restore: `git clone nguyennlt-YYYYMM.bundle <new-dir>`.

    **Section: Publishing ergonomics (unchanged)**
    Obsidian vault symlink to `src/content/blog/`, GitHub mobile app workflow (commit drafts on the go), CF Pages preview URL bookmark, post-deploy verification checklist.

16. **Kill WP** (T+72h) — delete WP database + files from old host.

## Todo List

- [x] Static output confirmed (Astro default; no adapter)
- [x] `pnpm launch:content-check` green: demo fixtures explicitly retired as drafts; zero live `sample-*` entries and zero live `Không dùng khi deploy` markers
- [x] `_redirects` for common WP paths (incl. `/wp-json/*` → 410)
- [x] `ci.yml`, `deploy-pages.yml`, and `deploy-newsletter-worker.yml`; production smoke and IndexNow run inside `deploy-pages.yml`
- [x] Top-level `404.html` generated and branch-preview verified: unknown, `/blog`, and retired draft routes return 404 instead of the homepage
- [x] CF Pages project created; production alias deployed at commit `faa7ca4` and route probes green
- [ ] Pages custom domains `nguyennlt.com` + `www.nguyennlt.com` attached
- [x] Newsletter Worker secrets set; `api.nguyennlt.com` Custom Domain + exact production CORS verified BEFORE DNS cutover
- [x] T-48h: WP DNS TTL lowered to 300s
- [ ] T-0: DNS cutover (WP stays RUNNING, unrouted)
- [ ] T+15min: Prod smoke green + DNSSEC + Web Analytics on
- [ ] T+24h: TTL raised back to default
- [ ] GSC + Bing DNS TXT verified + sitemap submitted
- [ ] Lighthouse CI targets: Perf ≥90, A11y/SEO ≥95, BP ≥90
- [ ] Production smoke e2e green (incl. `curl -X POST api.nguyennlt.com/newsletter/subscribe` CORS check)
- [x] `scripts/new-post.ts` scaffold (date-prefix filename — V6)
- [x] `docs/deployment-guide.md` with sections: PR-preview publishing workflow (V3), a11y pre-launch checklist (V4), monthly git-bundle backup (V5)
- [ ] Manual keyboard-only a11y QA on `/`, `/ai`, `/ai/[slug]`, `/contact` pre-launch
- [ ] Manual Rich Results + Giscus + newsletter round-trip
- [ ] T+72h: WP decommissioned

## Success Criteria

- `https://nguyennlt.com` serves Astro build over HTTPS with valid cert.
- All live Phase 1 routes and `/rss.xml`, `/sitemap-index.xml`, `/llms.txt`, `/llms-full.txt`, `/og/<slug>.png` return 200. Retired `/about`, `/about/`, `/projects`, and `/projects/` variants return exact 301 redirects to `/`, and followed requests return the homepage with 200.
- `pnpm launch:content-check` passes locally and in CI/deploy before build; homepage featured preview resolves to reviewed non-fixture editorial content or is absent after explicit retirement.
- Lighthouse: Perf ≥90 mobile, A11y ≥95, SEO ≥95, BP ≥90 on 5 target pages.
- GSC + Bing reports "Sitemap read successfully."
- Newsletter double-opt-in works end-to-end on production — prod smoke `curl` returns 200/400 (not CORS error).
- CI pipeline gating PRs; `main` push runs prod smoke before marking success.

## Risk Assessment

| Risk                                                       | L   | I   | Mitigation                                                                           |
| ---------------------------------------------------------- | --- | --- | ------------------------------------------------------------------------------------ |
| DNS cutover downtime                                       | M   | H   | Schedule off-peak; keep WP CNAME note for instant revert                             |
| Lighthouse drops from hydration                            | L   | M   | `output:'static'` + no `client:*` on critical path                                   |
| Worker deploy fails after Pages deploy → broken newsletter | M   | M   | Deploy workers FIRST; only then cut DNS                                              |
| IndexNow pings 4xx silently                                | L   | L   | Post-deploy action logs non-2xx + alerts                                             |
| CF Pages build timeout on Satori fonts                     | L   | M   | Pre-commit `public/fonts/` files; no network during build                            |
| WP still live after migration (SEO confusion)              | M   | M   | WP unrouted at T+0, kept RUNNING as rollback target, decommissioned at T+72h         |
| DNS propagation stalls legit signups                       | M   | M   | T-48h TTL lowered to 300s; raise back T+24h                                          |
| Worker deploys AFTER DNS cutover → newsletter 500s         | L   | H   | Deploy order locked in timeline — Worker at T-1h BEFORE DNS at T-0                   |
| Demo fixtures ship as editorial content                    | M   | H   | Typed predeploy content gate blocks preview approval/build until replaced or retired |

## Security Considerations

- Secrets (`MAILERLITE_API_KEY`, `TURNSTILE_SECRET_KEY`, `INDEXNOW_WORKER_SECRET`) only in worker env (`wrangler secret put`), never in Pages env, never in repo.
- CF WAF: rate limit `/api/newsletter/*` → 5 req/min/IP; block `/wp-*` with managed rule.
- DNSSEC enabled.
- `Content-Security-Policy` header via `_headers` file (optional stretch): `default-src 'self'; script-src 'self' 'unsafe-inline' https://giscus.app https://challenges.cloudflare.com; frame-src https://giscus.app`.
- Dependabot + secret scanning enabled on GH repo.

## Next Steps

- Phase 2 of overall roadmap (not this plan): content build-up, GSC-driven iteration, guest posts.
- Post-launch monitoring week: check GSC indexing, CF Analytics, error logs daily for 7 days.

## Unresolved questions

- Self-host Plausible later? → Defer; CF WA sufficient for Phase 1.
- CSP finalization via `_headers` → optional stretch; defer if tight on time.

## Revision 1 (2026-04-22)

- **B1/M6**: Removed hybrid architecture switch + `@astrojs/cloudflare` adapter entirely. Astro stays `output:'static'` per Phase 9 lock-in. Newsletter Worker already built in Phase 9; Phase 10 only deploys + wires secrets.
- **M1**: Deleted IndexNow Worker deploy workflow. Replaced with single `curl` step in `post-deploy-indexnow.yml`.
- **M3**: Added T-48h TTL lowering to 300s + T+24h raise step.
- **M4**: Clarified "dual-live" → WP stays RUNNING but UNROUTED as rollback target; not dual-routed.
- **M7**: Added `scripts/new-post.ts` scaffold + `docs/deployment-guide.md` publishing workflow.
- **M8**: `deploy-pages.yml` runs prod smoke e2e post-deploy before marking success.
- **H8**: Lighthouse targets relaxed to realistic mobile values (Perf ≥90, A11y/SEO ≥95, BP ≥90).
- **N4**: `_redirects` now includes `/wp-json/*` → 410.
- **B2**: Prod smoke includes `curl -X POST` against worker URL with `Origin` header to catch CORS regressions.

## Revision 2 (2026-04-22 validation session 1)

- **V3**: `docs/deployment-guide.md` gains "Publishing workflow" section documenting PR branch → CF Pages preview → merge-to-main. Optional PR-preview-comment GH Action hinted.
- **V4**: `docs/deployment-guide.md` gains "A11y pre-launch checklist" section (manual keyboard-only QA on 4 pages). Phase 10 todo list adds manual a11y QA step.
- **V5**: `docs/deployment-guide.md` gains "Backup" section with monthly `git bundle` command. No automation (deliberate).
- **V6**: `scripts/new-post.ts` generates filenames with `YYYY-MM-DD-<slug>.md` prefix (matches Phase 3 generateId convention).
- **V7 (historical; route list superseded by V8)**: `_redirects` — `/?p=*` now redirects to `/` (no `/blog` destination exists). At that revision, production smoke replaced `/blog` with `/ai`, `/seo`, `/digital-marketing`, `/projects`, `/contact`, `/terms`, `/disclosure`, and `/newsletter`, and asserted `/blog` → 404. V8 below retires `/projects` as a live page. Effort 6h → 7h for deployment-guide authoring.
- **V8**: Homepage becomes the canonical Person/portfolio surface. `/about` and `/projects` slash/non-slash variants require exact permanent redirects to `/`; production smoke, Lighthouse, Rich Results, and keyboard QA targets are reconciled accordingly. Deployment evidence remains pending.
