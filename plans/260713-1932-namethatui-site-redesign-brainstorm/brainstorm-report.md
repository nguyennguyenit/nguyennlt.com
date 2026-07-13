---
title: "Brainstorm — NameThatUI site redesign"
date: 2026-07-13
status: approved
source: "nguyennlt NameThatUI Style.dc.html"
next: "/ak:plan --deep --tdd"
---

# Brainstorm Report — NameThatUI Site Redesign

## Summary

Restyle all `nguyennlt.com` surfaces using the supplied NameThatUI reference. Homepage follows its search-led card-grid composition. Inner pages adopt the same tokens, typography, shell, controls, and card language while preserving readable article width and existing product contracts.

Approved direction: blue accent, sans/mono typography, light-first, complete dark mode, responsive and accessible production behavior, newsletter retained below homepage grid. Existing sample posts are demo-only inputs for redesign rendering/tests; create no fabricated replacements.

## Requirements

### Expected output

- Site-wide NameThatUI design system in Astro 6 + Tailwind v4.
- Homepage with sticky header, editorial hero, two functional search affordances, category tabs, responsive post-card grid, and newsletter section.
- Inner pages and shared components visually aligned without route, schema, content, or integration changes.
- Light and dark palettes; first visit light; user choice persisted.

### Acceptance criteria

- Reference palette, spacing, geometry, radii, elevation, dotted gradients, and motion represented by semantic CSS tokens.
- Light accent `#2563EB`; dark accent `#4C8DFF`; dark surface system remains complete and legible.
- Be Vietnam Pro/sans for body and display; mono for paths, metadata, badges, and keyboard hints; no serif UI/body styling.
- Desktop shell targets 1240px; homepage grid responds 1/2/3 columns without horizontal overflow at 320px.
- Both search affordances open the existing Pagefind dialog; `Cmd/Ctrl+K` remains functional.
- Filters expose accessible selected state and operate on the existing demo entries by category.
- All cards are semantic links/articles and use existing routes and content entries.
- Newsletter remains present on homepage and its submit behavior is unchanged.
- Theme toggle, focus visibility, reduced motion, keyboard navigation, SEO/schema, routes, and existing business behavior do not regress.
- Unit, Astro check, lint, build, and relevant Playwright suites pass.

### Scope boundary

Out of scope:

- Route or information-architecture changes.
- New/fabricated posts, demo-content edits, CMS, sidebar system, content-schema changes.
- Newsletter backend, Pagefind indexing, SEO schema, OG generation, deployment architecture changes.
- Literal reproduction of inaccessible or non-responsive markup from the design-concept file.

### Non-negotiable constraints

- Astro static-first architecture, TypeScript strict, Tailwind v4 CSS-first tokens.
- Preserve current DOM/data contracts used by theme, search, newsletter, Pagefind, reading progress, and tests unless an accepted test update reflects intentional UI semantics.
- Local/system font delivery; no runtime Google Fonts dependency.
- WCAG-conscious contrast, semantic controls, visible focus, reduced-motion support, and 44px touch targets.
- Preserve user-owned untracked files and unrelated changes.

### Touchpoints

- `src/styles/{tokens,global,typography}.css`
- `src/layouts/{base-layout,blog-layout}.astro`
- `src/components/layout/**`, `src/components/ui/**`
- `src/components/blog/**`, `src/components/search/**`
- `src/components/newsletter/newsletter-signup.astro`
- Homepage and repeated page shells under `src/pages/**`
- Restyle-sensitive Playwright specs and any focused design-contract tests.

## Reference Tokens

| Role | Light | Dark |
|---|---|---|
| Accent | `#2563EB` | `#4C8DFF` |
| Background | `#FAFAFA` | `#0E0E10` |
| Header | `rgba(250,250,250,.9)` | `rgba(14,14,16,.9)` |
| Line | `#ECECEA` | `#222226` |
| Strong line | `#E5E5E3` | `#2A2A2E` |
| Ink | `#111111` | `#F2F2F3` |
| Muted | `#6B6B70` | `#9A9A9E` |
| Faint | `#9CA0A8` | `#6E6E76` |
| Card | `#FFFFFF` | `#17171A` |
| Keyboard background | `#F4F4F2` | `#232327` |
| Chip background | `#FFFFFF` | `#232327` |
| Chip line | `#E5E5E3` | `#333338` |
| Hover line | `#D5D5D3` | `#3A3A40` |
| Dot | `rgba(17,17,17,.07)` | `rgba(255,255,255,.06)` |

Reference geometry: 1240px shell, 720px hero, 560px hero search, 56px header, 190px tile, 28px grid gap, 96px primary vertical rhythm, radii 5/6/8/12/14/pill, 120ms control motion, 200ms theme motion.

The reference faint colors fail AA for normal text. Keep exact faint values for decorative/icon use only; use muted or stronger tokens for meaningful text.

## Evaluated Approaches

### 1. Site-wide production-grade adaptation — approved

Recreate the reference design language through semantic tokens and real components. Keep exact visual character at desktop while designing missing responsive and accessibility states.

Pros: coherent system, highest useful fidelity, preserves actual features. Cons: broad touch surface, needs disciplined regression coverage.

### 2. Homepage clone with lightly skinned inner pages

Pros: faster initial visual match. Cons: two competing systems, visible discontinuity, future duplication. Rejected.

### 3. Token-only reskin

Pros: smallest diff. Cons: misses search-led layout, tabs, thumbnail language, geometry, and interaction character. Rejected.

## Approved Design

### Foundation

- Light is initial state when no preference exists; dark remains first-class and persisted under the existing `theme` key.
- Expand tokens for two border tiers, faint/decorative content, controls, dot pattern, category gradients, radii, shadows, motion, and layout widths.
- Self-host existing Be Vietnam Pro assets. Use system sans/mono fallbacks; avoid external font requests and layout shift.

### Shared shell

- 56px sticky translucent header with blur fallback, semantic wordmark link, `blog` badge, taxonomy navigation, compact search trigger, and theme toggle.
- Desktop content width 1240px with 24px gutters; narrow gutters on mobile.
- Mobile retains a semantic collapsible navigation. Controls meet 44px touch targets even when icons remain visually 14px.
- Footer uses the reference divider/mono treatment while preserving current legal and social links.

### Homepage

- Centered 720px hero with `clamp()` display scale and accent punctuation.
- Large search trigger opens the same real search dialog as the header control.
- Category tabs filter existing post entries. All posts remain server-rendered; JavaScript only enhances visibility and state.
- Cards use deterministic category gradients and dot texture, a content-derived chip, title, route, and description. Do not fabricate posts to match the six-card mockup.
- Newsletter follows the grid as a separate visual section.

### Inner surfaces

- Apply the same sans/mono, color, border, control, card, and elevation system.
- Preserve 680px article measure, TOC, metadata, author card, reading progress, and semantic hierarchy.
- Align legal, contact, about, projects, newsletter, tag, pillar, and preview pages through shared shell patterns without changing their content purpose.

## Red-Team Findings and Amendments

### Critical

- Reference uses fake search, navigation, cards, and tabs. Production implementation must use anchors/buttons/dialog behavior and work with keyboard and assistive technology.
- Reference has no responsive states. Define and test one/two/three-column grid, mobile navigation, fluid hero type, stacked footer, and 320px no-overflow contract.
- Reference faint text contrast is insufficient. Restrict it to non-essential decoration and promote meaningful copy to muted.

### Important

- Preserve all existing route, schema, Pagefind, theme, newsletter, and reading-progress contracts.
- Treat declared reference widths as intended border-box outer widths, not its accidental content-box sizing.
- Avoid external Google font dependency. Existing local font files cover primary Vietnamese typography; fallbacks cover other roles.
- Keep tabs progressive: server-render every card, then filter client-side.
- Repair the stale Kit v4 unit-test assertion as an isolated baseline test correction before judging UI TDD results.

### Minor

- Keep dark category gradients restrained and verify chip/ink contrast.
- Retain reduced-motion behavior even though the reference omits it.
- Add backdrop-filter fallback and decorative SVG hiding.

## TDD Contract

1. Establish green baseline; isolate the stale newsletter endpoint assertion.
2. Add failing tests for light-first/dark persistence and semantic token values.
3. Add failing homepage structure and real-content mapping tests.
4. Add failing tab-filter, search-trigger, keyboard, and accessible-state tests.
5. Add failing mobile layout/no-overflow and touch-target tests.
6. Implement smallest coherent layer per checkpoint, then run focused and broader suites.
7. Finish with lint, Astro check, unit, build, full Playwright, and code review.

## Success Metrics

- Visual hierarchy and desktop geometry clearly match the supplied reference.
- Both themes render coherent card, control, chip, border, shadow, and text states.
- Homepage works with current demo entries and graceful JavaScript failure; real content replacement remains a launch prerequisite.
- Mobile layout remains usable from 320px through desktop.
- No regressions in content, SEO, search, newsletter, or theme behavior.
- Automated verification passes with no hidden baseline failures.

## Next Steps

1. Create `$ak:plan --deep --tdd` using this report.
2. Run plan red-team and validation gates.
3. Audit the final plan requirement-by-requirement; patch all valid findings.
4. Execute with `$ak:cook --tdd`, checkpoint commit/push each completed part.
5. Run `$ak:code-review`, remediate findings, then final verification.

## Unresolved Questions

None.
