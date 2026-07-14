---
type: research
title: "Deep TDD, responsive, visual-fidelity, and accessibility contract"
date: 2026-07-14
status: completed
source: "nguyennlt NameThatUI Style.dc.html"
---

# Deep TDD and Fidelity Research

## Executive finding

The current implementation already matches the reference palette, shell width, 56px header, 20px panels, 24px major gaps, desktop 360px profile column, and primary light/dark shadows. The remaining fidelity work is structural and measurable, not a broad redesign: split the hero into verified lead/accent fields; consolidate expertise/topics and add the deterministic collection-backed preview; change the header taxonomy; model project category and remove the duplicate project link; and separate 34px header chrome from its 44px semantic hit target.

The supplied demo contains no responsive media queries. Its exact geometry is therefore authoritative only for the 1280px desktop comparison. The 320px and 768px contracts must be production adaptations derived from the repository's existing responsive rules and accessibility requirements, not claimed as pixel matches to the demo.

## Evidence and exact deltas

Values below come from the demo's inline declarations, the listed Astro/Tailwind sources, and a local Chromium measurement of the unmodified homepage at 320, 768, and 1280 CSS pixels. Browser measurements are diagnostic baselines; stable tests should assert design roles and tolerances rather than brittle full-page `y` coordinates.

| Surface | Demo contract | Current contract / measured 1280px | Required delta |
| --- | --- | --- | --- |
| Header shell | 1240px max, 24px horizontal padding, 56px high | Same shell role and 56px measured height | Preserve. |
| Desktop nav | 13px/500, 22px gap; `AI`, `SEO`, `Digital Marketing`, `Giới thiệu` | 14px, list gap 4px plus 12px link padding; final item `Contact` | Replace only final taxonomy item with `/#gioi-thieu`; tune visual spacing/type without shrinking link hit boxes. |
| Search chrome | visible frame `210 × 34px`, pill | measured button `210 × 44px`; border/background/shadow are on the 44px button | Put reference chrome on a 210 × 34px child while the button remains at least 210 × 44px. Search shadow in the demo's header is a lighter one-off `0 1px 2px rgb(0 0 0 / 3%)`, while current uses `--shadow-search`; decide explicitly whether desktop header fidelity warrants a local header-control shadow rather than changing the shared panel/search token. |
| Theme chrome | visible frame `34 × 34px`, 8px radius, 14px icon | measured button and visible frame `44 × 44px`, 6px radius, 16px icon | Keep a 44 × 44px button; add a 34 × 34px, 8px-radius visual child with 14px icon. Focus belongs to the outer button. |
| Hero top and label | 72px top; 12px mono, `0.06em`; heading begins 16px later | at 1280 label begins `y=128` after 56px header and 72px top; 12px mono; heading begins `y=160` | Preserve top rhythm; current label tracking is `0.08em`, so reduce to `0.06em` if exact fidelity is selected. |
| Hero heading | explicit two-line lead/accent; 52px/700, 1.12, `-0.03em` | 52px/700/1.12/`-0.03em`, but scalar `author.bio` wraps naturally; measured box `896 × 174.7px` (three visual lines) | Render structured verified lead plus accent as a controlled two-level composition. Cap intended hero measure at 720px; do not split `bio`. At desktop the visual target is two lines, not an exact inherited demo sentence. |
| Dashboard placement | margin-top 48px; grid `360px + 1fr`; gap 24px | measured `360px + 808px`, gap 24px, at `y=382.7`; dashboard is 1192px content width | Preserve desktop grid. Heading becomes shorter, so later `y` values will move upward intentionally; test relative gaps, not old absolute page positions. |
| Profile card | radius 20; padding 20; portrait radius 14; CTA 46px | same radius/padding/portrait; CTA minimum is 44px | Set CTA visual/box height to 46px. Preserve verified portrait/name/handle/GitHub/LinkedIn/Contact; omit demo availability, location, Facebook, and Substack. |
| Intro panel | one panel, padding `28px 32px`; 19px title; 16px/1.75 body | padding resolves to 32px; 20px title; intro plus two separately bordered highlight tiles; measured `808 × 268px` | Consolidate intro/highlights into concise prose without dropping either verified claim. Tune title to 19px if needed; retain meaningful text on muted, never faint. |
| Lower dashboard | two equal panels; left combines expertise + divider + topics, right is featured preview | two equal panels are separate expertise and topics; no featured preview; measured two `392px` columns in an `808 × 268px` row | Combine expertise/topics into the left panel. Render deterministic post preview in right panel or omit that panel cleanly for an empty collection. No invented read time/quote. |
| Featured preview interaction | demo uses clickable JS container and includes unverified read time/quote | absent | Use one descriptive canonical anchor, no nested link/button, no container JS navigation. Render only title, canonical path/category, description and date from the collection. |
| Projects section | 72px top; 24px heading gap; two columns, 24px gap | 72px top; 24px grid gap; measured 584px cards with 24px gap | Preserve cadence and grid. Current heading has an accent period while demo has a leading icon; make any icon/period choice explicit rather than testing incidental punctuation. |
| Project anatomy | category first; content padding `24px 26px`; 19px title; 44/56 split; media inner frame exactly 240px high with 18px outer padding; one CTA | no category; title link plus footer link; content padding 24px; measured card 584 × 375px, media column 256.1px, image `223.1 × 240px`, content 325.9px | Add validated category, make heading text, retain one footer CTA, use 26px horizontal content padding, preserve safe referral URL. A 240px **frame height** is the contract; width is container-dependent and image remains `object-fit: contain`. Current media outer height is 373px at 1280 because flex/grid stretch, not 276px; do not assert outer height 240px. |
| Project order | GoClaw, MultiClaude, Pancake, Sapo | GoClaw, MultiClaude, Sapo, Pancake | Preserve repository order intentionally; this is a verified-content deviation from the demo. |
| Primary section rhythm | hero/projects/posts advance in 72px steps | projects and posts use 72px; measured project section begins immediately after profile section and post wrapper begins 72px after projects | Preserve relative 72px separation. Do not freeze full-page coordinates because content-backed panel heights vary. |

### Current responsive baseline that should guide adaptation

| Width | Current profile layout | Current lower dashboard | Current project list/card anatomy | Notable risk |
| --- | --- | --- | --- | --- |
| 320 | one 288px column | one 288px column | one card column; media/content stacked; image 254 × 240px | scalar hero occupies about 314px and many lines; consolidated text and long tokens need wrapping/bounds checks. |
| 768 | one 720px outer column | two 348px columns | one card column; card uses 44/56 media/content split | profile portrait expands to the full 678px content width and profile card is about 920px tall. This is usable but visually oversized; if constrained, center the card and document the new max width rather than inventing a demo breakpoint. |
| 1280 | 360px + 808px | two 392px columns | two 584px cards; each card uses 44/56 split | content is tight after category and 26px padding; long tags and technical words must wrap without forcing columns wider. |

## Deep-TDD rules

1. Record the green baseline before edits. Every behavioral phase starts with a focused failing assertion and ends green before shared gates run.
2. Test pure data decisions in Vitest: structured author positioning, preserved `bio`, explicit project category/order, prohibited demo claims, and featured selection over non-drafts (multiple featured, none featured, tied dates with stable input order, drafts, empty collection).
3. Test semantics with accessible selectors (`getByRole`, `getByLabel`) and reserve `data-*` hooks for geometry whose role cannot identify the visual sub-box.
4. Test computed values for tokens and geometry. Avoid class-string assertions: Tailwind class spelling is not the rendered contract.
5. Test internal bounds in addition to `documentElement.scrollWidth`. For each profile panel, featured preview, project card, media frame, image, chip list, and CTA, require `left >= -1` and `right <= viewport + 1`; also require positive width and no clipped focus target.
6. Screenshots supplement the DOM/geometry contract. Capture controlled light/dark evidence at all three widths after fonts and images are ready and animations are disabled. Do not make full-page pixel snapshots the only acceptance gate; font rasterization and content-height changes make them noisy.
7. Do not bulk-update visual baselines. Review each of the six evidence pairs against the reference hierarchy and record intentional deviations (verified content, repository project order, responsive adaptations).

## Breakpoint × theme scenario matrix

All six cells run in Chromium. The 1280 light/dark pair is the exact reference-comparison pair; 320/768 validate safe adaptation. Persist theme with `localStorage.theme` before navigation so first paint is also exercised.

| Viewport/theme | Required layout and geometry | Interaction/accessibility | Visual evidence |
| --- | --- | --- | --- |
| 320 light | outer profile 1 col; lower dashboard 1 col; project list 1 col; project card media/content stacked; all internal bounds inside 320px; 240px media frame; no fixed-height clipping | mobile Search, Theme, Menu outer boxes each >=44px; Search/Theme visual chrome 34px; disclosure opens, Escape closes and restores focus; `Giới thiệu` is in mobile nav | full homepage plus header/profile/project clips; confirm heading hierarchy and readable contrast |
| 320 dark | same geometry; `html.dark`; dark semantic tokens on every new surface | same keyboard flow; `aria-pressed=true`; no light-only literal on preview/category/chips | matching dark captures; inspect borders/shadows and project image containment |
| 768 light | outer profile 1 col; lower dashboard 2 cols only if both remain within bounds; project list 1 col; project card 44/56 split; 240px media frame | mobile disclosure remains the active nav at current `lg` breakpoint; all target boxes >=44px; root anchor present | capture oversized profile behavior explicitly; if card max-width is introduced, verify centered alignment |
| 768 dark | identical geometry to light within 1px; dark tokens resolve exactly | theme persists through reload; no hidden desktop control creates an extra tab stop | matching dark clips and full page |
| 1280 light | hero <=720px intended measure and two-level lead/accent; profile `360px + minmax(0,1fr)`; 24px gaps; lower 2 cols; projects 2 cols; card 44/56; 72px relative section steps | desktop `Giới thiệu` points to `/#gioi-thieu`; same-page activation lands below sticky header; Search/Theme outer 44px and visual 210×34 / 34×34; one project CTA/card | authoritative side-by-side with demo for hierarchy, proportions, radii, type, elevation, and rhythm |
| 1280 dark | same geometry; exact dark accent/surface/line/muted/chip/shadow roles | theme `aria-pressed`, persistence, search shortcut/dialog and focus return remain green | authoritative dark comparison; demo palette exact, verified-content deviations annotated |

Geometry helpers should use `getBoundingClientRect()` and a one-pixel tolerance. Column counts should read `gridTemplateColumns`, but pair that with explicit child bounds: column count alone did not protect against long `Digital Marketing`, `PostgreSQL`, or `WebSocket` content.

## 34px visual / 44px hit contract

Use an actual inner element such as `[data-control-chrome]` rather than a pseudo-element; this makes the distinction inspectable and keeps styling local.

- Outer semantic `<button>`: bounding box width and height at least 44px, transparent border/background, receives focus outline and click events.
- Search chrome child: desktop bounding box exactly 210 × 34px (±1px); compact mobile variant 34 × 34px unless content-safe design specifies otherwise.
- Theme chrome child: exactly 34 × 34px (±1px), 8px radius, border/background on the child.
- Search and theme keyboard activation remains on the button. Clicking the transparent outer edge must still activate; a Playwright click near an outer corner can prove the usable hit box is not just decorative CSS.
- Mobile Menu is not represented by a 34px reference control. Keep its semantic target >=44px; only apply 34px chrome if the final visual design deliberately unifies the header controls.

## Accessibility risks and mandatory checks

- **Anchor offset:** add `id="gioi-thieu"` to the profile section and `scroll-margin-top` greater than or equal to the 56px sticky header (recommended `calc(var(--header-height) + 1rem)`). Test from `/`, from an article route, and through the mobile menu.
- **Focus visibility:** border/background moving to an inner chrome child must not move or clip the global outer `:focus-visible` ring. Verify light and dark contrast and full perimeter visibility.
- **Language/name:** current theme control is labeled English (`Toggle theme`) on a Vietnamese page; changing it affects existing tests. Prefer a stable Vietnamese accessible name aligned with the demo, while keeping `aria-pressed` as state. If compatibility is preferred, document the retained label rather than silently changing it.
- **Featured preview:** one canonical descriptive anchor only. Avoid nested controls and an oversized click-anywhere JS card; the link text must make destination/purpose clear without surrounding context.
- **Project links:** current heading and footer duplicate one URL and tab stop. Retain one external CTA with `target="_blank"`, `rel` containing `noopener`, HTTPS, and the single `ref=nguyennlt.com` query parameter.
- **Contrast roles:** exact `--color-faint` is decorative only. Featured summary/date and all meaningful metadata must use `--color-muted` or stronger. Category color cannot be the only classification signal; visible text supplies the category.
- **Content reflow:** test 200% zoom/reflow manually or with a 640px CSS viewport representing a 1280px page zoomed to 200%. No horizontal page scroll, overlap, truncation, or loss of CTA/heading content.
- **Touch/keyboard:** every standalone link/control >=44px, logical Tab/Shift+Tab order, Enter/Space button activation, Escape menu/search closure, focus return, and no hidden breakpoint variant in the tab order.
- **Images:** preserve meaningful repository alt text, dimensions, lazy/async project loading, eager profile loading, and `object-fit: contain`; avoid tests that accept empty alt merely because the media is visually decorative.
- **Motion/theme:** preserve reduced-motion near-zero transitions, light first visit, stored theme before paint, and exact light/dark semantic token resolution.
- **Automated a11y:** the repository currently has no axe dependency. Do not claim WCAG coverage from DOM tests alone. Either add `@axe-core/playwright` in accepted implementation scope and run `wcag2a`, `wcag2aa`, `wcag21a`, `wcag21aa`, or clearly retain a manual keyboard/contrast/reflow checklist as a release gate.

## Phase recommendations and gates

### Phase 0 — baseline and test harness

Capture current green status and diagnostic geometry. Add reusable test helpers for theme setup, bounds, column count, and visual chrome box measurement before changing components. Keep screenshot evidence deterministic by waiting for `document.fonts.ready`, decoded project images, and reduced motion.

```bash
pnpm exec playwright test tests/e2e/design-system.spec.ts tests/e2e/homepage.spec.ts tests/e2e/responsive-layout.spec.ts tests/e2e/shared-shell.spec.ts --project=chromium
```

### Phase 1 — typed content and deterministic selection

Start with failing Vitest cases for structured author positioning, unchanged scalar `bio`, preserved verified claims, explicit project categories/order, prohibited claims, and the complete featured-selector truth table. Implement the smallest pure data/schema changes.

```bash
pnpm exec vitest run tests/unit/authors.test.ts tests/unit/projects-data.test.ts tests/unit/post-filters.test.ts tests/unit/content-schema.test.ts
pnpm check
```

### Phase 2 — tokens and header controls/navigation

Add only repeated/stable role tokens. Extend computed-token tests before CSS. Add failing shared-shell tests for desktop/mobile root anchor and the independent visual/hit boxes; then implement header, SearchTrigger, and ThemeToggle. Do not change `--shadow-search` globally to reproduce a header-only shadow.

```bash
pnpm exec playwright test tests/e2e/design-system.spec.ts tests/e2e/shared-shell.spec.ts tests/e2e/theme-toggle.spec.ts tests/e2e/theme-toggle-persist.spec.ts --project=chromium
```

### Phase 3 — hero, profile dashboard, and featured preview

Add failing homepage assertions for two-level hero semantics, `gioi-thieu`, retained facts/prohibited claims, combined expertise/topics panel, deterministic preview metadata, one canonical link, empty-state omission, and profile-before-project order. Implement without punctuation parsing or fabricated metadata.

```bash
pnpm exec vitest run tests/unit/authors.test.ts tests/unit/post-filters.test.ts
pnpm exec playwright test tests/e2e/homepage.spec.ts tests/e2e/shared-shell.spec.ts --project=chromium
```

### Phase 4 — project fidelity

Add failing unit/E2E assertions for explicit category, repository order, exactly one safe CTA, contained 240px media frame, 44/56 desktop split, wrapping, and 26px content inset. Then implement category/card anatomy.

```bash
pnpm exec vitest run tests/unit/projects-data.test.ts tests/unit/content-schema.test.ts
pnpm exec playwright test tests/e2e/homepage.spec.ts tests/e2e/responsive-layout.spec.ts --project=chromium
```

### Phase 5 — six-cell responsive/a11y convergence

Run the full 320/768/1280 × light/dark matrix. Assert internal bounds, not just document width. Exercise keyboard flows, root anchor offset, theme persistence, reduced motion, images, and controlled visual captures. Add axe only if dependency scope is accepted.

```bash
pnpm exec playwright test tests/e2e/responsive-layout.spec.ts tests/e2e/shared-shell.spec.ts tests/e2e/design-system.spec.ts tests/e2e/homepage.spec.ts --project=chromium
```

### Phase 6 — broad regression and cross-browser proof

The touched contracts are shared, so final verification must include lint, Astro type/content checking, all unit tests, production build/Pagefind, full Chromium E2E, and the configured WebKit shell suite. The existing Playwright config runs WebKit only for `cross-browser-shell.spec.ts`; if homepage fidelity needs WebKit coverage, extend that spec or add a deliberate matching test rather than assuming `--project=webkit` runs every homepage test.

```bash
pnpm lint
pnpm check
pnpm test
pnpm build
pnpm test:e2e
pnpm exec playwright test tests/e2e/cross-browser-shell.spec.ts --project=webkit
```

Final manual review: the six homepage captures plus representative article, pillar, contact, and legal pages in both themes; keyboard forward/backward flow; 200% reflow; sticky-anchor placement; and visual comparison of desktop hierarchy against the supplied demo.

## Planning cautions

- Do not encode the demo's unverified content, fake handlers, external font imports, read time, quote, location, availability, or social accounts.
- Do not call the fixture-backed featured preview a production-real post; replacing demo fixtures remains a launch prerequisite.
- Do not force demo project order over repository-authoritative order.
- Do not add tokens for one-off values merely to make tests easier. Component-local values are appropriate for header-only chrome or a single inset.
- Do not use absolute full-page heights/coordinates as acceptance criteria. Content is verified and can differ from demo copy; assert relative spacing, column proportions, component bounds, and stable role geometry.

