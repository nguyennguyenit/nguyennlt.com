# Phase 07 — Pages & Pagefind Search (V7 URL restructure)

<!-- Updated: Validation Session 1 - complete route rewrite, no /blog/ prefix -->

## Context Links
- Research `seo-ai-search-setup.md` §7 (Pagefind)
- Brainstorm §4.2 (IA), §7 (content strategy)
- Validation decision V7 (plan.md → Validation Log)

## Overview
- **Priority:** P1
- **Status:** ✅ done (2026-04-22)
- **Effort:** 8h
- **Brief:** Ship all public pages on the NEW URL architecture (no `/blog/` prefix):
  - `/` — homepage (hero + latest 5 posts + email capture slot)
  - `/[category]/` — pillar listing pages (dynamic route; pre-renders `/ai`, `/seo`, `/digital-marketing`)
  - `/[category]/[slug]/` — post page
  - `/tags/[tag]/` — tag listing (if kept in Phase 1 — recommend keep, low cost)
  - Pagefind build-time index, zero-JS-first UI. Vietnamese tokenization verified.

## Key Insights
- **Route collision check** (V7): Astro resolves static routes before dynamic `[category]`. Static page names used in Phase 8 (`about`, `projects`, `privacy`, `terms`, `contact`, `disclosure`, `newsletter`) + endpoints (`rss.xml`, `sitemap-index.xml`, `robots.txt`, `llms.txt`, `llms-full.txt`, `og`, `tags`, `indexnow-key.txt`) do NOT collide with category slugs `ai | seo | digital-marketing`. Safe.
- `[category]` uses `getStaticPaths` returning `CATEGORY_SLUGS_ARRAY` from Phase 3 — exactly 3 paths.
- Pagefind runs on built `dist/` — register as a post-build integration AFTER llms.txt (Phase 6 integration ordering).
- Vietnamese word boundaries: Pagefind Unicode-aware; still verify by querying `phát triển` in e2e.
- Homepage email capture is a placeholder `<NewsletterSignup>` mount slot — real wiring Phase 9.
- URL policy: `trailingSlash: 'ignore'` (Phase 1 config). Canonical emitted without trailing slash.

## Requirements
**Functional**
- Homepage lists 5 latest non-draft posts with category tag + reading time.
- `/ai`, `/seo`, `/digital-marketing` each show pillar intro + filtered post list (paginated, 10/page). Pagination path: `/ai/2`, `/ai/3` via `astro:paginate`.
- Post page `/[category]/[slug]` renders BlogLayout (from Phase 4/5/6).
- Pagefind search bar in Header with autocomplete; indexes all pages.
- Drafts excluded everywhere.
- Tag routes `/tags/[tag]` — static pre-rendered listing.

**Non-functional**
- Home LCP < 1.5s, Lighthouse ≥ 95.
- Pagefind bundle lazy-loaded (only on search interaction).

## Architecture
```
src/pages/
├── index.astro                    (homepage)
├── [category]/
│   ├── index.astro                (pillar landing — /ai, /seo, /digital-marketing)
│   ├── [...page].astro            (pillar pagination — /ai/2, /seo/3) — optional, via astro:paginate
│   └── [slug].astro               (post page — /ai/my-post)
└── tags/
    └── [tag].astro                (tag listing)
src/components/blog/
├── post-card.astro
├── post-list.astro
├── pagination.astro
└── pillar-hero.astro              (reads pillar intro from src/content/pillars/<slug>.md)
src/components/search/
├── search-trigger.astro           (button in header)
└── search-dialog.astro            (lazy Pagefind)
src/content/pillars/
├── ai.md
├── seo.md
└── digital-marketing.md           (pillar intro MD — title/description/body)
astro.config.mjs                   (+ pagefind integration — order: after llms)
tests/unit/post-filters.test.ts
tests/e2e/homepage.spec.ts
tests/e2e/pillar-pages.spec.ts     (covers listing + pagination + filter)
tests/e2e/post-page.spec.ts
tests/e2e/tag-pages.spec.ts
tests/e2e/pagefind-search.spec.ts
tests/e2e/route-collision.spec.ts  (asserts /about resolves to static, not [category])
```

## Related Code Files
**Create:** files above.
**Modify:** `src/pages/index.astro` (replace Phase 1 placeholder), `src/components/layout/header.astro` (mount `SearchTrigger`). Delete any stub `/blog/*` route left from Phase 4.
**Delete:** any Phase 4 stub `/blog/[...slug].astro` if it exists.

## Implementation Steps (TDD)

1. **Test first — `tests/unit/post-filters.test.ts`**: functions `filterNonDraft`, `sortByDateDesc`, `byCategory`, `byTag`, `paginate(items, page, pageSize)` in `src/lib/posts.ts`. Assert drafts excluded, stable sort, pagination slice math.
2. **Implement `src/lib/posts.ts`** (pure). GREEN.
3. **Test first — e2e `homepage.spec.ts`**: visit `/` → assert `h1` present, 5 post-cards, email form placeholder element.
4. **Implement `src/pages/index.astro`** using BaseLayout + hero + `postList.slice(0,5)` + placeholder signup slot. Links to pillar pages use `categoryUrl()`.
5. **Test first — e2e `pillar-pages.spec.ts`** (V7 URLs):
   - `/ai` → shows AI posts only + pillar intro from `src/content/pillars/ai.md`
   - `/seo` → shows SEO posts only
   - `/digital-marketing` → shows DM posts only
   - Pagination: visit `/ai/2` (if >10 posts) → shows page 2 correctly; canonical on `/ai/2` points to `/ai/2`; `rel=prev` back to `/ai`.
   - Draft posts NOT listed.
6. **Implement `src/pages/[category]/index.astro`**:
   ```astro
   ---
   import { getCollection } from 'astro:content';
   import { CATEGORY_SLUGS_ARRAY, categoryUrl } from '@/lib/category';
   import { getEntry } from 'astro:content';
   export async function getStaticPaths() {
     return CATEGORY_SLUGS_ARRAY.map(slug => ({ params: { category: slug } }));
   }
   const { category } = Astro.params;                          // 'ai' | 'seo' | 'digital-marketing'
   const pillar = await getEntry('pillars', category);          // pillar intro MD
   const allPosts = await getCollection('blog', p => !p.data.draft);
   // map category slug back to Category enum for filtering
   const enumKey = { ai: 'AI', seo: 'SEO', 'digital-marketing': 'DigitalMarketing' }[category];
   const posts = allPosts.filter(p => p.data.category === enumKey)
                         .sort((a,b) => +b.data.pubDatetime - +a.data.pubDatetime);
   ---
   ```
   Renders `PillarHero` + paginated `PostList`.
7. **Implement `src/pages/[category]/[slug].astro`** (V7 — no `[...slug]`, bare `[slug]`):
   ```astro
   ---
   export async function getStaticPaths() {
     const posts = await getCollection('blog', p => !p.data.draft);
     return posts.map(p => {
       // p.id already has date prefix stripped (Phase 3 generateId)
       // p.id shape: 'ai/sample-ai-trends-2026' — split into category + slug
       const [category, ...slugParts] = p.id.split('/');
       return { params: { category, slug: slugParts.join('/') }, props: { post: p } };
     });
   }
   const { post } = Astro.props;
   const { Content, headings } = await post.render();
   ---
   <BlogLayout entry={post} headings={headings}>
     <Content/>
   </BlogLayout>
   ```
8. **Pillar content collection** — add to `src/content.config.ts`:
   ```ts
   const pillars = defineCollection({
     loader: glob({ pattern: '*.md', base: './src/content/pillars' }),
     schema: z.object({ title: z.string(), description: z.string(), heroImage: z.string().optional() }),
   });
   export const collections = { blog, pillars };
   ```
   Write `ai.md`, `seo.md`, `digital-marketing.md` with short intros.
9. **Tag routes `/tags/[tag]`** — `getStaticPaths` over unique tag set. Keep priority 0.7 in sitemap (Phase 5 handles).
10. **Test first — e2e `route-collision.spec.ts`**: visit `/about` → must render the Phase 8 about page (NOT 404 or `[category]` resolver). Confirms Astro static-first resolution. Also assert `/ai` resolves to pillar (NOT 404).
11. **Pagefind integration** — `pnpm add -D pagefind`. Register AFTER `llmsTxtIntegration()` in `astro.config.mjs` `integrations: [...]` — order matters. Pagefind hook uses `astro:build:done` (fires after llms `astro:build:generated`):
    ```js
    // astro.config.mjs — see phase-06 for the llms integration
    // Order: [..., llmsTxt(), pagefind()]  ← llms MUST be first
    export function pagefindIntegration() {
      return {
        name: 'pagefind',
        hooks: {
          'astro:build:done': async ({ dir }) => {
            const { createIndex } = await import('pagefind');
            const { index } = await createIndex({ rootSelector:'main', excludeSelectors:['nav','footer','.toc'] });
            await index.addDirectory({ path: fileURLToPath(dir) });
            await index.writeFiles({ outputPath: path.join(fileURLToPath(dir), 'pagefind') });
          }
        }
      };
    }
    ```
12. **Search UI** — `search-trigger.astro` is a button that on click dynamically imports `search-dialog.astro`'s script which `import('/pagefind/pagefind.js')`. Keep bundle off critical path.
13. **Test first — e2e `pagefind-search.spec.ts`** (VN tokenization matrix — requires fixture containing `phát triển công nghệ AI`):
    - **Case A** — diacritics present: query `phát triển` → ≥1 result pointing to `/ai/<slug>`
    - **Case B** — diacritics stripped: query `phat trien` → SHOULD return same result (if Pagefind tokenizer handles normalization). If fails, document limitation.
    - **Case C** — case-insensitive: query `PHÁT TRIỂN` → ≥1 result
    - **Case D** — partial match: query `công ngh` → ≥1 result
    - **Case E** — category filter: query `phát triển` AND UI filter = AI → result list respects filter
    If B/D fail, add user-facing hint to search dialog: `"Dùng tiếng Việt có dấu để kết quả tốt nhất"` and document in README.
14. **Verify** `pnpm build` generates `dist/pagefind/`. All tests green. `dist/` tree contains `dist/ai/index.html`, `dist/ai/<slug>/index.html`, etc.

## Todo List
- [x] `lib/posts.ts` + unit tests
- [x] Homepage + e2e
- [x] `pillars` content collection + 3 pillar MD files
- [x] `src/pages/[category]/index.astro` + pagination + e2e
- [x] `src/pages/[category]/[slug].astro` post page + e2e
- [x] Tag routes `/tags/[tag]`
- [x] Route-collision e2e (asserts `/about`, `/ai` resolve correctly)
- [x] Pagefind integration + search dialog
- [x] Vietnamese tokenization verified via e2e
- [x] Delete any Phase 4 stub `/blog/*` route

## Success Criteria
- All listing/pillar/post/search routes 200 with expected content under V7 URLs.
- `/blog`, `/blog/*` return 404 (no such routes exist).
- Pagefind returns results for `phát triển` query.
- Drafts never appear anywhere (sitemap, RSS, listing, search).
- Lighthouse Perf ≥90 (mobile), A11y/SEO ≥95, BP ≥90 on homepage + one post + one pillar.
- Route-collision e2e green: `/about` resolves to Phase 8 static page, not `[category]`.

## Risk Assessment
| Risk | L | I | Mitigation |
|---|---|---|---|
| Pagefind index double-runs with llms hook | M | M | Order hooks; llms via `astro:build:generated`, pagefind via `astro:build:done` |
| Slug collisions across categories | L | M | `getStaticPaths` will throw — caught at build |
| `[category]` dynamic route swallows static pages | L | H | Astro resolves static-first; route-collision e2e guards |
| Category slug collides with future static page name | L | M | Document forbidden names in Phase 8; enforce via lint if grows |
| Pagination canonical confusion | M | L | Set `rel=prev/next` + canonical to page-1 for `/ai` root |
| Post `p.id` shape assumption (`<category>/<slug>`) breaks if author nests deeper | M | M | Assert in `getStaticPaths` that `p.id.split('/').length === 2`; throw if violated |

## Security Considerations
- No user input; Pagefind operates on static JSON index — no XSS risk.
- Category enum guards URL space (Phase 3).

## Next Steps
- Unblocks Phase 9 (real NewsletterSignup component replaces homepage placeholder), Phase 10 (deploy).

## Revision 1 (2026-04-22)
- **B3**: Pagefind integration registered AFTER `llmsTxtIntegration()` in `astro.config.mjs`. Hook stays on `astro:build:done` (fires after llms `astro:build:generated`). Comment in config makes ordering invariant explicit.
- **H5**: Pagefind e2e expanded from single query to 5-case VN tokenization matrix (A–E). Documents limitation + UX hint path if cases B/D fail.
- Post-filters test (`post-filters.test.ts`) stays in Vitest — pure TS in `src/lib/posts.ts`, matches Vitest scope rule.

## Revision 2 (2026-04-22 validation session 1)
- **V7**: Complete route restructure. Removed `/blog`, `/blog/[...slug]`, `/blog/ai/index`, etc. Introduced `src/pages/[category]/index.astro` + `src/pages/[category]/[slug].astro` + `/tags/[tag].astro`. Added `pillars` content collection. Added `route-collision.spec.ts` e2e guarding static-vs-dynamic resolution. Post `getStaticPaths` splits `p.id` on `/` assuming `<category>/<slug>` shape (validated by Phase 3 `generateId`).
