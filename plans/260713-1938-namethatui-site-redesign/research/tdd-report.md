---
title: "TDD research — NameThatUI redesign"
date: 2026-07-13
status: complete
---

# TDD Research — NameThatUI Redesign

## Baseline

`pnpm test`: 1 failed, 87 passed. `tests/unit/newsletter-handler.test.ts:47` expects legacy `/forms/.../subscribe`; `src/lib/newsletter/client-kit.ts:30-46` intentionally uses Kit v4 `https://api.kit.com/v4/subscribers` with `X-Kit-Api-Key` and `email_address`. Repair test URL/method/header/body assertions only.

## Coverage Gaps

- `playwright.config.ts:13-18` configures Desktop Chromium only.
- `tests/e2e/homepage.spec.ts:8-13` caps cards at five and checks newsletter presence only.
- `tests/e2e/pagefind-search.spec.ts:8,18` uses fixed 500ms waits.
- `src/layouts/base-layout.astro:29-33` follows OS when storage is empty, conflicting with approved light-first behavior.
- `src/components/search/search-trigger.astro:12` and `src/components/ui/theme-toggle.astro:13` use 36px controls, below accepted 44px targets.
- No mobile overflow, responsive grid, progressive enhancement, tab semantics, reduced-motion, or contrast contract exists.

## Scenario Matrix

| Priority | Contract | Evidence required |
|---|---|---|
| P0 | Green baseline | Kit v4 request contract; 88/88 unit tests |
| P0 | Light-first + dark persistence | Empty storage under dark OS stays light; stored dark applies before render; toggle/reload works |
| P0 | Exact semantic tokens | Computed light/dark colors, borders, radii, shadows, widths, motion |
| P0 | Demo homepage content | Current demo entries render with valid routes; no fabricated cards |
| P0 | Accessible progressive tabs | Selected state/count/filter/keyboard; all cards visible with JS disabled |
| P0 | Search integration | Both triggers and shortcut open one dialog; focus enters/returns; Escape works |
| P0 | Responsive safety | No overflow at 320px; 1/2/3 grid geometry; ≥44px controls |
| P0 | Newsletter preservation | Slot after grid; happy/error/honeypot unchanged |
| P1 | Shared shell | Sticky header, mobile nav, footer links/stacking, focus visibility |
| P1 | Inner surfaces | Article measure/TOC/progress/author and representative page landmarks preserved |
| P1 | Accessibility | Faint decorative only, reduced motion, keyboard-reachable controls |
| P1 | SEO/routes | Existing schema and route suites unchanged |
| P2 | Visual fidelity | Stable light/dark desktop/mobile screenshots after local fonts converge |

## Testing Rules

- Tests first in each phase: record RED, implement smallest coherent behavior, verify GREEN.
- Prefer role/name/data contracts and computed styles over Tailwind class assertions.
- Prefer locator readiness or `expect.poll` over fixed delays.
- Do not hardcode current post count; assert rendered counts and category relationships.
- Keep visual snapshots secondary to behavior; avoid dynamic year/Pagefind internals.
- Use scoped viewport contexts instead of doubling the full suite with a second Playwright project.
- Do not add axe or browser dependencies unless semantic/geometry checks prove insufficient.

## Regression Commands

1. Focused Vitest or Playwright spec for the phase.
2. `pnpm test` after shared contracts change.
3. `pnpm check && pnpm lint && pnpm build` before each production checkpoint.
4. `pnpm test:e2e` at final hardening.
5. Production smoke remains separate; it reaches deployed services.

## Unresolved Questions

None.
