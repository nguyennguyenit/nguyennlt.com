# Phase 05 — SEO Foundation (Schema / Meta / Sitemap / RSS)

## Context Links
- Research `seo-ai-search-setup.md` §§1–4
- Brainstorm §5.1

## Overview
- **Priority:** P1
- **Status:** ✅ done (2026-04-22)
- **Effort:** 8h
- **Brief:** `SEO.astro` (meta+OG+Twitter+canonical), `Schema.astro` composer + per-type components (Person, BlogPosting, BreadcrumbList, FAQPage, WebSite, Organization). Configure `@astrojs/sitemap` with draft filter + priority, `@astrojs/rss` full-content with image enclosure, `robots.txt`. Blocks: Phase 6 (OG image endpoint uses SEO canonical), Phase 7 (pages import SEO).

## Key Insights
- Hand-rolled schema components beat `astro-seo-schema` package (smaller bundle, easier debug).
- `Astro.site` is set in Phase 1 (`https://nguyennlt.com`) → all `new URL(path, Astro.site)` calls resolve correctly.
- Sitemap `filter` must exclude `/drafts/`, `_preview`, 404, and any `draft: true` posts (cross-ref Phase 3).
- RSS content must rewrite relative image paths to absolute (readers render broken otherwise).

## Requirements
**Functional**
- Every page emits `<title>`, meta description, canonical, OG, Twitter Card.
- Blog posts emit BlogPosting + BreadcrumbList JSON-LD.
- Home emits WebSite + Organization JSON-LD.
- About emits Person JSON-LD.
- `/sitemap-index.xml`, `/rss.xml`, `/robots.txt` all reachable.
- `robots.txt` references sitemap + llms.txt (llms.txt generated Phase 6).

**Non-functional**
- All JSON-LD passes Google Rich Results Test (validated manually in Phase 10).
- Zero runtime JS from SEO components.

## Architecture
```
src/components/seo/
├── seo.astro               (all meta + OG + Twitter + canonical)
├── schema.astro            (generic <script type="application/ld+json">)
├── schema-blog-posting.astro
├── schema-breadcrumb.astro
├── schema-person.astro
├── schema-website.astro
├── schema-organization.astro
└── schema-faq.astro
src/lib/seo/
├── meta.ts                 (buildMetaTags(input) → structured object)
└── canonical.ts
src/pages/
├── rss.xml.ts
└── robots.txt.ts           (dynamic, inlines site URL)
astro.config.mjs            (+ sitemap integration)
tests/unit/schema-blog-posting.test.ts
tests/unit/sitemap-filter.test.ts
tests/unit/rss-feed.test.ts
tests/e2e/seo-endpoints.spec.ts
```

## Related Code Files
**Create:** all above.
**Modify:** `astro.config.mjs` (sitemap), `src/layouts/base-layout.astro` (slot `<SEO/>`), `src/layouts/blog-layout.astro` (add schemas).
**Delete:** none.

## Implementation Steps (TDD)

1. **Test first — `tests/unit/schema-blog-posting.test.ts`** (RED): import a pure function `buildBlogPostingSchema(data)` returning the JSON-LD object; assert required fields `@context`, `@type: BlogPosting`, `headline`, `datePublished`, nested `author`.
2. **Implement `src/lib/seo/blog-posting.ts`** (pure fn). `schema-blog-posting.astro` wraps it in `<script type="application/ld+json" set:html={JSON.stringify(build(...))}/>`. GREEN.
3. **Repeat red→green for**: `buildBreadcrumbSchema`, `buildPersonSchema`, `buildWebsiteSchema`, `buildOrgSchema`, `buildFaqSchema`. Each under `src/lib/seo/`; unit tests for each.
4. **Test first — meta tags**: `buildMetaTags({title, description, url, image, isArticle})` returns array of `{name?/property?, content}` objects; asserts `og:type=article` when `isArticle`, `twitter:card=summary_large_image`, absolute `og:image`.
5. **Implement `src/lib/seo/meta.ts`** + `seo.astro` component that maps over result.
6. **Wire into `base-layout.astro`**:
   ```astro
   ---
   import SEO from '@/components/seo/seo.astro';
   import type { SeoInput } from '@/lib/seo/meta';
   interface Props { seo: SeoInput; }
   const { seo } = Astro.props;
   ---
   <html lang="vi">
     <head>
       <SEO {...seo}/>
       <slot name="schema"/>
       <slot name="head"/>
       ...
   ```
7. **Wire `blog-layout.astro`** (V7 breadcrumb URLs — no `/blog/` prefix):
   ```astro
   <BaseLayout seo={{...}}>
     <Fragment slot="schema">
       <SchemaBlogPosting ... />
       <SchemaBreadcrumb items={[
         { name:'Trang chủ', url:'/' },
         { name: entry.data.category, url: categoryUrl(entry.data.category) },  // e.g., /ai
         { name: entry.data.title, url: postUrl(entry.data.category, slug) },   // e.g., /ai/my-post
       ]}/>
     </Fragment>
     ...
   </BaseLayout>
   ```
8. **Sitemap config** — `pnpm astro add sitemap`. In `astro.config.mjs` (V7 URL patterns — no `/blog/` prefix):
   ```js
   sitemap({
     filter: (page) => !page.includes('/drafts/') && !page.includes('_preview'),
     serialize: (item) => {
       // Pillar landing pages: /ai, /seo, /digital-marketing (root-level category slug)
       if (/\/(ai|seo|digital-marketing)\/?$/.test(item.url)) { item.priority=0.9; item.changefreq='weekly'; }
       // Post pages: /ai/<slug>, /seo/<slug>, /digital-marketing/<slug>
       else if (/\/(ai|seo|digital-marketing)\/[^/]+\/?$/.test(item.url)) { item.priority=0.8; item.changefreq='monthly'; }
       else if (item.url.includes('/tags/')) { item.priority=0.7; item.changefreq='monthly'; }
       else { item.priority=0.6; item.changefreq='yearly'; }
       return item;
     },
     entryLimit: 45000,
   })
   ```
9. **Test first — `tests/unit/sitemap-filter.test.ts`**: unit-test the `filter` + `serialize` functions (export them from a module `src/lib/seo/sitemap-config.ts` consumed by `astro.config.mjs`).
10. **Test first — `tests/unit/rss-feed.test.ts`**: build a fake collection, call the RSS builder fn, assert items count + absolute image URLs.
11. **Implement `src/pages/rss.xml.ts`** using `@astrojs/rss` (V7 — post `link` = `postUrl(category, slug)` without `/blog/`):
    - Filter drafts.
    - `link: postUrl(data.category, slug)` — e.g., `/ai/my-post` → absolute via `Astro.site`.
    - `content: fixRelativePaths(renderMarkdown(post.body), site)`.
    - `enclosure: { url: data.ogImage ?? \`\${site}og/\${slug}.png\`, type: 'image/png', length: 0 }` — every post has a cover (fallback to dynamic OG endpoint from Phase 6).
    - Sort desc by `pubDatetime`, take 50.
12. **Implement `src/pages/robots.txt.ts`** (L1 — explicit AI bot allow-list; we want AI citation):
    ```ts
    export const GET = ({ site }) => new Response(
    `User-agent: *
Allow: /

# AI crawlers — explicit allow (we want citation)
User-agent: GPTBot
Allow: /
User-agent: ClaudeBot
Allow: /
User-agent: PerplexityBot
Allow: /
User-agent: Google-Extended
Allow: /

Sitemap: ${site}sitemap-index.xml
# llms.txt: ${site}llms.txt
`,
    { headers:{'Content-Type':'text/plain'} });
    ```
13. **Test first — `tests/e2e/seo-endpoints.spec.ts`**: after `astro build && astro preview`, `fetch` these URLs, assert 200 + content-type + presence of expected string (`<urlset>` in sitemap, `<rss` in rss, `Sitemap:` in robots, `BlogPosting` in blog post HTML).
14. **Verify** full pipeline green.

## Todo List
- [x] Unit tests (RED) for all 6 schema builders
- [x] Implement pure builders + `.astro` wrappers
- [x] SEO component + meta builder (unit tested)
- [x] Wire into BaseLayout (`head`/`schema` slots) + BlogLayout
- [x] Sitemap integration + filter/serialize + unit test
- [x] RSS endpoint + relative→absolute rewrite + unit test
- [x] robots.txt endpoint
- [x] e2e SEO endpoint spec
- [x] Build + manually validate one post JSON-LD via `curl | jq`

## Success Criteria
- `curl -s https://preview/sitemap-index.xml` lists every non-draft page.
- `curl -s https://preview/rss.xml` valid RSS 2.0 with absolute image src in `<content>`.
- `curl -s https://preview/ai/sample-ai-trends-2026` contains `"@type":"BlogPosting"` and `"@type":"BreadcrumbList"` (V7: no `/blog/` prefix).
- All unit/e2e tests green.

## Risk Assessment
| Risk | L | I | Mitigation |
|---|---|---|---|
| Schema mis-type fails Rich Results | M | H | Unit tests + manual Rich Results test Phase 10 |
| RSS relative image paths broken | H | M | Regex rewriter + unit test |
| Sitemap includes drafts | M | H | Filter tested in isolation |
| Canonical mismatch on paginated listings | M | M | Phase 7 handles pagination canonicals; keep `SEO` prop explicit |

## Security Considerations
- No PII in schemas (author email omitted — only `sameAs` social URLs).
- `set:html` for JSON-LD is safe since input is `JSON.stringify` of controlled object (no user input).

## Next Steps
- Unblocks Phase 6 (OG image URL goes into `SEO` + BlogPosting `image`), Phase 7 (pages emit correct SEO), Phase 8 (About Person schema), Phase 10 (GSC submit sitemap).

## Revision 1 (2026-04-22)
- **L1**: `robots.txt` now has explicit allow rules for `GPTBot`, `ClaudeBot`, `PerplexityBot`, `Google-Extended` — we want AI citation, documented as policy.
- **L4**: RSS `enclosure` falls back to dynamic OG endpoint when `data.ogImage` is absent, so every RSS item has a cover.

## Revision 2 (2026-04-22 validation session 1)
- **V7**: Sitemap serialize patterns rewritten for new URL shape: `/ai/?`, `/ai/<slug>` priorities instead of `/blog/ai/...`. Tag pages added at 0.7 priority. RSS `link` uses `postUrl()` (Phase 3 helper). Breadcrumb items use `categoryUrl()` + `postUrl()`. E2E asserts `/ai/<slug>` contains JSON-LD, not `/blog/ai/<slug>`.
