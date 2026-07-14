# Phase 2 Validation

Date: 2026-07-14

## Red Evidence

- Focused command: `pnpm exec playwright test tests/e2e/homepage.spec.ts tests/e2e/shared-shell.spec.ts tests/e2e/responsive-layout.spec.ts --project=chromium`
- Result before implementation: 9 intended failures, 29 passes.
- Missing contracts: structured hero and lower-panel hooks, root introduction anchor/navigation, exact header chrome, and tablet profile constraint.

## Green Evidence

- Unit regression: 21/21 passed.
- Built production artifact: 19 pages generated successfully, including Pagefind output.
- Built-preview Chromium regression: 64/64 passed, including direct Pagefind, homepage-filter, theme, inner-surface, schema, and responsive consumers.
- Built-preview WebKit shell regression: 1/1 passed.
- Post-format and post-simplifier focused reruns: 12/12 and 48/48 passed.
- Astro check: 0 errors, 0 warnings, 10 pre-existing deprecation hints.
- ESLint, targeted Prettier check, and `git diff --check`: passed.

Pagefind content-query tests fail only against `astro dev`, which has no generated Pagefind index. They passed against the freshly built preview artifact used for the regression gate.

## Contract Review

- `index.astro` calls `getCollection('blog')` once, preserves all sorted non-drafts for the grid, and derives one optional preview.
- `featuredPost && <FeaturedPostPreview>` omits the entire panel when selection is undefined and never dereferences the absent entry.
- The preview owns one canonical link and reuses existing category/post/slug helpers; it adds no read time, quote, fake handler, or placeholder.
- Scalar `bio` still feeds Person schema; all three homepage JSON-LD blocks remain.
- Search dialog IDs/delegation, theme storage/state, mobile disclosure, keyboard focus, and hidden-variant tab behavior remain green.
- Visual review at 1280px confirms the approved controlled hero, 360px profile, 24px panel rhythm, consolidated introduction, and two-column lower dashboard. Project anatomy remains intentionally deferred to Phase 3.

## Simplification Gate

The file-count threshold triggered one scoped simplifier pass. It kept the component boundaries and adjusted compact search text/shortcut visibility to the `lg` expansion point while standardizing its icon at 14px. The affected 48-test gate passed afterward.
