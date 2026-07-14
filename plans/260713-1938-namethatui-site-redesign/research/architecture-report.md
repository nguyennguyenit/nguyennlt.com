---
title: "Architecture research — NameThatUI redesign"
date: 2026-07-13
status: complete
---

# Architecture Research — NameThatUI Redesign

## Summary

Implement as five sequential TDD phases. Reuse existing Astro boundaries. Add one focused production component, `src/components/home/home-post-grid.astro`; add variants to `SearchTrigger` and `PostCard`. No route, schema, content, dependency, or backend changes.

## Evidence

- `src/layouts/base-layout.astro:2-5,27-45` owns global CSS, theme bootstrap, header/footer, and main shell.
- `src/styles/tokens.css:7-39` is the CSS-first Tailwind token source but lacks reference border tiers, elevation, radii, faint, chip, dot, layout, and motion roles.
- `src/styles/global.css:12-20` currently makes light an override of dark defaults; approved light-first is cleaner as root/light tokens plus `.dark` overrides.
- `src/styles/typography.css:8-31` introduces serif body behavior that conflicts with approved sans/mono direction.
- `src/components/layout/header.astro:5-54` already contains routes, mobile `<details>`, search, and theme controls; restyle rather than replace behavior.
- `src/components/search/search-dialog.astro:8-114` already implements one Pagefind dialog, delegated triggers, and `Cmd/Ctrl+K`.
- `src/components/ui/theme-toggle.astro:31-57` already persists `theme` and synchronizes `aria-pressed` across copies.
- `src/pages/index.astro:20-65` already owns content query, schemas, hero, newsletter, and post list; compose around these contracts.
- `src/components/blog/post-card.astro:1-40` and `post-list.astro:1-21` are shared by home/category/tag flows; a `list|tile` variant avoids duplicate content mapping.
- `src/layouts/blog-layout.astro:86-118` preserves the 680px article measure and TOC interaction.

## Minimal Change Set

1. Correct stale Kit v4 test only; no runtime newsletter edit.
2. Establish semantic tokens, local fonts, and light-first/dark persistence.
3. Restyle shared shell/search/theme controls while preserving selectors and behavior.
4. Compose reference homepage from existing demo entries with progressive category filtering; create no filler content.
5. Align inner surfaces, then harden responsive/a11y/fidelity and run full gates.

Deferred: axe dependency, cross-browser CI expansion, CMS, new posts, visual asset pipeline, route/IA changes.

## Component Strategy

| Concern | Decision | Rationale |
|---|---|---|
| Tokens | Expand existing CSS variables | One source; Tailwind v4-native |
| Theme | Root light + `.dark` overrides; keep `theme` key | Prevent OS fallback conflict and preserve public contract |
| Header/footer | Modify existing components | Preserve routes and mobile semantics |
| Search | `SearchTrigger` `compact|hero` variant | Both affordances target existing singleton dialog |
| Post cards | `PostCard` `list|tile` variant | Shared route/content logic, distinct visual contexts |
| Homepage orchestration | New `home-post-grid.astro` | Own tabs/filter enhancement without bloating page or generic card |
| Inner pages | Restyle existing layouts/components | No duplicate shell abstraction unless repetition survives implementation |

## Phase Dependency Map

`Baseline → Foundation/theme → Shell/search → Homepage → Inner surfaces/hardening`

Every phase produces a green checkpoint and may be committed/pushed independently.

## Cross-Plan Impact

The redesign blocks `plans/20260422-phase1-astro-rebuild-implementation`: its pending launch work depends on final CI, Lighthouse, keyboard, and both-theme checks. New plan should `blocks` the older plan; older plan should reference this redesign in `blockedBy`.

## Risks

- Broad restyle touches repeated page utilities. Mitigate with shared token/component work first and representative inner-page tests.
- Reference is desktop-only and semantically fake. Mitigate with explicit mobile and keyboard contracts before implementation.
- Faint colors fail normal-text AA. Restrict to decorative roles.
- Visual snapshots before deterministic local fonts become flaky. Keep screenshots late and behavioral tests primary.
- Avoid creating a page-shell abstraction prematurely; use existing layouts and extract only after demonstrated repetition.

## Unresolved Questions

None.
