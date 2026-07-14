---
phase: 3
title: "Projects, responsive hardening, and release gates"
status: completed
priority: P1
effort: "6h"
dependencies: [2]
---

# Phase 3: Projects, Responsive Hardening, and Release Gates

## Context Links

- [Plan](./plan.md)
- [Phase 2 integration](./phase-02-header-profile-and-featured-post.md)
- [Approved design contract](../../docs/design-guidelines.md)
- [Deep-TDD/fidelity research](./research/deep-tdd-fidelity.md)

## Overview

Finish reference fidelity at the project section, converge the six viewport/theme scenarios, update intentional E2E selectors, document the shipped contract, and run broad release gates before review.

## Requirements

- Project heading follows reference icon/title treatment without using punctuation as the only decoration; SVG is decorative.
- Add closed typed project category `AI/ML | MCP` and project-only 240px media-frame token atomically with this rendering slice.
- Each project card renders explicit category, 19px title, compact description, technology chips, 44/56 split from content-safe breakpoint, 240px contained media frame, 26px horizontal content inset, and exactly one external CTA.
- Keep repository-authoritative order GoClaw, MultiClaude, Sapo MCP, Pancake MCP; no component sorting.
- CTA keeps HTTPS URL plus one `ref=nguyennlt.com`, `target="_blank"`, and `rel` containing `noopener`.
- All new/changed panels, media, tags, controls, and focus targets remain inside viewport/card bounds at 320/768/1280 in light/dark.
- Retain project intrinsic dimensions, real alt text, lazy/async loading, `object-fit: contain`, post filters, schema, search, theme, newsletter, Pagefind, redirects, and article/inner surfaces.
- Update `docs/design-guidelines.md` only after implementation matches the documented contract.

## Architecture

```text
FeaturedProject.category + existing fields
  └─ FeaturedProjectGrid (preserve order; responsive columns)
       └─ ProjectCard
            ├─ contained semantic media frame
            ├─ category + title + description + tags
            └─ one safe external CTA

Six-cell convergence: width {320,768,1280} × theme {light,dark}
  ├─ semantic/computed geometry assertions
  ├─ controlled screenshots after fonts/images ready
  └─ manual keyboard + 200% reflow review
```

## File Inventory

| Action | File | Current size | Change / test impact |
| --- | --- | ---: | --- |
| Modify | `src/components/projects/featured-project-grid.astro` | 29 lines | Reference heading/icon and section rhythm; preserve map order. |
| Modify | `src/components/projects/project-card.astro` | 71 lines | Category/card anatomy, one CTA, media/frame/insets. |
| Modify | `src/lib/projects.ts` | 36 lines | Add closed category; retain HTTPS/loader API. |
| Modify | `src/content/pages/featured-projects.yaml` | 39 lines | Populate category without reorder. |
| Modify | `src/styles/tokens.css` | after Phase 1 | Add project-only 240px media-frame role. |
| Modify | `tests/unit/projects-data.test.ts` | 56 lines | Category/order, invalid/missing category, and URL issue-path coverage. |
| Modify | `tests/e2e/homepage.spec.ts` | after Phase 2 | Category/order/anatomy/one-link assertions; replace intentional `h3 a` contract. |
| Modify | `tests/e2e/cross-browser-shell.spec.ts` | existing | Retarget first-project referral assertion from heading to CTA. |
| Modify | `tests/e2e/responsive-layout.spec.ts` | after Phase 2 | Internal-bound helper and six-cell project/profile checks. |
| Modify | `tests/e2e/inner-surface-design.spec.ts` | existing | Preserve shared card/theme roles if selector anatomy changes. |
| Create | `tests/e2e/visual-evidence.spec.ts` | ~80 lines | Deterministic six-cell and clipped evidence; output path supplied by env, no plan IDs in test artifact. |
| Modify | `docs/design-guidelines.md` | 55 lines | Document structured hero, preview, project category/order/one CTA, 34/44 controls. |
| Create | `plans/260714-1624-namethatui-fidelity-refinement/reports/visual-verification.md` | — | Record six captures, intentional deviations, keyboard/reflow evidence. |
| Create | `plans/260714-1624-namethatui-fidelity-refinement/reports/visuals/*.png` | — | Six named full-page captures plus selected header/profile/project clips. |

## Interface Checklist

- [x] `FeaturedProject[]` order passes loader → grid → card unchanged.
- [x] Existing unsafe-URL fixtures include a valid category and assert Zod issue path `url`; category-negative fixtures keep all other fields valid.
- [x] Exactly one anchor per `data-project-card`; E2E consumers in homepage and WebKit are deliberately retargeted.
- [x] `ref` query is added once without overwriting original safe URL fields.
- [x] Media dimensions/alt/loading/decoding and `object-fit: contain` remain unchanged.
- [x] Design docs match actual token names/breakpoints/behavior; no future-state claims.
- [x] No test assumes every spec runs in WebKit; configured WebKit scope is explicit.

## Tests Before

| Priority | Scenario | Expected red evidence |
| --- | --- | --- |
| Critical | Typed/YAML category sequence `[AI/ML, AI/ML, MCP, MCP]`; missing/invalid rejected without false-green URL tests | Unit tests fail on absent category; repaired URL fixtures keep proving HTTPS. |
| Critical | Each card exposes explicit category and exactly one safe CTA; approved repository order | Homepage/WebKit tests fail on absent category and two current links. |
| High | Media frame 240px, contained image, 44/56 split, 26px inset, wrapping | Computed geometry test fails on missing role/inset/category anatomy. |
| High | Card/media/tag/CTA bounds inside viewport/card at six cells | New internal-bound assertions expose any overflow/clipping. |
| High | Focus ring/target remains visible and >=44px; no duplicate tab stop | Keyboard/geometry test fails on current two-link anatomy. |
| Medium | Shared inner card/theme/search/schema/filters/newsletter/redirect contracts unchanged | Regression suites must stay green; no expectation weakening. |

Focused red command:

```bash
pnpm exec playwright test tests/e2e/homepage.spec.ts tests/e2e/responsive-layout.spec.ts tests/e2e/cross-browser-shell.spec.ts --project=chromium
```

## Refactor / Implementation Steps

1. Add failing category tests first. Repair every unsafe-URL fixture with a valid category and assert its Zod issue path is `url`; keep separate otherwise-valid category-negative fixtures.
2. Add failing one-CTA/card-geometry/internal-bound assertions; retarget old selectors only after red proves intentional anatomy mismatch.
3. Add category/YAML/media token atomically; render category and reference heading icon; keep project heading non-interactive and CTA descriptive.
4. Align media/content split, 240px frame, 26px inset, tags, and flex CTA placement without fixed full-card height.
5. Add shared Playwright bounds helper only if it removes real duplication across multiple specs; otherwise keep local helper.
6. Capture reproducible evidence with a focused Playwright evidence spec using widths `320/768/1280`, storage-initialized `light/dark`, `document.fonts.ready`, decoded images, and reduced motion. With `FIDELITY_OUTPUT_DIR=plans/260714-1624-namethatui-fidelity-refinement/reports/visuals`, write `home-{width}-{theme}.png`; add `header/profile/projects-{1280}-{theme}.png` clips. The spec defaults to `testInfo.outputPath()` when the env var is absent so routine CI does not dirty the worktree.
7. Manually verify Tab/Shift+Tab, anchor placement, search/menu Escape/focus return, edge clicks, 200% reflow, alt text, and representative inner surfaces.
8. Update `docs/design-guidelines.md` and visual report; link every actual image and annotate intentional content/order/responsive deviations.
9. Run full release gates; fix regressions, never relax accepted public contracts.

## Tests After / Six-Cell Matrix

| Width/theme | Profile/preview | Project contract | Interaction/visual proof |
| --- | --- | --- | --- |
| 320 light/dark | One-column; all panels in bounds | One project column; card stacked; 240px frame | Mobile controls/menu/anchor/focus; full and clipped captures. |
| 768 light/dark | Centered profile; safe lower grid | One project column; 44/56 split when content-safe | Theme persistence; no hidden desktop tab stops; image/tag bounds. |
| 1280 light/dark | 720 hero, 360/flex dashboard, 24px gaps | Two columns; 44/56 card; 72px section rhythm | Authoritative demo comparison; one CTA; exact semantic themes. |

Additional checks: 640px reflow proxy for 200% zoom, reduced motion, intrinsic media, category text not color-only, meaningful metadata on muted/ink rather than faint.

Evidence capture command after focused E2E is green:

```bash
FIDELITY_OUTPUT_DIR=plans/260714-1624-namethatui-fidelity-refinement/reports/visuals \
  pnpm exec playwright test tests/e2e/visual-evidence.spec.ts --project=chromium
```

## Dependency Map

| Dependency | Reason | Gate |
| --- | --- | --- |
| Phase 3 atomic category/media contract | Card content/geometry | Project unit and token E2E before card green. |
| Phase 2 final dashboard/header | Whole-home bounds and screenshot hierarchy | Phase 2 regression gate. |
| Existing Pagefind/build hooks | Full build/search behavior | `pnpm build` and full E2E. |
| Launch plan | Fixture replacement/deploy remains external | This plan blocks launch; no deploy action here. |

## Regression Gate

Focused then broad:

```bash
pnpm exec vitest run tests/unit/projects-data.test.ts tests/unit/homepage-assets.test.ts tests/unit/content-schema.test.ts
pnpm exec playwright test tests/e2e/homepage.spec.ts tests/e2e/responsive-layout.spec.ts tests/e2e/shared-shell.spec.ts tests/e2e/design-system.spec.ts --project=chromium
pnpm lint
pnpm check
pnpm test
pnpm build
pnpm test:e2e
pnpm exec playwright test tests/e2e/cross-browser-shell.spec.ts --project=webkit
```

Do not claim automated WCAG conformance: no axe dependency is in scope. Record manual keyboard, contrast-role, anchor, reflow, and focus evidence explicitly.

## Todo

- [x] Observe and record Phase 3 red tests.
- [x] Implement project category/media token atomically; preserve URL-test specificity and record order.
- [x] Implement project heading/card fidelity and one-CTA contract.
- [x] Pass focused unit/E2E and six-cell convergence.
- [x] Complete controlled visual, keyboard, anchor, and 200% reflow report.
- [x] Update design guidelines from actual behavior.
- [x] Run full release gates and inspect generated/build artifacts.
- [x] Review diff for regressions, stale selectors, fabricated content, secrets, and plan/doc claim accuracy.
- [x] `$ak:git cp` checkpoint: `feat(projects): align cards and harden responsive fidelity`.

## Success Criteria

- [x] Project hierarchy materially matches the demo while content/order/links remain authoritative.
- [x] Six viewport/theme cells and shared behavior are proven by semantics, computed geometry, and reviewed visual evidence.
- [x] Full release gates pass; manual gaps are documented honestly; checkpoint is focused, secret-free, and pushed.

## Risk Assessment and Rollback

Single-CTA changes invalidate two existing E2E selectors; update only those intentional consumers and prove referral behavior remains covered. Project category/media contracts are owned by this same checkpoint. If broad gates fail, revert Phase 3 independently; Phase 2 remains valid and no unused required project field/token remains.

## Security Considerations

Preserve HTTPS validation, noopener, referral normalization, intrinsic local media, and trusted compile-time content. No raw HTML, remote font, runtime fetch, or new dependency enters scope.
