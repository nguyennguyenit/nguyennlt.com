---
date: 2026-07-15
topic: featured-project-card-fidelity-fix
status: completed
---

# Featured Project Card Fidelity Fix

## Context

The featured-project cards were functionally correct after `ab3b3bc`, but their visual anatomy still diverged from the approved reference. The root cause was local: project technology labels reused the shared interactive `Tag`, whose 44px minimum target came from the shell accessibility work in `7d3264e`, even though these labels are non-interactive. Existing tests covered data, links, responsive columns, and image loading, but did not lock the card's crop, inset, compact chips, CTA treatment, or effective hit area.

## What happened

- Replaced only the project-card use of `Tag` with compact, non-interactive monospace chips; the shared `Tag` component and its 44px contract remain unchanged for other consumers.
- Reworked the media treatment to use an 18px inset, rounded cropped image, and `object-cover`, then tightened category, type, spacing, divider, and heading-icon details to match the reference.
- Made CTA copy and icon depend on destination: GitHub uses `View Code`; other HTTPS destinations use `View Project`. Existing project URLs, referral parameter, `target`, and `rel` behavior were preserved.
- The first attempt to satisfy card height failed because it constrained the outer card while oversized internal controls still dictated the layout. Correcting the non-interactive chip contract reduced the card naturally without masking the cause.
- Expanded fidelity tests to assert crop mode, media inset, chip geometry, category color, CTA labels/icons, and compact card height. The CTA's visible text stays compact while a pseudo-element supplies at least a 44px effective target; Playwright also performs a real pointer click above the visible text to prove that expanded area is active.

## Reflection

A shared component is not automatically the right semantic primitive. Reusing an interactive-size chip for passive metadata created visual drift and made a height-only fix brittle. Geometry assertions caught the mismatch, but the real-click check was necessary to distinguish a calculated CSS area from an actually usable pointer target. Fidelity tests should cover the few structural details that define the reference, not only content and route contracts.

## Decisions

- Keep the fix local to `project-card.astro`; do not weaken or fork the shared `Tag` contract.
- Preserve all approved project data and destinations.
- Separate compact visual CTA chrome from its accessible interaction area.
- Document the project-specific chip and CTA rules in `docs/design-guidelines.md` and enforce them through browser tests.

## Next

No follow-up implementation is required. Final evidence passed: 118 unit tests; 107 E2E tests with 22 production-only cases skipped by the existing guard; lint, Astro check, and production build; and reviewed 320px/1280px captures in both light and dark themes. AgentWiki publication was skipped because no existing CLI, script, or MCP integration was available.
