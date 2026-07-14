---
type: brainstorm
title: "NameThatUI visual-fidelity refinement"
date: 2026-07-14
status: approved
source: "nguyennlt NameThatUI Style.dc.html"
decision: "visual fidelity with verified content"
next: "red-team brainstorm"
---

# Brainstorm: NameThatUI Visual-Fidelity Refinement

## Summary

Refine the implemented Astro homepage until its composition and visual rhythm closely follow the supplied NameThatUI demo. Treat the demo as authority for visual tokens, geometry, panel hierarchy, and interaction character. Treat typed repository content as authority for identity, claims, social links, projects, routes, and posts.

Approved direction: reproduce the reference structure with production Astro components; do not copy fake handlers or unverified demo content. Preserve the completed site-wide NameThatUI system, retired `/about` and `/projects` routes, search, theme, newsletter, SEO, responsive, and accessibility behavior.

## Requirements

### Expected Output

- Complete semantic extraction of reference color, typography, spacing, size, radius, shadow, motion, and responsive tokens.
- Homepage hero matching the reference hierarchy: mono positioning line, two-line display heading, profile/dashboard composition, and 72px section rhythm.
- Dashboard right column matching the reference: introduction panel above a combined expertise/topics panel and a featured-post preview backed by the existing content collection.
- Featured-project section matching the reference card anatomy: icon heading, category chip, contained 240px media frame, description, technology chips, and external CTA.
- Existing post filters/grid, newsletter, header, footer, article pages, themes, and integrations retained unless a verified reference delta explicitly applies.
- Automated and visual evidence at 320px, 768px, and 1280px in light and dark.

### Acceptance Criteria

- Reference semantic palette remains exact: light accent `#2563EB`, dark accent `#4C8DFF`, and every listed light/dark surface, line, ink, muted, faint, chip, dot, hover, and depth value maps to a semantic token.
- Reference geometry is represented without inline duplication: 1240px shell, 720px hero measure, 56px header, 360px profile column, 24px panel gaps, 72px primary section rhythm, 240px project media frame, and 20px panel radius.
- Hero uses typed, structured, verified author positioning copy arranged into the reference two-level composition; `bio` remains stable for schema/meta consumers and no punctuation-based string splitting is used.
- Profile card retains Nguyễn Lê Thái Nguyên, Nguyễn NLT, approved portrait, GitHub, LinkedIn, and Contact CTA; it does not show the demo's unverified availability/location/Facebook/Substack content.
- `Giới thiệu` in the header links to the homepage profile section. Contact remains reachable through the profile CTA and footer.
- Introduction is a single concise panel that preserves the existing verified introduction and highlight claims. Expertise and topics share one lower panel. The other lower panel renders an existing collection entry chosen deterministically.
- Featured selection uses sorted non-drafts, preferring the first `featured` entry and otherwise the first entry; stable input order resolves tied dates. Empty collections omit the panel without placeholder content.
- Featured-post card is one semantic link and uses collection-backed title/path/summary/category/date. It does not invent read time or hardcode a specific fixture.
- Four approved projects remain in repository-authoritative GoClaw, MultiClaude, Sapo MCP, Pancake MCP order and retain safe HTTPS/referral behavior. Their card layout, media containment, explicit validated category/technology metadata, and single external CTA align with the demo. The order difference from the demo is intentional under the selected content-authority rule.
- No fixed reference column causes overflow. Profile and project grids stack at content-safe breakpoints and remain usable at 320px.
- Exact faint colors remain decorative only; meaningful text continues using accessible ink/muted roles.
- Search, `Cmd/Ctrl+K`, theme persistence, post filtering, newsletter behavior, JSON-LD, redirects, sitemap, Pagefind, and article rendering do not regress.
- Focused red/green tests precede implementation. Lint, Astro check, unit tests, production build, full Playwright, and representative visual review pass.

### Scope Boundary

Out of scope:

- Literal import of inline demo HTML, `support.js`, fake `DCLogic` handlers, or placeholder image slots.
- Unverified availability, location, identity, social accounts, expertise, project metrics, or editorial claims.
- Reintroducing `/about` or `/projects`, changing the redirect strategy, or adding new routes.
- New blog posts, CMS, newsletter/backend, Pagefind architecture, deployment, or broad SEO changes.
- Rebuilding already-aligned inner pages without measured reference evidence.
- Screenshot-baseline tests as the only proof of semantic or responsive correctness.

### Non-Negotiable Constraints

- Astro 6 static-first, strict TypeScript, Tailwind v4 CSS-first semantic tokens.
- Demo owns presentation; typed repo data owns factual content.
- First visit remains light; persisted dark mode remains complete.
- Self-hosted Be Vietnam Pro and system mono only; no runtime Google Fonts dependency.
- Semantic controls/links, visible focus, reduced motion, useful alt text, safe external links, and 44px standalone touch targets.
- Preserve public integration contracts and unrelated user-owned worktree files.
- TDD implementation uses focused conventional checkpoint commits after each independently green part.

### Touchpoints

- `src/styles/tokens.css`
- `docs/design-guidelines.md`
- `src/lib/authors.ts`
- `src/lib/projects.ts`
- `src/lib/posts.ts`
- `src/pages/index.astro`
- `src/components/home/profile-dashboard.astro`
- `src/components/projects/{featured-project-grid,project-card}.astro`
- `src/components/layout/header.astro`
- `src/components/home/home-post-grid.astro` only if section rhythm/heading needs reference alignment
- Focused author/project/token/homepage/responsive/shared-shell tests

## Extracted Design Tokens

### Semantic Color and Depth

| Role | Light | Dark |
| --- | --- | --- |
| Accent | `#2563EB` | `#4C8DFF` |
| Page background | `#FAFAFA` | `#0E0E10` |
| Header | `rgb(250 250 250 / 90%)` | `rgb(14 14 16 / 90%)` |
| Line | `#ECECEA` | `#222226` |
| Strong line | `#E5E5E3` | `#2A2A2E` |
| Ink | `#111111` | `#F2F2F3` |
| Muted | `#6B6B70` | `#9A9A9E` |
| Faint/decorative | `#9CA0A8` | `#6E6E76` |
| Card | `#FFFFFF` | `#17171A` |
| Keyboard background | `#F4F4F2` | `#232327` |
| Chip | `#FFFFFF` | `#232327` |
| Chip line | `#E5E5E3` | `#333338` |
| Hover line | `#D5D5D3` | `#3A3A40` |
| Dot texture | `rgb(17 17 17 / 7%)` | `rgb(255 255 255 / 6%)` |
| Tile shadow | `0 6px 20px rgb(0 0 0 / 6%)` | `0 6px 20px rgb(0 0 0 / 35%)` |
| Search/panel shadow | `0 1px 3px rgb(0 0 0 / 5%), 0 8px 24px rgb(0 0 0 / 4%)` | `0 1px 3px rgb(0 0 0 / 40%), 0 8px 24px rgb(0 0 0 / 30%)` |
| Chip shadow | `0 1px 2px rgb(0 0 0 / 6%), 0 4px 12px rgb(0 0 0 / 5%)` | `0 1px 2px rgb(0 0 0 / 40%), 0 4px 12px rgb(0 0 0 / 30%)` |

### Typography

| Role | Reference contract |
| --- | --- |
| UI/body/display | Be Vietnam Pro with system sans fallback |
| Metadata/path/chips | system mono stack replacing runtime JetBrains Mono |
| Hero | 52px desktop, 700, `1.12`, `-0.03em`; fluid clamp below desktop |
| Article title | 40px desktop, 700, `1.15`, `-0.02em` |
| Section title | 24px, 700, `-0.01em` |
| Panel title | 17–19px, 700, `-0.01em` |
| Body | 13.5–16px depending on card/panel; `1.6–1.75` |
| Metadata | 11–12px mono |

### Geometry, Spacing, and Motion

| Role | Value |
| --- | --- |
| Shell / hero measure | 1240px / 720px |
| Header | 56px |
| Hero top / section step | 72px / 72px |
| Profile grid | 360px + `minmax(0, 1fr)` |
| Panel/project gaps | 24px |
| Panel padding | 28px 32px; profile 20px |
| Project split | 44% media / 56% content |
| Project media frame | 240px |
| Post tile | 190px |
| Radii | 5, 6, 8, 10, 12, 14, 20px, pill |
| Controls | 34px visual header controls with accessible 44px target; 46px profile CTA |
| Control/theme motion | 120ms / 200ms |

## Evaluated Approaches

### 1. Visual Fidelity with Verified Content — Approved

Rebuild only measured composition deltas. Use the demo for hierarchy and tokens; map real author/project/post records into those slots.

Pros: closest safe match, preserves factual integrity and production contracts, maintainable. Cons: not a pixel-literal copy where demo content determines geometry; requires careful data-to-slot mapping.

### 2. Literal Demo Transplant

Copy markup, inline styles, content, and pseudo-handlers.

Pros: superficially fastest pixel match. Cons: introduces unverified claims, fake interactions, external fonts, duplication, broken responsive/accessibility contracts. Rejected.

### 3. Geometry-Only Patch

Keep current panel model and copy; adjust widths, gaps, and padding.

Pros: smallest diff. Cons: cannot match the reference hierarchy because the featured-post panel and combined expertise/topics panel are structural. Rejected.

## Approved Design

### Foundation

- Retain current semantic palette and depth values after verifying every reference declaration has a named token.
- Add only missing layout/type tokens that eliminate repeated reference literals and have at least two consumers or a clear design-system role.
- Keep meaningful copy off faint tokens and preserve reduced-motion/focus behavior.

### Header

- Keep the existing accessible sticky shell, search dialog, theme control, and responsive menu.
- Replace the desktop `Contact` taxonomy item with `Giới thiệu`, linking to `/#gioi-thieu`; retain Contact via profile CTA and footer.
- Match the demo's wordmark, nav spacing, compact search, and visual 34px controls without reducing the 44px hit area.

### Hero and Profile Dashboard

- Center a 720px hero heading above the dashboard. Add typed structured homepage positioning fields for neutral lead and accent emphasis; keep scalar `bio` stable for SEO/schema consumers.
- Give the profile section `id="gioi-thieu"` and sticky-header-safe scroll margin.
- Preserve verified portrait, full name, handle, GitHub, LinkedIn, and contact CTA.
- Use the reference 360px/flexible desktop grid and intrinsic-height stacking on narrow screens.
- Introduction becomes one upper panel and retains the current verified introduction/highlight claims as concise prose. Lower left combines expertise chips, divider, and primary-topic bullets. Lower right presents a collection-backed featured-post preview.

### Featured Post

- Add a pure selector over sorted non-drafts: first explicitly featured entry, otherwise first entry, otherwise no result. Preserve stable input order for tied dates and cover all three cases with unit tests.
- Render title, canonical path/category, description, and publication date already available in repo data. Do not add or estimate read time in this refinement.
- Make the whole intent clear through one canonical anchor; avoid nested interactive controls.
- Current entries are explicit demo fixtures. Reusing one is permitted only as a non-production visual preview; replacing all fixtures with real editorial content remains a launch prerequisite.

### Featured Projects

- Preserve four approved project records and repository order; do not silently reorder to the demo's Pancake/Sapo sequence.
- Add explicit validated project category metadata where the demo slot requires a classification distinct from technology tags.
- Match 44/56 split, 240px contained media, category pill, technology chips, compact description, and external CTA.
- Avoid fixed card height; align CTA through flex only when content permits. Expose one external CTA per card rather than duplicate heading/footer links.

### Remaining Homepage and Inner Surfaces

- Reconcile the project-to-post vertical rhythm with the reference 72px cadence.
- Keep the existing real post grid/filter and newsletter behavior. Apply only measured heading/spacing deltas.
- Do not touch inner surfaces unless a shared token change reveals a regression.

## Deep TDD Contract

1. Record green baseline and current rendered geometry before modifying behavior.
2. Add failing semantic-token tests for every newly named token and exact light/dark value.
3. Add failing author/project data tests for structured positioning, preserved verified claims, prohibited demo claims, explicit category, and approved repository ordering.
4. Add failing pure-selector tests for featured, fallback, ties, drafts, and empty collections; then homepage tests for hero hierarchy, `gioi-thieu` anchor, combined lower panel, featured preview, and section order.
5. Add failing header tests for `Giới thiệu`, preserved Contact reachability, search, theme, mobile disclosure, 44px hit target, and 34px visual chrome.
6. Add failing project-card tests for category, media containment, technology chips, exactly one CTA, safe URL, and approved ordering.
7. Add failing responsive geometry/no-overflow tests at 320/768/1280px in both themes; assert component/card bounds as well as document width.
8. Implement the smallest coherent layer per phase, observe focused red then green, and broaden after shared contracts change.
9. Finish with lint, Astro check, unit, build, full Playwright, WebKit-focused homepage coverage, keyboard checks, and light/dark visual comparison.

## Success Metrics

- Side-by-side desktop comparison shows the same hierarchy, panel proportions, section rhythm, typography scale, radii, and elevation character as the demo.
- Mobile/tablet adaptations preserve that hierarchy without overflow or cramped fixed-height content.
- All factual UI content traces to typed repository records or existing content collection entries.
- No regression across search, filtering, theme, newsletter, routes, schema, Pagefind, or article rendering.
- Every implementation checkpoint is green, focused, conventionally committed, and pushed.

## Recommendations

1. Red-team this design against fidelity, content authority, accessibility, responsive behavior, data contracts, and test quality.
2. Patch every evidence-backed critical/high finding before planning.
3. Run `$ak:plan --deep --tdd` from the patched brainstorm and red-team reports.
4. Audit and patch the plan before `$ak:cook --tdd`.

## Unresolved Questions

None. User selected visual fidelity with verified content on 2026-07-14.
