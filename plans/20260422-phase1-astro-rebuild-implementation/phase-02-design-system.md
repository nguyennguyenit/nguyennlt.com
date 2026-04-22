# Phase 02 — Design System (ui-ux-pro-max)

## Context Links
- Brainstorm §4.4 (Editorial Minimal tokens, dark default)
- Research `astro-tailwind-setup.md` §2 (Tailwind v4 `@theme`), §4 (Prose), §5 (dark mode + FOUC)

## Overview
- **Priority:** P1
- **Status:** ✅ done (2026-04-22)
- **Effort:** 6h
- **Brief:** Invoke `ui-ux-pro-max` skill to finalize palette + typography + spacing; codify as CSS tokens in `@theme` block. Build primitive components (Button, Tag, Card, Link, ThemeToggle). Define a11y rules (contrast AA, focus-visible, `prefers-reduced-motion`). Blocks: Phase 4.

## Key Insights
- Dark default: `html` has `dark` class pre-hydration via inline `is:inline` script (prevent FOUC).
- Tailwind v4 CSS-first → no JS config; all tokens live in `src/styles/global.css`.
- Editorial Minimal = serif body (Charter / Source Serif), sans headings (Inter), mono metadata (JetBrains Mono), Be Vietnam Pro for VN diacritics.
- Accent color + logo decision deferred to `ui-ux-pro-max` skill output — record result as artifact here.

## Requirements
**Functional**
- Design tokens exposed as CSS custom properties via `@theme`.
- 5 primitives: `Button.astro`, `Tag.astro`, `Card.astro`, `Link.astro`, `ThemeToggle.astro`.
- Dark/light toggle with `localStorage` persistence + system fallback.
- Reduced-motion media query respected in component transitions.

**Non-functional**
- WCAG 2.2 AA contrast on all text pairs (≥4.5:1 body, 3:1 large).
- Visible focus ring on all interactive elements.
- No component exceeds 150 lines (primitives are tiny by definition).

## Architecture
Tokens → primitives → consumed by layouts in Phase 4.
```
src/styles/
├── global.css            (@import "tailwindcss" + @theme + base layer)
├── tokens.css            (@theme block — color/font/space/radius)
└── typography.css        (prose overrides)
src/components/ui/
├── button.astro
├── tag.astro
├── card.astro
├── link.astro
└── theme-toggle.astro
src/lib/theme.ts          (helper: getInitialTheme, applyTheme)
```

## Related Code Files
**Create:** files above + `tests/unit/theme.test.ts` (pure fn only), `tests/e2e/theme-toggle.spec.ts` (component behaviour), `plans/.../reports/ui-ux-pro-max-output.md` (artifact). NOTE: Button/Tag/Card/Link components tested via Playwright e2e on the `_preview.astro` page — no per-component Vitest specs (see phase-01 Vitest scope rule).
**Modify:** `src/styles/global.css` (extend Phase 1).
**Delete:** none.

## Implementation Steps (TDD)

1. **Invoke ui-ux-pro-max skill** with brief: Editorial Minimal, VN + EN audience, dark default, niche AI/SEO. Save JSON/markdown output to `reports/ui-ux-pro-max-output.md`. Extract: accent hue, exact font stack, spacing scale, radius.
2. **Test first — `tests/unit/theme.test.ts`** (RED): `getInitialTheme()` returns `'dark'` when no localStorage and `prefers-color-scheme: dark`, `'light'` when stored `'light'`.
3. **Implement `src/lib/theme.ts`**:
   ```ts
   export type Theme = 'dark' | 'light';
   export function getInitialTheme(): Theme {
     const stored = localStorage.getItem('theme') as Theme | null;
     if (stored) return stored;
     return matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
   }
   export function applyTheme(t: Theme) {
     document.documentElement.classList.toggle('dark', t === 'dark');
     localStorage.setItem('theme', t);
   }
   ```
   GREEN.
4. **Test first — e2e `tests/e2e/theme-toggle.spec.ts`** (Playwright, not Vitest): after build+preview, visit `/`, click `[aria-label="Toggle theme"]`, assert `document.documentElement.classList.contains('dark')` flips and `localStorage.getItem('theme')` persists. Reload → still persisted.
5. **Implement `theme-toggle.astro`** using `is:inline` script (no hydration cost). Include sun/moon SVGs, `aria-label="Toggle theme"`, `aria-pressed`.
6. **Write `@theme` block** in `global.css` (tokens from ui-ux-pro-max output):
   ```css
   @theme {
     --color-bg: #0F0F10; --color-surface: #1A1A1C;
     --color-ink: #EDEDEE; --color-muted: #9A9A9E;
     --color-accent: <from-skill>;
     --font-serif: "Charter","Source Serif 4",Georgia,serif;
     --font-sans:  "Inter",system-ui,sans-serif;
     --font-mono:  "JetBrains Mono",ui-monospace,monospace;
     --font-vn:    "Be Vietnam Pro",var(--font-sans);
     --spacing-1:.25rem; --spacing-2:.5rem; --spacing-3:.75rem; --spacing-4:1rem;
     --spacing-6:1.5rem; --spacing-8:2rem; --spacing-12:3rem; --spacing-16:4rem;
     --radius-sm:4px;
     --breakpoint-sm:40rem; --breakpoint-md:48rem; --breakpoint-lg:64rem;
   }
   @layer base {
     html.dark { color-scheme: dark; }
     html:not(.dark) { color-scheme: light; }
     :focus-visible { outline:2px solid var(--color-accent); outline-offset:2px; }
     @media (prefers-reduced-motion: reduce) {
       *,*::before,*::after { animation-duration:0.01ms!important; transition-duration:0.01ms!important; }
     }
   }
   ```
7. **Inline no-FOUC script** in `BaseLayout` `<head>` (Phase 4 will consume; define here):
   ```html
   <script is:inline>
     (()=>{const s=localStorage.getItem('theme');
       const d=s? s==='dark' : !matchMedia('(prefers-color-scheme: light)').matches;
       if(d) document.documentElement.classList.add('dark');})();
   </script>
   ```
8. **Implement `button.astro`, `tag.astro`, `card.astro`, `link.astro`** — each < 80 lines, Tailwind utility driven, variant via prop. Render all on `src/pages/_preview.astro` (dev-only, excluded from sitemap); Playwright axe-core pass gates a11y.
10. **Contrast audit**: run `axe-core` against a Storybook-less preview page (`src/pages/_preview.astro`, dev-only). Document results in artifact.
11. **Verify**: `pnpm test && pnpm check`.

## Todo List
- [x] Invoke ui-ux-pro-max → save artifact
- [x] Red/green theme helper (Vitest pure fn)
- [x] Red/green theme-toggle via Playwright e2e
- [x] `@theme` tokens in global.css + reduced-motion + focus ring
- [x] Button/Tag/Card/Link primitives (behaviour tested on `_preview.astro` via Playwright)
- [x] Preview page with axe scan pass
- [x] Artifact committed

## Success Criteria
- Toggle persists across reload (covered by Phase 4 e2e).
- `axe` reports 0 critical violations on preview page.
- Dark default visible on first paint (no white flash).

## Risk Assessment
| Risk | L | I | Mitigation |
|---|---|---|---|
| ui-ux-pro-max output delayed/ambiguous | M | H | Time-box 1h; fall back to brainstorm tokens |
| Contrast fail on accent | M | M | Validate via axe before sign-off |
| FOUC regressions in later phases | L | M | `is:inline` script location locked in BaseLayout |

## Security Considerations
- Theme stored in localStorage only; no PII.
- No external font CDNs in Phase 1 — self-host `woff2` in `public/fonts/` to avoid third-party tracking and survive offline builds.

## Next Steps
- Unblocks Phase 4 (layouts consume primitives + tokens), Phase 6 (OG image fonts reuse `src/assets/fonts/BeVietnamPro-Regular.ttf` — build-time asset, NOT `public/`).

## Revision 1 (2026-04-22)
- **H2**: Theme-toggle test moved from Vitest (`@testing-library/dom`) to Playwright e2e; per-component Button/Tag/Card/Link Vitest specs removed (tested on `_preview.astro` via Playwright + axe instead).
