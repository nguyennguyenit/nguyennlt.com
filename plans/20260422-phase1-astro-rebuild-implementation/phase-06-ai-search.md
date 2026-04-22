# Phase 06 — AI Search (llms.txt + OG Image Gen + IndexNow via GH Action)

## Context Links
- Research `seo-ai-search-setup.md` §§5, 6, 8, 9
- Brainstorm §5.2

## Overview
- **Priority:** P1
- **Status:** ✅ done (2026-04-22)
- **Effort:** 5h (reduced — IndexNow Worker + link-suggest descoped)
- **Brief:** Build-time `llms.txt` + `llms-full.txt` via `astro:build:generated` hook. Dynamic OG image route `src/pages/og/[slug].png.ts` using `satori` + `@resvg/resvg-js` + Be Vietnam Pro TTF (asset import, build-time only). IndexNow ping via GitHub Action `curl` post-deploy (no standalone Worker). Internal-link-suggest deferred out of Phase 1. Blocks: Phase 7 (OG URL resolves at build).

## Key Insights
- Satori needs TTF/OTF, NOT woff2 — place at `src/assets/fonts/BeVietnamPro-Regular.ttf` (build-time asset, imported via `?url` or `fs.readFileSync`). NOT in `public/` — keeps TTF out of production static bundle.
- `llms.txt` (index, ~300 lines) vs `llms-full.txt` (entire archive). Both generated; both referenced in robots.txt.
- **Integration hook ordering**: `llmsTxt()` MUST appear BEFORE `pagefind()` in `astro.config.mjs` `integrations: [...]`. Array order = hook execution order. If reversed, pagefind indexes pre-llms state → `llms.txt` missing from search. Reads collection on `astro:build:generated` (not `astro:build:done`) to emit files into `dist/` before pagefind scans.
- IndexNow key must exist at `https://nguyennlt.com/<key>.txt` before any ping. Store key in `public/indexnow-key.txt` (key file is public by design).
- IndexNow ping is a single `curl` in a GH Action after deploy — no Worker needed (YAGNI).
- Internal-link-suggest descoped from Phase 1 — revisit at 20+ posts.

## Requirements
**Functional**
- `dist/llms.txt` + `dist/llms-full.txt` generated before pagefind indexing (via `astro:build:generated`).
- `GET /og/<slug>.png` returns 1200×630 PNG with Vietnamese diacritics rendered correctly (incl. e.g. `phát triển công nghệ AI`).
- Post-deploy GH Action pings `https://api.indexnow.org/indexnow` with sitemap URL list.

**Non-functional**
- OG generation ≤ 300ms per page (cold).
- `llms-full.txt` capped at reasonable size — for now full content OK (<100 posts).

## Architecture
```
src/lib/ai-search/
├── generate-llms-txt.ts            (build hook logic)
├── llms-integration.ts             (Astro integration wrapper)
├── og-image-template.tsx           (satori JSX)
└── og-image-renderer.ts            (satori+resvg wrap)
src/pages/og/[slug].png.ts
src/assets/fonts/BeVietnamPro-Regular.ttf  (build-time only, imported by renderer)
public/indexnow-key.txt             (32-char public key, required by IndexNow spec)
astro.config.mjs                    (integrations: [..., llmsTxt(), pagefind()] — order matters)
tests/unit/generate-llms-txt.test.ts
tests/unit/og-image-renderer.test.ts
tests/e2e/llms-endpoints.spec.ts
tests/e2e/og-image-vietnamese.spec.ts  (pixel snapshot with diacritics)
tests/e2e/build-artifacts.spec.ts     (asserts llms.txt + pagefind co-exist in dist/)
```

## Related Code Files
**Create:** files above.
**Modify:** `astro.config.mjs` (register integration), `public/robots.txt.ts` (already references llms.txt from Phase 5), `.gitignore` (add `internal-link-suggestions.md`, `worker dist`).
**Delete:** none.

## Implementation Steps (TDD)

1. **Test first — `tests/unit/generate-llms-txt.test.ts`** (RED). Feed a fake list of posts → assert output contains (V7 URLs — no `/blog/` prefix):
   - `# Nguyễn NLT` header
   - line `- [title](/<category-slug>/<post-slug>) — description` for each (e.g., `/ai/my-post`). Use `postUrl()` helper from Phase 3.
   - `## Categories` section listing `/ai`, `/seo`, `/digital-marketing` (via `categoryUrl()`)
   - ISO date in footer
2. **Implement `src/lib/ai-search/generate-llms-txt.ts`**:
   ```ts
   export async function generateLlmsTxt(posts, opts: {outDir:string, siteUrl:string}) {…}
   ```
   Write `llms.txt` + `llms-full.txt` to `opts.outDir`. GREEN.
3. **Register Astro integration** in `astro.config.mjs` — use `astro:build:generated` (fires AFTER pages written to `dist/` but BEFORE `astro:build:done`). Critical for pagefind to index the generated llms.txt.
   ```js
   // Integration ORDER = execution order. llms BEFORE pagefind.
   integrations: [
     // ...existing (sitemap, mdx, etc)
     llmsTxtIntegration(),   // writes dist/llms.txt, dist/llms-full.txt
     pagefindIntegration(),  // scans dist/ AFTER llms files exist
   ]
   ```
   ```js
   // src/lib/ai-search/llms-integration.ts
   export function llmsTxtIntegration() {
     return {
       name: 'llms-txt',
       hooks: {
         'astro:build:generated': async ({ dir }) => {
           const { getCollection } = await import('astro:content');
           const posts = (await getCollection('blog')).filter(p => !p.data.draft);
           await generateLlmsTxt(posts, { outDir: fileURLToPath(dir), siteUrl: 'https://nguyennlt.com' });
         }
       }
     };
   }
   ```
4. **Download Be Vietnam Pro TTF** from Google Fonts → `src/assets/fonts/BeVietnamPro-Regular.ttf` (NOT `public/` — this is a build-time asset for Satori, must not ship to static bundle). Confirm file >0 bytes. `og-image-renderer.ts` reads via `fs.readFileSync(new URL('../../assets/fonts/BeVietnamPro-Regular.ttf', import.meta.url))`. Follow-up: consider font-subsetting via `fonttools pyftsubset` to cut ~70% size (deferred, not Phase 1 critical).
5. **Test first — `tests/unit/og-image-renderer.test.ts`**: render with title "Xin chào Việt Nam" → assert returned buffer starts with PNG magic bytes `89 50 4E 47`.
6. **Implement `src/lib/ai-search/og-image-template.tsx`** — Satori JSX node as in research §5. Keep ≤ 120 lines.
7. **Implement `og-image-renderer.ts`** — read font once (module-level), export `renderOgPng({title, author, date}): Promise<Buffer>`. GREEN.
8. **Implement `src/pages/og/[slug].png.ts`**:
   - `getStaticPaths` iterates `getCollection('blog')` non-drafts.
   - Returns `new Response(buffer, { headers:{ 'Content-Type':'image/png', 'Cache-Control':'public, max-age=31536000, immutable' } })`.
9. **Wire OG image URL into Phase 5 BlogLayout**: `ogImage = data.ogImage ?? \`/og/${slug}.png\``. Pass to SEO.
10. **Test first — e2e `og-image-vietnamese.spec.ts`** (pixel snapshot): build fixture post with title `phát triển công nghệ AI`. Assert:
    - `GET /og/<slug>.png` → 200, `content-type: image/png`, `content-length > 10KB`
    - `await expect(response).toHaveScreenshot('og-vi-diacritics.png', { maxDiffPixelRatio: 0.02 })` — catches tofu regressions on VN diacritics
11. **Test first — e2e `llms-endpoints.spec.ts`**: `/llms.txt` and `/llms-full.txt` both 200 + contain sample title.
12. **Test first — e2e `build-artifacts.spec.ts`** (post-build assertion): after `pnpm build`, `fs.existsSync(dist/llms.txt) && existsSync(dist/llms-full.txt) && existsSync(dist/pagefind/pagefind.js)`. Guards against integration-order regression.
13. **IndexNow key setup**
    - Generate: `openssl rand -hex 16 > public/indexnow-key.txt` (commit the 32-char key file).
    - Note the key for the post-deploy GH Action (`.github/workflows/post-deploy-indexnow.yml` created in Phase 10).
14. **Post-deploy ping (Phase 10)** — single `curl` step; no Worker:
    ```bash
    curl -X POST 'https://api.indexnow.org/indexnow' \
      -H 'Content-Type: application/json' \
      -d '{"host":"nguyennlt.com","key":"<KEY>","keyLocation":"https://nguyennlt.com/indexnow-key.txt","urlList":[...]}'
    ```
15. **Verify** all tests green; `dist/` contains `llms.txt`, `llms-full.txt`, `pagefind/pagefind.js`, `og/*.png`.

## Todo List
- [x] Red/green llms.txt generator unit test
- [x] Register `llmsTxtIntegration()` BEFORE `pagefindIntegration()` in astro.config.mjs `integrations: [...]`
- [x] Integration uses `astro:build:generated` hook (not `astro:build:done`)
- [x] Be Vietnam Pro TTF placed in `src/assets/fonts/` (NOT public/)
- [x] Red/green OG renderer unit test
- [x] OG endpoint `src/pages/og/[slug].png.ts`
- [x] Wire OG URL into BlogLayout SEO
- [x] e2e: llms.txt, OG pixel-snapshot VN diacritics, build-artifacts (llms + pagefind coexist)
- [x] IndexNow key file at `public/indexnow-key.txt`
- [x] robots.txt references llms.txt (verify from Phase 5)

## Success Criteria
- Build produces `dist/llms.txt`, `dist/llms-full.txt`, `dist/pagefind/pagefind.js`, `dist/og/*.png` — all four present.
- All e2e endpoint tests green (incl. OG pixel-snapshot with VN diacritics).
- Post-deploy IndexNow `curl` returns 200/202 (verified Phase 10).
- Manual QA: open `/og/<slug>.png` → Vietnamese diacritics render (no tofu boxes).

## Risk Assessment
| Risk | L | I | Mitigation |
|---|---|---|---|
| Satori crashes on emoji / special char | M | M | Fallback font + try/catch returning default OG |
| Build memory spike with many posts | L | M | Lazy-render OG only on-demand (keep endpoint) + static path list |
| IndexNow key leaked in repo | L | M | Key IS public by design (must be fetchable); no secrecy required |
| llms-full.txt > 10MB at scale | L | L | Phase 2 concern; Phase 1 post count ≤ 10 |
| Claude API cost from link-suggest | L | L | Manual monthly run + `--dry-run` default |

## Security Considerations
- OG endpoint is static (pre-rendered) → no SSR attack surface.
- IndexNow key file is public by design (spec requires fetchability).
- Post-deploy ping is server-to-server (GH Actions → api.indexnow.org); no client credentials.

## Next Steps
- Unblocks Phase 7 (blog pages reference OG URLs), Phase 10 (post-deploy GH Action pings IndexNow directly).

## Revision 1 (2026-04-22)
- **B3**: Integration switched from `astro:build:done` to `astro:build:generated`. Integrations array order locked: `llmsTxt()` BEFORE `pagefind()`. Added `build-artifacts.spec.ts` smoke to catch regression.
- **M1**: DELETED IndexNow Cloudflare Worker + wrangler.toml + bearer secret. Replaced with single post-deploy `curl` in GH Action.
- **M1**: DELETED `scripts/suggest-internal-links.mjs` (deferred to post-Phase-1, revisit at 20+ posts).
- **H4**: TTF moved from `public/fonts/` to `src/assets/fonts/` (build-time asset). Added Playwright pixel-snapshot test with `phát triển công nghệ AI` to catch diacritic regressions.

## Revision 2 (2026-04-22 validation session 1)
- **V7**: `llms.txt` / `llms-full.txt` post URLs use `postUrl(category, slug)` → `/ai/<slug>`, not `/blog/ai/<slug>`. OG endpoint stays at `/og/<slug>.png` (NOT nested under category — keep simple).
