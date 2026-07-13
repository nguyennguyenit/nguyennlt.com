---
phase: 5
title: "Inner surfaces and hardening"
status: complete
priority: P1
effort: "8h"
dependencies: [4]
---

# Phase 5: Inner surfaces and hardening

## Context Links

- [Approved site-wide scope](../260713-1932-namethatui-site-redesign-brainstorm/brainstorm-report.md)
- [Architecture inventory](./research/architecture-report.md)
- [TDD matrix](./research/tdd-report.md)
- Existing contracts: `tests/e2e/blog-post-render.spec.ts`, `pillar-pages.spec.ts`, `eeat-pages.spec.ts`

## Overview

Align article, listing, pillar, tag, project, about, contact, newsletter, legal, and preview surfaces with the final system; close responsive/a11y/fidelity defects; sync design docs; run the complete production-readiness gate.

## Requirements

- Preserve 680px article measure, metadata, TOC, author card, reading progress, schema, and content hierarchy.
- Coordinate sticky header, progress bar, and fragment targets through shared height/z-index/scroll-margin contracts.
- Align all inner cards, prose, forms, headings, controls, and page shells to sans/mono NameThatUI language.
- Preserve category/tag filtering, project refs, contact semantics, legal content, newsletter behavior, and all routes.
- Prove both themes and 320/768/1280 responsive behavior on representative inner pages.
- Close only evidence-backed contrast, focus, motion, overflow, and visual-fidelity defects.
- Update README and evergreen design guidelines to match light-first + complete dark mode.
- Pass every quality gate before review and final checkpoint.

## Architecture

Restyle existing layouts/components; no new production abstraction. Shared foundation and primitives handle most changes. Keep content/SEO/route modules untouched. Use a focused inner-surface E2E spec plus existing behavior suites. Manual visual review complements, never replaces, behavioral assertions.

## File Inventory

| File group | Action | Purpose | Test impact |
|---|---|---|---|
| `src/layouts/blog-layout.astro` | Modify | Article grid/measure/meta/TOC responsive shell | Blog/inner spec |
| `src/components/layout/prose.astro` | Modify | Sans prose roles and token colors | Blog/legal |
| `src/components/blog/author-card.astro` | Modify | Reference surface/chip/link language | Blog |
| `src/components/blog/pillar-hero.astro` | Modify | Shared hero typography/spacing | Pillar |
| `src/components/blog/post-card.astro` | Modify if needed | Converge list variant after tile work | Listings |
| `src/components/blog/post-list.astro` | Modify | Responsive listing grid/rhythm | Pillar/tag |
| `src/components/blog/table-of-contents.astro` | Modify | Token/focus/responsive behavior | Blog |
| `src/components/blog/reading-progress.astro` | Modify | Header-relative inset/stacking | Blog |
| `src/components/projects/project-card.astro` | Modify | Card language, preserve external refs | E-E-A-T |
| `src/components/newsletter/newsletter-signup.astro` | Modify | Form/control styling only | Newsletter flow |
| `src/pages/[category]/index.astro` | Modify | Listing shell | Pillar |
| `src/pages/tags/[tag].astro` | Modify | Tag shell | Route/listing |
| `src/pages/about.astro` | Modify | Inner grid/headings | E-E-A-T |
| `src/pages/contact.astro` | Modify | Contact cards/links | E-E-A-T |
| `src/pages/projects.astro` | Modify | Project shell/grid | E-E-A-T |
| `src/pages/newsletter.astro` | Modify | Dedicated signup shell | Newsletter |
| `src/pages/preview.astro` | Modify | Final primitive showcase | Theme/design |
| `tests/e2e/inner-surface-design.spec.ts` | Create | Representative geometry/theme/a11y | New coverage |
| `tests/e2e/responsive-layout.spec.ts` | Modify | Add representative inner routes | Responsive |
| Existing blog/pillar/E-E-A-T specs | Modify only if accepted semantics require | Preserve business assertions | Regression |
| `README.md` | Modify | Current design/theme description | Docs |
| `docs/design-guidelines.md` | Create | Evergreen token/component/a11y contract | Docs |

Explicitly no direct edits expected: `src/components/seo/**`, `src/lib/seo/**`, `src/lib/newsletter/**`, `src/content.config.ts`, `src/content/**`, RSS/robots/OG routes, and deployment files. CI browser install is handled only in Phase 3. Delete: none.

## Test Scenario Matrix

| Priority | Scenario | Expected |
|---|---|---|
| Critical | Blog page | 680px prose, metadata, TOC, author, progress, schema intact |
| Critical | Pillar/tag routes | Current demo content and hrefs remain for redesign verification |
| Critical | Newsletter | Submit success/error/honeypot behavior unchanged |
| Critical | Full quality gate | Zero test/lint/type/build/E2E failures |
| High | Inner pages at 320px | No overflow; TOC/layout stacks accessibly |
| High | Both themes | Text/surface/border/control states legible and complete |
| High | Keyboard/focus | Logical traversal and visible focus on representative routes |
| High | Sticky header/progress/TOC | Progress remains visible; controls are not covered; fragment heading lands below header |
| High | E-E-A-T | Person schema, project refs, contact/legal content preserved |
| High | Reduced motion | Reading/progress and UI motion respect preference |
| Medium | Visual review | Reference language consistent at 320/768/1280 light/dark |
| Medium | Docs | README/guideline claims match implemented tokens/behavior |

## Function and Interface Checklist

- [x] `BlogLayout` props/slots and `BlogPosting` schema inputs unchanged.
- [x] `PostCard` and `PostList` existing props/callers remain compatible.
- [x] `TableOfContents` input shape and anchor hrefs unchanged.
- [x] `ReadingProgress` ID/ARIA/script remain; only tested inset/stacking styles change.
- [x] Newsletter `data-*`, input names, status live region, Turnstile, worker URL, and submit flow unchanged.
- [x] Project external URL/ref behavior unchanged.
- [x] Page routes, SEO components, content schema, and collections untouched.

## Dependency Map

Depends on all prior phases. Completion unblocks the existing Phase 1 launch plan and final code review.

## Tests Before

1. Add failing inner-surface geometry/theme/focus/no-overflow contracts.
2. Extend responsive spec to blog, pillar, project, about, and legal representatives.
3. Add failing progress/header stacking and TOC fragment-position assertions.
4. Run existing blog, pillar, E-E-A-T, newsletter, route, SEO, build-artifact suites to lock behavior.
5. Record light/dark screenshots for review only after deterministic font load.

## Refactor

Apply shared system to inner layouts/components/pages. Preserve business/SEO contracts. Fix only defects demonstrated by tests or visual inspection. Sync docs after actual behavior stabilizes.

## Tests After

Focused:

1. `pnpm exec playwright test tests/e2e/inner-surface-design.spec.ts tests/e2e/responsive-layout.spec.ts`
2. Run blog, pillar, E-E-A-T, newsletter, route, SEO, theme, search, and homepage specs.

Full gate:

1. `pnpm lint`
2. `pnpm check`
3. `pnpm test`
4. `pnpm build`
5. `pnpm test:e2e`
6. Manual keyboard pass on `/`, `/ai`, one post, `/about`.
7. Visual/computed-style review at 320/768/1280 in light and dark.

## Implementation Steps

1. Write failing representative inner-surface contracts.
2. Align blog layout, prose, blog components, and listing variants.
3. Align project, newsletter, about/contact/project, pillar/tag, and preview surfaces.
4. Coordinate sticky header height/z-index, reading-progress inset, and article heading scroll margin.
5. Verify legal/content-only pages inherit the system without unnecessary edits.
6. Inspect both themes and target widths; patch evidence-backed defects.
7. Run focused then full automated gates, including focused WebKit shell spec.
8. Perform manual keyboard/visual pass.
9. Update README and design guidelines from actual browser-rendered state.
10. Run code review workflow; remediate and re-verify.
11. Stage the exact final-phase allowlist, review staged diff/check/secrets, then checkpoint with `ak:git cp`.

## Todo

- [x] Add failing inner/responsive tests.
- [x] Align article/listing/project/newsletter/EEAT surfaces.
- [x] Resolve header/progress/anchor stacking and test it.
- [x] Prove routes, schema, search, theme, and newsletter remain intact.
- [x] Close a11y/responsive/fidelity defects.
- [x] Sync README and design guidelines.
- [x] Pass complete automated and manual gates.
- [x] Complete code review remediation.
- [x] Commit and push final implementation checkpoint.

## Success Criteria

- [x] Every requested site surface uses the approved NameThatUI language.
- [x] Light-first and complete dark mode render consistently.
- [x] Representative routes work at 320/768/1280 without overflow.
- [x] Article readability and all business/SEO contracts remain.
- [x] Full gates pass with no hidden baseline failure.
- [x] Docs match actual implementation.

## Regression Gate

All focused and full commands above must exit 0. Manual keyboard/visual findings must be resolved or explicitly reported before completion.

## Risk Assessment

- Broad mechanical class changes can miss a browser-rendered surface. Use `rg` for old serif/gold/token/max-width patterns, then representative runtime checks. OG template is explicitly excluded by approved scope.
- Repeated component edits across phases can regress variants. Run both list and tile consumers after each change.
- Snapshot noise can distract from behavior. Keep screenshots review-only unless deterministic baselines prove stable.
- Unrelated untracked user files can be staged accidentally. Git-manager must stage explicit paths only.

## Security Considerations

No trust-boundary change. Secret scan every checkpoint. Preserve newsletter validation, Turnstile, CORS, and external-link `rel` attributes.

## Documentation Impact

Major visual behavior change. Update `README.md` and create `docs/design-guidelines.md`; deployment architecture docs need no change.

## Unresolved Questions

None.
