---
phase: 4
title: "Homepage composition and filters"
status: complete
priority: P1
effort: "6h"
dependencies: [3]
---

# Phase 4: Homepage Composition and Filters

## Context Links

- [Approved homepage design](../260713-1932-namethatui-site-redesign-brainstorm/brainstorm-report.md#homepage)
- [Architecture research](./research/architecture-report.md)
- [TDD matrix](./research/tdd-report.md)
- `src/pages/index.astro`, `src/components/blog/post-card.astro`

## Overview

Deliver the reference-led homepage hero, real search affordance, category filter row, responsive dotted-gradient tiles, and newsletter-after-grid order using the current demo entries and progressive enhancement.

## Requirements

- Hero uses approved Vietnamese positioning, fluid display size, 720px measure, and accent punctuation.
- Hero search variant opens the same existing Pagefind dialog as header and shortcut.
- Server-render the current demo entries to exercise the redesign; do not fabricate more entries or cap at five. Do not describe demo entries as production editorial content.
- A named filter group contains mutually exclusive buttons, exactly one `aria-pressed="true"`, derived counts, and an `aria-live="polite"` result count; all demo content remains visible/navigable when JavaScript is disabled.
- Grid is 1/2/3 columns across 320/768/1280px and preserves DOM order.
- Tile variant derives routes/content from existing helpers and gradients from category.
- Newsletter remains functional and appears after the card grid.
- Homepage Website/Organization schemas remain unchanged.

## Demo Content Decision

Current three posts explicitly identify themselves as demo fixtures. User confirmed they are demo-only. Keep files unchanged and use them only to render/test the redesign on this feature branch. Do not create more fake posts or add schema/build-environment complexity. Real content replacement is a prerequisite for the separate launch plan, not this UI implementation.

## Architecture

- `index.astro`: content query, schemas, hero composition, `SearchTrigger variant="hero"`, newsletter placement.
- New `HomePostGrid`: named filter group, live result status, current demo-post grid, enhancement script.
- `PostCard variant="tile"`: deterministic category gradient/dot thumbnail, category-label chip, title link, route, description. Default/list behavior stays compatible; tagless posts remain deterministic.
- Filter buttons use `aria-pressed`, not a partial ARIA tab pattern; a shared grid is a filter result, not separate tabpanels. Exactly one button is pressed.

## File Inventory

| File | Action | Rough change | Test impact |
|---|---|---:|---|
| `src/pages/index.astro` | Modify | 45–80 lines | Hero/schema/order/content query |
| `src/components/blog/post-card.astro` | Modify | 45–90 lines | `list|tile` variant |
| `src/components/home/home-post-grid.astro` | Create | 100–170 lines | Filters/grid/progressive script |
| `tests/e2e/homepage.spec.ts` | Modify | 20–45 lines | Current demo content/newsletter order |
| `tests/e2e/homepage-filter.spec.ts` | Create | 90–150 lines | Counts/filter/keyboard/no-JS |
| `tests/e2e/responsive-layout.spec.ts` | Create | 80–130 lines | 1/2/3 geometry/overflow/touch |

Delete: none. Content/schema files: unchanged.

## Test Scenario Matrix

| Priority | Scenario | Expected |
|---|---|---|
| Critical | Initial HTML | Every current demo card and valid href present; no fabricated extra card |
| Critical | JavaScript disabled | Every card visible and navigable |
| Critical | Filter category/All | `aria-pressed`, counts, visibility, focusability, and status agree |
| Critical | Hero search | Opens singleton dialog and focuses input |
| Critical | 320/768/1280 | One/two/three columns; no overflow; stable order |
| Critical | Newsletter order | `[data-newsletter-slot]` follows grid and form behavior works |
| High | Keyboard filters | Tab/Enter/Space operate controls; visible focus |
| High | Screen reader filter context | Group has accessible name; live count announces each change |
| High | Both themes | Tile gradient, dot, chip, title, path, description legible |
| High | SEO | Existing schema scripts and page title/description retained |

## Function and Interface Checklist

- [x] `PostCard` default variant preserves all existing call sites.
- [x] `HomePostGrid` accepts `CollectionEntry<'blog'>[]` only.
- [x] `filterNonDraft`, `sortByDateDesc`, `postSlug`, `postUrl`, `categoryUrl` remain unchanged.
- [x] Existing `SearchTrigger` selector/variant contract reused.
- [x] Newsletter data attributes, field names, live region, and submit script unchanged.
- [x] Website/Organization schema inputs unchanged.
- [x] Chip is a deterministic human category label; no tag/chip schema addition.
- [x] Demo-only policy is documented; content/schema files stay unchanged.

## Dependency Map

Depends on Phase 3 shell/search variants. Blocks Phase 5 responsive and representative-page convergence.

## Tests Before

1. Encode the approved demo-only policy without modifying demo content/schema.
2. Rewrite homepage test around rendered demo content and newsletter order; capture RED.
3. Add failing filter tests for named group, one pressed button, counts, live announcement, visibility, keyboard, and no-JS baseline.
4. Add failing responsive grid/no-overflow geometry at target viewports.
5. Run existing Pagefind/newsletter/schema specs to lock current business behavior.

## Refactor

Implement hero and home grid. Add only one new production boundary. Extend `PostCard` via a backwards-compatible variant. Keep every current demo post in server HTML and make filtering optional enhancement.

## Tests After

1. `pnpm exec playwright test tests/e2e/homepage.spec.ts tests/e2e/homepage-filter.spec.ts tests/e2e/responsive-layout.spec.ts`
2. Run Pagefind and newsletter-flow specs.
3. Run SEO/build-artifact homepage-relevant specs.
4. `pnpm test && pnpm check && pnpm lint && pnpm build`

## Implementation Steps

1. Write failing content/filter/responsive/order tests.
2. Keep demo files unchanged, remove five-post slice, and render all current sorted demo entries.
3. Compose hero and reuse real search trigger.
4. Create `HomePostGrid` with filter controls and progressive script.
5. Add backwards-compatible tile card variant.
6. Move newsletter section after grid without touching form behavior.
7. Verify no-JS, both themes, mobile/tablet/desktop, SEO, and integrations.
8. Stage only the Phase 4 inventory; review staged names/stat/diff/check/secrets, then checkpoint with `ak:git cp`.

## Todo

- [x] Add failing homepage/filter/responsive tests.
- [x] Render existing demo content and reference hero/search.
- [x] Apply demo-only policy without fabricated replacements or content edits.
- [x] Implement progressive filters and tile cards.
- [x] Preserve newsletter and schema contracts.
- [x] Pass focused and broad gates.
- [x] Commit and push homepage checkpoint.

## Success Criteria

- [x] Homepage hierarchy visibly matches NameThatUI reference.
- [x] All current demo posts render without JavaScript and filters work with it.
- [x] Both search affordances and shortcut open one dialog.
- [x] Grid is 1/2/3 columns with no 320px overflow.
- [x] Newsletter remains after grid and functional.
- [x] No additional fake content, demo-content edit, route, schema, or backend change exists.

## Regression Gate

Homepage/filter/responsive/Pagefind/newsletter specs, unit, check, lint, and build must exit 0.

## Risk Assessment

- Hiding cards can leave hidden links focusable. Use native `hidden` or equivalent state proven by keyboard test.
- Hardcoded filters can drift. Categories are currently a closed three-value schema; labels/counts derive from rendered demo posts.
- Three demo entries will not match the six-card concept. Content truth outranks artificial symmetry; create no fillers.

## Security Considerations

Filter logic reads trusted build-time category attributes only. No HTML injection or network request added.

## Unresolved Questions

None.
