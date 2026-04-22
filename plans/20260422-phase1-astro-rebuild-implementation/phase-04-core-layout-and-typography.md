# Phase 04 — Core Layout & Typography

## Context Links
- Research `astro-tailwind-setup.md` §4 (Prose), §5 (dark mode, FOUC)
- Phase 2 design tokens, Phase 3 content types

## Overview
- **Priority:** P1
- **Status:** ✅ done (2026-04-22)
- **Effort:** 8h
- **Brief:** Build `BaseLayout`, `BlogLayout`, `Header`, `Footer`, `Prose`, `TableOfContents`, `ReadingProgress`, `AuthorCard`. Ship dark-default toggle, Tailwind Typography with `dark:prose-invert`, auto TOC from headings, reading-progress bar. Blocks: Phase 7 (pages consume layouts).

## Key Insights
- No-FOUC = inline script in `<head>` before any stylesheet link (Phase 2 block).
- TOC generated from Astro's `getHeadings()` helper on rendered MD — no runtime parsing.
- Reading progress = pure CSS + tiny IntersectionObserver; keep JS ≤ 1KB.
- `max-w-none` on Prose because we control max-width at layout level (680px content column).

## Requirements
**Functional**
- `BaseLayout` slots: `head`, default, `footer`; injects SEO (Phase 5).
- `BlogLayout` takes `CollectionEntry<'blog'>` + compiled content; renders metadata header, TOC, ReadingProgress, Prose body, AuthorCard.
- `ThemeToggle` in `Header`; keyboard focusable; persists choice.
- All layouts render in both light and dark without layout shift.

**Non-functional**
- CLS < 0.02; LCP < 1.2s on local build (blog post fixture).
- Zero hydration on static pages (no `client:*` required except ThemeToggle's `is:inline`).

## Architecture
```
src/layouts/
├── base-layout.astro
└── blog-layout.astro
src/components/layout/
├── header.astro
├── footer.astro
└── prose.astro
src/components/blog/
├── table-of-contents.astro
├── reading-progress.astro
└── author-card.astro
src/lib/toc.ts                (headings → nested list)
tests/unit/toc.test.ts
tests/e2e/theme-toggle-persist.spec.ts
tests/e2e/blog-post-render.spec.ts
```

## Related Code Files
**Create:** files above.
**Modify:** `src/pages/index.astro` → wrap in BaseLayout (placeholder, real content Phase 7).
**Delete:** none.

## Implementation Steps (TDD)

1. **Test first — `tests/unit/toc.test.ts`** (RED)
   ```ts
   import { buildToc } from '@/lib/toc';
   it('nests h3 under preceding h2', () => {
     const headings = [{depth:2,slug:'a',text:'A'},{depth:3,slug:'a1',text:'A1'}];
     expect(buildToc(headings)).toEqual([{slug:'a',text:'A',children:[{slug:'a1',text:'A1',children:[]}]}]);
   });
   ```
2. **Implement `src/lib/toc.ts`** (stack-based nesting, supports depth 2–4). GREEN.
3. **Test first — e2e `theme-toggle-persist.spec.ts`**
   ```ts
   test('toggle persists after reload', async ({ page }) => {
     await page.goto('/');
     await page.getByLabel('Toggle theme').click();
     const before = await page.evaluate(() => document.documentElement.classList.contains('dark'));
     await page.reload();
     const after = await page.evaluate(() => document.documentElement.classList.contains('dark'));
     expect(after).toBe(before);
   });
   ```
4. **Implement `base-layout.astro`**
   - `<html lang={lang ?? 'vi'} class="…">` — class set by inline FOUC script from Phase 2. `lang` prop forwarded from `BlogLayout` (per-post override via Phase 3 schema).
   - `<head>` slot for SEO (Phase 5).
   - Font preload (critical weights only, reduces CLS + LCP):
     ```astro
     <link rel="preload" href="/fonts/BeVietnamPro-400.woff2" as="font" type="font/woff2" crossorigin>
     <link rel="preload" href="/fonts/Charter-Regular.woff2" as="font" type="font/woff2" crossorigin>
     ```
   - `<Header/>` with `ThemeToggle`; `<main>` slot; `<Footer/>`.
   - Load `/styles/global.css`. GREEN on the e2e test.
5. **Implement `header.astro`** — logo wordmark left (or logo from Phase 2), nav links (`AI`, `SEO`, `Digital Marketing`, `Projects`, `About`, `Contact` → `/ai`, `/seo`, `/digital-marketing`, `/projects`, `/about`, `/contact`), ThemeToggle right. Mobile: hamburger `details/summary` (no JS). NO `/blog` link (V7 URL restructure).
6. **Implement `footer.astro`** — links (RSS, Privacy, Terms, Contact), © + current year, GitHub/LinkedIn icons.
7. **Implement `prose.astro`** — wraps `<article>` with `prose dark:prose-invert prose-headings:font-sans prose-p:font-serif` etc. Max-w-none.
8. **Implement `table-of-contents.astro`** — takes `headings` prop from page, calls `buildToc`, renders nested `<ol>` with sticky position on `md+`.
9. **Implement `reading-progress.astro`** — fixed top bar; inline `<script>` updates `style.width` on scroll using `rAF`; respects `prefers-reduced-motion` (hide bar).
10. **Implement `author-card.astro`** — avatar + bio + social links; takes `author` string (resolves from a tiny map in `src/lib/authors.ts`).
11. **Test first — e2e `blog-post-render.spec.ts`**: visit one of Phase 3 fixture posts (wire a minimal `src/pages/[category]/[slug].astro` stub here to satisfy routing; full page Phase 7). Assert `h1`, `time`, TOC `nav`, reading-progress bar element, dark toggle all visible. NOTE (V7): stub route lives at `src/pages/[category]/[slug].astro` — NOT `src/pages/blog/[...slug].astro`.
12. **Implement `blog-layout.astro`** — consumes fixture. Make e2e GREEN.
13. **Self-host fonts**: drop `Inter-*.woff2`, `Charter-Regular.woff2`, `JetBrainsMono-Regular.woff2`, `BeVietnamPro-Regular.woff2` in `public/fonts/`; `@font-face` declarations in `global.css` with `font-display: swap`.
14. **Unit test** `author-card` renders provided socials as `rel="me"` links (E-E-A-T signal).
15. **Verify** `pnpm check && pnpm test && pnpm build && pnpm test:e2e`.

## Todo List
- [x] Red TOC unit test → implement `lib/toc.ts`
- [x] Red theme-persist e2e → implement BaseLayout + Header
- [x] Footer, Prose components
- [x] ReadingProgress with rAF + reduced-motion
- [x] AuthorCard with `rel="me"` sameAs links
- [ ] Self-host fonts in `public/fonts/` — DEFERRED (no woff2 assets yet; relying on system fallbacks; revisit Phase 6 when OG font added)
- [x] Stub `[category]/[slug].astro` routing so blog e2e passes (V7: no `/blog/` prefix)
- [x] All pipelines green

## Success Criteria
- Theme toggle persists (e2e).
- Blog fixture renders with TOC listing all `##` / `###` headings.
- No CLS on initial paint (fonts `swap` + self-hosted).
- 0 hydration JS on BaseLayout (grep for `client:`).

## Risk Assessment
| Risk | L | I | Mitigation |
|---|---|---|---|
| CLS from late-loading fonts | M | M | Self-host woff2 + preload critical weights |
| TOC nesting edge cases (h2 → h4) | M | L | Unit-test skip-depth case |
| ReadingProgress jank on long posts | L | L | rAF + passive listener |
| Header mobile nav without JS | L | M | `<details>` element pattern |

## Security Considerations
- No external CDN fonts → avoids third-party tracking + CSP headaches.
- Social links use `rel="noopener me"`.

## Next Steps
- Unblocks Phase 5 (SEO slot in BaseLayout.head), Phase 7 (pages), Phase 8 (about/projects layouts).

## Revision 1 (2026-04-22)
- **H8**: Added `rel="preload"` for `BeVietnamPro-400.woff2` + `Charter-Regular.woff2` in BaseLayout `<head>` — reduces CLS and improves LCP for VN body text.
- **L2**: BaseLayout `<html lang>` now reads `entry.data.lang ?? 'vi'` forwarded from BlogLayout.
- TOC test stays in Vitest (`buildToc` is pure TS fn over headings array — matches phase-01 Vitest scope rule).

## Revision 2 (2026-04-22 validation session 1)
- **V7**: Header nav uses category URLs directly (`/ai`, `/seo`, `/digital-marketing`) — no `/blog` link. Stub post route at `src/pages/[category]/[slug].astro`, not `/blog/[...slug]`.
