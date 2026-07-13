---
phase: 3
title: "Homepage profile and featured projects"
status: pending
priority: P1
effort: "6h"
dependencies: [1, 2]
---

# Phase 3: Homepage Profile and Featured Projects

## Context Links

- [Plan](./plan.md)
- [Architecture research](./research/architecture-content-seo-report.md#recommended-design)
- [TDD matrix](./research/deep-tdd-accessibility-report.md#viewport-theme-and-browser-matrix)
- `src/pages/index.astro`

## Overview

Compose the approved homepage profile dashboard and four-project grid from typed data, then migrate the canonical Person entity to `/` while preserving the existing post filters, search entry point in the header, newsletter, and other homepage schemas.

## Requirements

### Functional

- Profile renders portrait, Nguyễn Lê Thái Nguyên / Nguyễn NLT identity, approved introduction, expertise/topics, GitHub/LinkedIn, and `/contact` CTA.
- No availability badge, location, job title, Substack, Facebook, or fabricated metric.
- Projects render GoClaw, MultiClaude, Sapo MCP, Pancake MCP in approved order with supplied media/tags/descriptions/destinations.
- Section order: profile dashboard → featured projects → post filter/grid → newsletter.
- Homepage emits one each of Person, WebSite, Organization with canonical `/`.

### Non-Functional

- Semantic headings/landmarks/lists and useful media alternative text.
- 320px one-column, 1280px reference composition; content-safe 768px intermediate state.
- Project screenshots contained, intrinsic dimensions, lazy/async below fold; portrait may cover square frame and load eagerly.
- Standalone controls/links meet 44px targets; visible focus and logical keyboard order.
- Both themes, reduced motion, no-JS post cards, search/filter/newsletter contracts remain intact.

## Architecture

`index.astro` loads author/projects/posts once and builds schemas. `ProfileDashboard` owns the 360px-plus-flex responsive dashboard. `FeaturedProjectGrid` owns the section/list/grid and delegates typed cards. Extend `ProjectCard` rather than create a second card implementation. Keep data transformations outside markup.

Schema flow: `getAuthor()` → shared social/image data → Person and Organization; `site` converts avatar path to absolute schema URL. Emit three existing `Schema` components and test parsed entity types, not script count alone.

## File Inventory

| File | Action | Rough change | Test impact |
|---|---|---:|---|
| `src/components/home/profile-dashboard.astro` | Create | 90–140 lines | Identity/semantics/actions/responsive |
| `src/components/projects/featured-project-grid.astro` | Create | 30–55 lines | Section/list/order/grid |
| `src/components/projects/project-card.astro` | Modify | 35–70 lines | Media/link/tags/reference composition |
| `src/pages/index.astro` | Modify | 35–70 lines | Composition/data/three schemas |
| `tests/e2e/homepage.spec.ts` | Modify | 60–110 lines | Profile/projects/order/preserved flows |
| `tests/e2e/homepage-filter.spec.ts` | Modify | 5–15 lines | Focus expectation scoped after new sections |
| `tests/e2e/seo-endpoints.spec.ts` | Modify | 35–65 lines | Parsed singleton schema entities |
| `tests/e2e/responsive-layout.spec.ts` | Modify | 40–80 lines | Homepage profile/project matrix |
| `tests/e2e/inner-surface-design.spec.ts` | Modify | 15–30 lines | Project card checks move to homepage |
| `tests/e2e/cross-browser-shell.spec.ts` | Modify | 15–30 lines | WebKit homepage image/link/overflow smoke under existing `testMatch` |

## Function and Interface Checklist

- [ ] `ProfileDashboard` props accept typed Author only; no duplicated literals.
- [ ] `FeaturedProjectGrid` props accept typed Project array; YAML order preserved.
- [ ] `ProjectCard` retains `ref=nguyennlt.com`, `target="_blank"`, and `rel="noopener"`.
- [ ] Existing `data-home-grid`, `data-post-card`, `data-newsletter-slot`, filter hooks remain stable.
- [ ] Homepage removes old hero SearchTrigger; shared header search remains functional and singleton.
- [ ] JSON-LD parsing finds exact top-level/graph entity types and no `/about` Person URL.

## Test Scenario Matrix

| Priority | Scenario | Expected evidence |
|---|---|---|
| Critical | Authoritative profile and no fabrication | Identity/social/CTA present; prohibited claims/links absent |
| Critical | Four real projects | Exact headings/order, images, safe destinations/ref query |
| Critical | Schema authority migration | Exactly one Person/WebSite/Organization; Person URL `/` |
| High | 320/768/1280 × light/dark | Correct stacking/columns, no overflow, contained images |
| High | Existing homepage behavior | Three post cards/filter/no-JS/newsletter/search remain usable |
| High | Media stability | width/height, natural dimensions, contain/cover policy, no failed requests |
| Medium | Keyboard/focus/reduced motion | Logical traversal, visible outline, no added essential animation |

## Tests Before

1. Rewrite homepage structure test for the approved H1/profile/project hierarchy while retaining posts/newsletter assertions; observe red.
2. Add parsed JSON-LD singleton checks; observe missing Person on `/`.
3. Add responsive/theme/media geometry tests; observe missing sections.
4. Scope the existing filter focus test to the filter/post contract rather than old global tab order.

## Refactor

1. Implement ProfileDashboard and FeaturedProjectGrid boundaries.
2. Extend ProjectCard with contained media, safe link, tags, flexible content, and semantic hooks only where roles are insufficient.
3. Compose index, remove the old large hero search, and preserve post/newsletter hooks.
4. Build Person from author data; reuse same socials for Organization.
5. Fix real layout/a11y regressions exposed by the matrix without weakening contracts.

## Tests After

1. `pnpm exec playwright test tests/e2e/homepage.spec.ts tests/e2e/homepage-filter.spec.ts tests/e2e/seo-endpoints.spec.ts --project=chromium`.
2. `pnpm exec playwright test tests/e2e/responsive-layout.spec.ts tests/e2e/inner-surface-design.spec.ts --project=chromium`.
3. `pnpm exec playwright test tests/e2e/pagefind-search.spec.ts tests/e2e/newsletter-flow.spec.ts --project=chromium`.
4. `pnpm exec playwright test tests/e2e/cross-browser-shell.spec.ts --project=webkit`; require the extended file to execute homepage image/link/overflow smoke, not shell-only checks.
5. Regression gate: `pnpm lint && pnpm check && pnpm test && pnpm build`.

## Implementation Steps

1. Write/observe red profile/project/schema/responsive tests.
2. Implement data-driven profile and project components.
3. Compose homepage and schema migration.
4. Run focused browser matrix; fix deterministic regressions.
5. Run broad regression gate and manual 320/768/1280 light/dark review.
6. Inspect/stage Phase 3 allowlist only; secret review.
7. `$ak:git cp` checkpoint: `feat(home): add profile and featured projects`.

## Todo

- [ ] Write failing homepage profile/project/schema tests.
- [ ] Write failing responsive/media tests.
- [ ] Implement components and homepage composition.
- [ ] Pass focused Chromium/WebKit and broad gates.
- [ ] Commit and push Phase 3 only.

## Success Criteria

- [ ] Approved hierarchy and four real project cards render accessibly in both themes.
- [ ] Homepage authority/schema is correct and non-duplicated.
- [ ] Posts, filters, search, newsletter, and no-JS behavior remain green.

## Dependency Map

Consumes Phase 1 typed data/media and Phase 2 tokens/header. Blocks Phase 4 deletion of old authority/portfolio pages. No route deletion happens here.

## Risk Assessment

| Risk | Impact | Mitigation |
|---|---|---|
| Profile/page duplicates authority temporarily | Search ambiguity during intermediate commit | Phase checkpoint is feature branch only; Phase 4 immediately removes pages before release |
| Mixed media ratios distort | Unreadable portfolio | Intrinsic metadata, contain, neutral surface, decoded-image tests |
| New sections break filter focus assumptions | False regression or bad keyboard order | Assert scoped component order plus manual full-page traversal |
| Image payload competes with LCP | Slow homepage | Eager portrait only; lazy projects; deterministic file budget and dimensions |

## Rollback Notes

Revert Phase 3 checkpoint to restore the previous homepage while retaining safe tokens/header/data. Do not deploy Phase 3 alone because authority is temporarily duplicated with `/about`.
