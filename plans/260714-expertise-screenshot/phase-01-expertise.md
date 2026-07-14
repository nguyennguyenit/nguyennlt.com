---
phase: 1
title: 'Match Expertise Screenshot'
status: completed
priority: P2
effort: '1h'
dependencies: []
---

# Phase 01: Match Expertise Screenshot

## Context Links

- Target component: `src/components/home/profile-dashboard.astro`
- Author data: `src/lib/authors.ts`
- Existing tokens: `src/styles/tokens.css`
- Homepage coverage: `tests/e2e/homepage.spec.ts`
- Author data coverage: `tests/unit/authors.test.ts`

## Overview

Update the existing expertise/topics panel in place. Keep the panel boundary, data flow, responsive parent layout, and topics section; refine only the expertise heading and chips to match the screenshot.

## Requirements

- Functional:
  - Replace the current expertise array with `['Facebook Ads', 'Google Ads', 'Tiktok Ads', 'AI & Automation', 'Vibe Coding']` in that order.
  - Make “Chuyên môn” the panel's semantic `h2`; keep “Chủ đề chính” as its subordinate `h3`.
  - Place a compact inline code/brackets SVG before “Chuyên môn”; use the existing accent color and `aria-hidden="true"` because the adjacent heading text supplies the accessible name.
  - Preserve `author.topics` values, rendering order, and list markup below the expertise chips.
- Non-functional:
  - Reuse existing `--color-accent`, chip/card borders/backgrounds, radii, `--font-mono`, and spacing utilities. Do not add tokens, dependencies, or external assets.
  - Keep the chip list as a wrapping flex list. Verify long labels wrap onto later rows without clipping or horizontal page overflow at mobile width.
  - Retain light/dark theme compatibility through semantic tokens.

## Architecture

`getAuthor()` remains the single source of expertise labels. `profile-dashboard.astro` maps the array to semantic list items as today; only heading structure, decorative inline icon, and compact chip presentation change. The existing `author.topics` path remains untouched.

## Related Code Files

- Modify: `src/lib/authors.ts` — replace the approved expertise labels and order.
- Modify: `src/components/home/profile-dashboard.astro` — update heading hierarchy/icon and screenshot-aligned chip styling while preserving topics.
- Modify: `tests/unit/authors.test.ts` — assert the exact five-value expertise contract.
- Modify: `tests/e2e/homepage.spec.ts` — assert semantic headings, chip count/order, hidden icon, preserved topics, and responsive wrapping/no overflow.
- Reference only: `src/styles/tokens.css` — reuse existing tokens; do not add new ones unless an implementation constraint is demonstrated.

## Implementation Steps

1. Update the author fixture's `expertise` array to the five approved labels in exact display order; leave its Zod schema and `topics` unchanged.
2. In the existing `data-expertise-topics` section, remove the redundant combined “Chuyên môn & chủ đề” title and uppercase expertise subheading. Render one `h2` labeled “Chuyên môn” with an inline decorative code/brackets icon colored by `--color-accent`.
3. Keep the expertise items as a semantic `ul`/`li` collection. Tune only existing utility classes needed for the screenshot's compact monospace chips, subtle border/background, rounded corners, close row/column gaps, and natural flex wrapping.
4. Keep “Chủ đề chính” immediately below as an `h3`, with the existing topics list and copy unchanged.
5. Update focused tests: exact expertise array in Vitest; E2E assertions scoped to `data-expertise-topics` for the `h2`, `h3`, five ordered list items, accessibility-hidden SVG, and retained “Technical SEO” topic.
6. Run `pnpm vitest run tests/unit/authors.test.ts`, then the focused homepage Playwright test. Broaden to the project lint/type/build gate only if the touched Astro markup exposes a shared contract failure.
7. Visually inspect the block at a narrow mobile viewport and a desktop viewport in both light and dark themes. Confirm the first three chips can occupy the first row when space permits, remaining chips wrap naturally, and neither the section nor page scrolls horizontally.

## Success Criteria

- [x] “Chuyên môn” is the section heading and has one small cobalt code/brackets icon hidden from assistive technology.
- [x] Five chips render once and in the exact approved order.
- [x] Typography, colors, border, radius, background, and shadow use existing design tokens/utilities.
- [x] Chip rows wrap cleanly at mobile and desktop widths with no overflow.
- [x] “Chủ đề chính” and all current topic entries remain unchanged below.
- [x] Focused Vitest and Playwright checks pass.
- [x] Light/dark mobile and desktop visual verification shows no regression to the adjacent featured-post panel.

## Risk Assessment

- Heading changes can break existing role-based E2E selectors. Update assertions to the intended hierarchy rather than preserving the obsolete combined title.
- Chip widths vary by font rendering and viewport. Assert exact content/order and absence of overflow; use visual verification for screenshot fidelity instead of brittle pixel coordinates.
- Avoid selecting every `li` in the panel because topic items share the section. Scope chip assertions to the expertise list (add a stable data hook only if existing structure cannot isolate it clearly).

## Rollback

Revert the four scoped source/test edits. No schema, migration, generated asset, dependency, or token cleanup is required.
