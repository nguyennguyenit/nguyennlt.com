---
phase: 2
title: "Header, profile, and featured post"
status: completed
priority: P1
effort: "5h"
dependencies: [1]
---

# Phase 2: Header, Profile, and Featured Post

## Context Links

- [Plan](./plan.md)
- [Phase 1 contract](./phase-01-start.md)
- [Deep-TDD/fidelity research](./research/deep-tdd-fidelity.md)
- [Architecture/data research](./research/architecture-data-contracts.md)

## Overview

Consume Phase 1 contracts to reproduce the reference header and profile/dashboard hierarchy: root `Giới thiệu` navigation, 34px visual control chrome inside 44px hit boxes, controlled hero, consolidated verified introduction, combined expertise/topics, and one optional collection-backed preview.

## Requirements

- Header desktop/mobile final taxonomy item becomes `Giới thiệu` with `href="/#gioi-thieu"`; Contact remains in profile/footer.
- Keep search singleton, shortcut, dialog focus return, theme bootstrap/persistence, mobile Escape/focus behavior, and 56px sticky shell.
- Outer Search/Theme buttons remain at least 44px; inspectable `[data-control-chrome]` inner frames render reference 34px chrome. Desktop search chrome is 210×34px; theme is 34×34px. Accepted desktop visual roles: 13px/500 nav, 22px item gap, 10px control gap, 8px theme radius, 14px icons, Vietnamese theme label, and component-local `0 1px 2px rgb(0 0 0 / 3%)` header-search shadow.
- Profile section owns `id="gioi-thieu"` and scroll margin at least header + 1rem.
- Hero renders typed lead/emphasis nodes in a 720px measure; no punctuation splitting or schema-copy mutation.
- Profile card uses max 360px on the one-column tablet state and full available width at 320px; desktop stays 360px/flexible.
- Introduction merges current introduction and both highlight claims into one panel/prose flow. Expertise/topics share the lower-left panel.
- Optional lower-right preview uses one canonical anchor and collection-backed title, description, category/path, and date. No read time, quote, fake handler, or placeholder.

## Architecture

```text
index.astro: load collection once
  ├─ posts = sorted non-drafts ─────────────► HomePostGrid
  └─ featured = selectFeaturedPost(posts) ──► ProfileDashboard
                                               └─ FeaturedPostPreview? (one link)

Header button (44px focus/click box)
  └─ data-control-chrome (34px visual border/background/icon)
```

## File Inventory

| Action | File | Current size | Change / test impact |
| --- | --- | ---: | --- |
| Modify | `src/components/layout/header.astro` | 108 lines | Root anchor taxonomy and tuned visual spacing. |
| Modify | `src/components/search/search-trigger.astro` | 47 lines | Separate semantic hit box from compact visual chrome. |
| Modify | `src/components/ui/theme-toggle.astro` | 76 lines | Inner chrome/icon while preserving handler/state. |
| Modify | `src/pages/index.astro` | 64 lines | One collection load; pass selected optional entry. |
| Modify | `src/components/home/profile-dashboard.astro` | 139 lines | Reference hero/dashboard composition; optional preview prop. |
| Create | `src/components/home/featured-post-preview.astro` | ~45 lines | Route/category/date derivation and one semantic link. |
| Modify | `tests/e2e/shared-shell.spec.ts` | 81 lines | Root anchor and 34/44 geometry on desktop/mobile. |
| Modify | `tests/e2e/homepage.spec.ts` | 97 lines | Hero/panels/preview/verified-content semantics. |
| Modify | `tests/e2e/responsive-layout.spec.ts` | 72 lines | Profile/tablet/bounds/anchor checks. |
| Modify | `tests/e2e/cross-browser-shell.spec.ts` | existing | Preserve WebKit header/search/theme coverage if selectors change. |
| Modify | `tests/e2e/pagefind-search.spec.ts` | existing | Direct delegated-trigger/query/focus-return consumer. |
| Modify | `tests/e2e/homepage-filter.spec.ts` | existing | Direct full-post-array/filter/keyboard consumer. |
| Modify | `tests/e2e/design-system.spec.ts` | after Phase 1 | Header visual roles and Vietnamese theme-label consumer. |
| Modify | `tests/e2e/theme-toggle.spec.ts` | existing | Intentional accessible-name update; state/keyboard behavior. |
| Modify | `tests/e2e/theme-toggle-persist.spec.ts` | existing | Intentional accessible-name update across repeated controls. |
| Modify | `tests/e2e/blog-post-render.spec.ts` | existing | Intentional accessible-name consumer only. |
| Modify | `tests/e2e/inner-surface-design.spec.ts` | existing | Intentional accessible-name consumer plus theme regression. |

## Interface Checklist

- [x] `ProfileDashboard` accepts `{ author: Author; featuredPost?: BlogEntry }`; no caller besides homepage is missed.
- [x] New preview reuses `postSlug`, `postUrl`, and `categoryLabel`; no route formatter duplication.
- [x] Homepage performs one `getCollection('blog')`; grid still receives all sorted non-drafts.
- [x] `bio` still feeds Person JSON-LD and author cards unchanged; homepage retains exactly three JSON-LD blocks.
- [x] Existing `data-search-trigger`, `data-theme-toggle`, mobile-menu guard, storage key `theme`, and dialog IDs remain stable.
- [x] Hidden desktop/mobile control variants never add unintended tab stops.

## Tests Before

| Priority | Scenario | Expected red evidence |
| --- | --- | --- |
| Critical | Header route arrays end in `/#gioi-thieu`; Contact still present profile/footer | Shared-shell route test fails on current `/contact`. |
| Critical | Search/Theme outer boxes >=44px; inner chrome exact 210×34/34×34 at desktop; clicks near outer edge activate | Geometry test fails because current border box is 44px and no chrome hook exists. |
| High | Desktop nav/control visuals compute accepted reference type/gaps/radius/icon/shadow; theme accessible label is `Đổi giao diện sáng/tối` | Computed/header role tests fail on current 14px/padded nav, 6px radius, 16px icon, shared shadow, and English label. |
| Critical | Hero exposes lead/emphasis nodes; verified facts remain; prohibited demo claims absent | Homepage test fails on current scalar heading/anatomy. |
| High | Introduction contains both verified highlights; combined expertise/topics and preview panel exist in correct order | Homepage semantic/order test fails on current three-panel dashboard. |
| High | Preview matches selector result and has exactly one canonical anchor; no read-time/quote | Homepage test fails because preview is absent. |
| High | Anchor from `/` and article route lands below sticky header; mobile menu closes | Root-anchor/offset test fails on missing ID/nav. |
| Medium | 320/768/1280 internal profile bounds in light/dark; tablet card centered/max 360px | Responsive test fails on current 768px oversized portrait card. |

Focused red command:

```bash
pnpm exec playwright test tests/e2e/homepage.spec.ts tests/e2e/shared-shell.spec.ts tests/e2e/responsive-layout.spec.ts --project=chromium
```

Record intended failures before component edits.

## Refactor / Implementation Steps

1. Add semantic/geometry/anchor failing tests without changing integration hooks.
2. Refactor compact search/theme markup to outer semantic button plus `[data-control-chrome]`; keep focus outline on outer control and header-only shadow local.
3. Change shared nav final item to root `Giới thiệu`; add section ID/scroll margin and cross-route proof.
4. Load blog collection once in `index.astro`; derive `posts` and optional selection; keep all schema builders and grid order.
5. Add `featured-post-preview.astro` with one link and existing route/category helpers.
6. Recompose dashboard: structured hero, 360px profile, consolidated verified intro, combined expertise/topics, conditional preview.
7. Inspect the optional conditional at code-review time: `undefined` must omit the entire preview panel without dereference or placeholder. Selector automation proves input semantics; do not add a public test-only route or heavy Astro SFC harness solely for this unreachable current fixture state.
8. Run focused green suite; refactor only if component exceeds real readability boundary or duplicates route/date mapping.

## Tests After

- Search dialog remains singleton and `Cmd/Ctrl+K` opens it.
- Theme first visit/persistence/reload and `aria-pressed` remain green.
- Mobile menu Escape restores focus and anchor activation closes disclosure.
- Empty selection semantics stay unit-proven; explicit code-review checklist verifies component omission because current static collection cannot exercise this render branch without a test-only public route/dependency.
- Homepage filters, newsletter, schema, and image contracts remain green.
- 200% reflow diagnostic at 640px has no overlap/loss.

## Test Scenario Matrix

| View | Layout | Interaction | Bounds |
| --- | --- | --- | --- |
| 320 light/dark | One-column dashboard; profile full available width; lower panels stack | Mobile Search/Theme/Menu; anchor; Escape/focus | Every panel/preview/control inside viewport ±1px. |
| 768 light/dark | One-column outer dashboard; centered max-360 profile; lower panels exactly two columns | Mobile nav active; theme persists | Profile and lower panels never overflow; no hidden desktop tab stops. |
| 1280 light/dark | 720px hero; 360px + flexible grid; 24px gaps; lower two columns | Desktop root anchor; edge clicks on 44px controls | Inner chrome 210×34 / 34×34; section anchor below 56px header. |

## Dependency Map

| Dependency | Reason | Verification |
| --- | --- | --- |
| Phase 1 author field | Hero render contract | Author unit + Astro check. |
| Phase 1 selector | Optional preview | Selector matrix + homepage record match. |
| Phase 1 geometry tokens | Profile/section/panel-gap role use | Computed CSS tests. |
| Existing shell/search/theme hooks | Public integration behavior | Shared shell, search, theme suites. |

## Regression Gate

```bash
pnpm exec vitest run tests/unit/authors.test.ts tests/unit/post-filters.test.ts
pnpm exec playwright test tests/e2e/homepage.spec.ts tests/e2e/shared-shell.spec.ts tests/e2e/responsive-layout.spec.ts tests/e2e/design-system.spec.ts tests/e2e/theme-toggle.spec.ts tests/e2e/theme-toggle-persist.spec.ts tests/e2e/pagefind-search.spec.ts tests/e2e/homepage-filter.spec.ts tests/e2e/blog-post-render.spec.ts tests/e2e/inner-surface-design.spec.ts --project=chromium
pnpm exec playwright test tests/e2e/cross-browser-shell.spec.ts --project=webkit
pnpm check
```

## Todo

- [x] Observe and record Phase 2 red tests.
- [x] Implement header control/nav changes.
- [x] Implement hero/dashboard/preview integration.
- [x] Verify empty-preview conditional in code review; no dereference/empty panel/placeholder.
- [x] Pass focused/regression gates and controlled light/dark comparison.
- [x] Review diff for fabricated copy, duplicate collection fetch/routes, hidden tab stops, and secrets.
- [ ] `$ak:git cp` checkpoint: `feat(home): align header and profile composition`.

## Success Criteria

- [x] Reference header/profile hierarchy is materially matched with verified content and measurable geometry.
- [x] All shared behavior and factual/schema contracts remain green.
- [ ] Phase checkpoint is focused, secret-free, pushed, and Phase 3 is unblocked.

## Risk Assessment and Rollback

Highest risk is shared header/theme/search markup. Preserve hooks and handlers, test click/keyboard/focus at each breakpoint, and revert the whole Phase 2 checkpoint if singleton/focus/theme contracts regress. Never roll back Phase 1 alone while Phase 2 consumes its fields.

## Security Considerations

Preview accepts trusted compile-time collection entries only. Use existing route helpers; do not inject raw HTML or JS navigation. Keep external URL behavior outside this new component.
