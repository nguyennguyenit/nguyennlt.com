---
phase: 2
title: "Design tokens and header"
status: pending
priority: P1
effort: "3h"
dependencies: [1]
---

# Phase 2: Design Tokens and Header

## Context Links

- [Plan](./plan.md)
- [Approved reference delta](../260713-2248-home-profile-projects-brainstorm/brainstorm-report.md#extracted-design-delta)
- `src/styles/tokens.css`
- `src/components/layout/header.astro`

## Overview

Add the approved panel/depth tokens in both themes, then adapt the shared header wordmark/navigation/search proportions while retaining all established search, theme, mobile, focus, and sticky-shell behavior.

## Requirements

### Functional

- Desktop/mobile navigation order: AI, SEO, Digital Marketing, Contact.
- About and Projects are absent; route files remain until Phase 4.
- Header search opens the existing singleton dialog; keyboard shortcut/opener focus remain correct.
- Mobile disclosure Escape closes and restores summary focus.

### Non-Functional

- Header remains sticky, translucent, 56px, overflow-free at 320px, and 44px controls.
- New radius/shadows are semantic light/dark tokens; no component color/shadow literals.
- Reduced motion continues to collapse nonessential transitions.

## Architecture

Extend `tokens.css` with `--radius-panel`, `--shadow-tile`, `--shadow-search`, and `--shadow-chip`, overriding only shadow values in `html.dark`. Keep the shared nav array as the single desktop/mobile source. Adjust markup/classes inside `Header` and compact `SearchTrigger`; do not duplicate search dialogs or theme scripts.

## File Inventory

| File | Action | Rough change | Test impact |
|---|---|---:|---|
| `src/styles/tokens.css` | Modify | 12–20 lines | Token values in both themes |
| `src/components/layout/header.astro` | Modify | 20–45 lines | Navigation/wordmark/layout/shell |
| `src/components/search/search-trigger.astro` | Modify | 5–15 lines | Reference compact search width/copy |
| `tests/e2e/design-system.spec.ts` | Modify | 20–35 lines | Radius and depth tokens/consumer |
| `tests/e2e/shared-shell.spec.ts` | Modify | 25–45 lines | Approved nav order/absence/mobile |
| `tests/e2e/cross-browser-shell.spec.ts` | Modify | 5–20 lines | WebKit shell preservation |

## Function and Interface Checklist

- [x] `nav` array: four approved routes, shared by both navigation regions.
- [x] `[data-search-trigger]`: repeatable trigger, singleton dialog IDs unchanged.
- [x] `window.__mobileMenuInit`: init-once behavior retained.
- [x] Theme toggle storage key and `aria-pressed` contract unchanged.
- [x] New custom properties serialize consistently in light and dark.

## Test Scenario Matrix

| Priority | Scenario | Expected evidence |
|---|---|---|
| Critical | Desktop/mobile nav exact routes/order | Role-scoped links; About/Projects absent |
| Critical | Search/theme/mobile behavior | Dialog singleton, focus restore, persisted toggle, Escape restore |
| High | New token themes | Exact custom-property values and representative consumer |
| High | 320px open menu/header | No overflow; all visible controls ≥44px |
| Medium | Wordmark styling | Home link remains semantically named despite split accent spans |
| Medium | Reduced motion | New/old transition durations collapse |

## Tests Before

1. Extend token tests for 20px panel and six light/dark shadow values; observe red.
2. Update shell expectations to four approved links and add absence/order assertions in both nav regions; observe red against current six-link header.
3. Retain existing sticky/search/theme/focus/touch assertions unchanged.

## Refactor

1. Add tokens and theme overrides.
2. Restyle wordmark/search/header distribution from the reference.
3. Remove only About/Projects nav entries; keep Contact.
4. Avoid changing search/theme scripts unless a focused failing behavior proves necessary.

## Tests After

1. `pnpm exec playwright test tests/e2e/design-system.spec.ts --project=chromium`.
2. `pnpm exec playwright test tests/e2e/shared-shell.spec.ts tests/e2e/cross-browser-shell.spec.ts`.
3. `pnpm exec playwright test tests/e2e/pagefind-search.spec.ts tests/e2e/theme-toggle.spec.ts tests/e2e/theme-toggle-persist.spec.ts --project=chromium`.
4. Regression gate: `pnpm lint && pnpm check && pnpm test && pnpm build`.

## Implementation Steps

1. Write/observe red token/header tests.
2. Implement semantic tokens.
3. Adapt shared header and compact trigger.
4. Run Chromium/WebKit focused suites and broad regression gate.
5. Inspect/stage Phase 2 allowlist only; secret review.
6. `$ak:git cp` checkpoint: `feat(header): adopt updated NameThatUI shell`.

## Todo

- [x] Write failing token/theme assertions.
- [x] Write failing approved-navigation assertions.
- [x] Implement tokens and header adaptation.
- [x] Pass shell/search/theme regression suites.
- [x] Commit and push Phase 2 only.

## Success Criteria

- [x] Approved token values resolve in both themes.
- [x] Header matches approved information architecture and preserves every shell interaction contract.
- [x] Focused WebKit shell pass remains green.

## Dependency Map

Depends on Phase 1 only for a green shared baseline. Blocks homepage panels in Phase 3; no Phase 3 file overlaps.

## Risk Assessment

| Risk | Impact | Mitigation |
|---|---|---|
| Split wordmark loses accessible name | Home navigation regression | Give link stable accessible name; role assertion |
| Wider search crowds header | Overflow at intermediate widths | Show wide search only at content-safe desktop breakpoint; open-menu 320 test |
| Test overfits CSS serialization | Browser brittleness | Assert custom property plus one consumer; normalize whitespace |

## Rollback Notes

Revert Phase 2 checkpoint. Phase 1 data/media remains inert and safe.
