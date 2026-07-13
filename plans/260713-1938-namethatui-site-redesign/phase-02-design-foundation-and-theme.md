---
phase: 2
title: "Design foundation and theme"
status: complete
priority: P1
effort: "6h"
dependencies: [1]
---

# Phase 2: Design foundation and theme

## Context Links

- [Token extraction and approved design](../260713-1932-namethatui-site-redesign-brainstorm/brainstorm-report.md)
- [Architecture research](./research/architecture-report.md)
- [TDD research](./research/tdd-report.md)
- `src/styles/tokens.css`, `src/styles/global.css`, `src/styles/typography.css`

## Overview

Encode complete NameThatUI light/dark tokens, local sans typography, light-first bootstrap, persisted dark mode, focus, and reduced-motion contracts before components consume them.

## Requirements

- Light is initial state when storage is empty, invalid, or inaccessible, even when OS prefers dark.
- Stored `dark` applies before body paint; stored `light` remains light.
- Preserve storage key `theme`, `.dark` class, and synchronized `aria-pressed`; DOM/ARIA still update if persistence throws.
- Encode approved colors, border tiers, controls, dots, gradients, radii, shadows, motion, and layout widths.
- Self-host existing Be Vietnam Pro regular/bold; no runtime font request.
- Meaningful text never relies on low-contrast faint token.

## Architecture

- `tokens.css`: root/light `@theme` values plus complete `html.dark` overrides.
- `global.css`: color-scheme behavior, focus, reduced-motion, and shared low-level utilities only.
- `typography.css`: local font faces and sans/mono role rules; remove serif body/prose assumptions.
- New `theme-bootstrap.astro`: one inline pre-body safe-storage boundary reused by BaseLayout and preview.
- Delete unused `src/lib/theme.ts`; it is not called by production and would create false unit confidence.
- `theme-toggle.astro`: existing delegated toggle, larger target, safe persistence, ARIA synchronization in `finally`.

## File Inventory

| File | Action | Rough change | Test impact |
|---|---|---:|---|
| `src/styles/tokens.css` | Modify | 70–100 lines | Computed token contract |
| `src/styles/global.css` | Modify | 20–35 lines | Theme/focus/motion |
| `src/styles/typography.css` | Modify | 25–45 lines | Local fonts, sans/mono |
| `src/components/ui/theme-bootstrap.astro` | Create | 20–35 lines | Shared pre-body bootstrap |
| `src/layouts/base-layout.astro` | Modify | 3–8 lines | Consume shared bootstrap |
| `src/pages/preview.astro` | Modify | 3–8 lines | Consume shared bootstrap |
| `src/lib/theme.ts` | Delete | 20 lines | Remove unused duplicate |
| `src/components/ui/theme-toggle.astro` | Modify | 5–15 lines | Target size/theme UI |
| `tests/unit/theme.test.ts` | Delete | 52 lines | Remove tests of unused helper |
| `tests/e2e/theme-toggle.spec.ts` | Modify | 10–20 lines | Stored theme behavior |
| `tests/e2e/theme-toggle-persist.spec.ts` | Modify | 8–15 lines | Reload persistence |
| `tests/e2e/design-system.spec.ts` | Create | 80–130 lines | Tokens/font/motion/focus |

Read-only assets: `src/assets/fonts/BeVietnamPro-Regular.ttf`, `BeVietnamPro-Bold.ttf`. Deleted files are the unused helper and its isolated unit spec only.

## Test Scenario Matrix

| Priority | Scenario | Expected |
|---|---|---|
| Critical | Empty storage + dark OS | Remains light |
| Critical | Stored dark before navigation | `.dark` and dark computed tokens present on initial document |
| Critical | Toggle/reload | State, storage, all `aria-pressed` persist |
| Critical | Storage `getItem`/`setItem` throws | Safe light fallback; toggle DOM and ARIA remain coherent |
| Critical | Computed palette | Exact approved light and dark values |
| High | Invalid storage | Safely resolves light |
| High | Typography | Be Vietnam Pro/sans body and headings; mono metadata; no serif |
| High | Reduced motion | Durations collapse under emulation |
| High | Focus | Visible 2px accent outline survives restyle |
| Medium | Font network/weights | No remote request; representative roles compute only deterministic 400/700 weights |

## Function and Interface Checklist

- [x] `ThemeBootstrap` is used by BaseLayout and preview before body content.
- [x] Unused `getInitialTheme`, `applyTheme`, and `toggleTheme` helper exports have no callers before deletion.
- [x] `window.__themeToggleInit` singleton guard remains.
- [x] `[data-theme-toggle]`, `aria-pressed`, and localStorage `theme` remain.
- [x] `.dark` remains Tailwind-compatible.
- [x] `BaseLayout` slots/props and SEO order remain unchanged.

## Dependency Map

Depends on Phase 1 green baseline. Blocks shell, homepage, and inner surfaces because they consume final token names.

## Tests Before

1. Add `design-system.spec.ts` assertions for token values, pre-body bootstrap, fonts, focus, reduced motion, and denied storage; capture RED.
2. Strengthen existing theme E2E for stored dark, denied writes, and synchronized state; capture RED.
3. Verify through `rg` that `src/lib/theme.ts` has no production caller before deleting it and its misleading unit-only spec.

## Refactor

Implement the smallest coherent foundation across tokens, typography, shared bootstrap, preview, and toggle. Register Be Vietnam Pro only as 400/700 and map redesigned roles to those actual weights; do not depend on synthetic 500/600 rendering. Avoid component layout work.

## Tests After

1. `pnpm exec playwright test tests/e2e/design-system.spec.ts tests/e2e/theme-toggle.spec.ts tests/e2e/theme-toggle-persist.spec.ts`
2. `pnpm test`
3. `pnpm check && pnpm build`

## Implementation Steps

1. Write and run failing theme/token tests.
2. Reorganize semantic light/dark token ownership.
3. Load local font faces, define a 400/700 role map, and remove serif/synthetic-weight roles.
4. Implement shared pre-body light-first resolution and safe storage.
5. Restyle toggle target without altering its behavior contract.
6. Verify both themes, focus, reduced motion, typecheck, and build.
7. Stage only the Phase 2 inventory; review staged names/stat/diff/check/secrets, then checkpoint with `ak:git cp`.

## Todo

- [x] Add failing foundation tests.
- [x] Complete light and dark token sets.
- [x] Make light first visit, denied storage, and dark persistence deterministic.
- [x] Self-host font and eliminate serif body/UI.
- [x] Pass focused and broad gates.
- [x] Commit and push foundation checkpoint.

## Success Criteria

- [x] Exact reference color roles compute in both modes.
- [x] First visit light and stored dark are proven by root defaults plus a shared head script ordered before body markup.
- [x] Both theme toggle specs pass after reload.
- [x] No external font request or serif body rule remains.
- [x] Focus and reduced-motion contracts pass.

## Regression Gate

Focused theme/design specs, full unit suite, Astro check, and build must exit 0.

## Risk Assessment

- Theme flash if bootstrap and default variables disagree. Keep root variables light; assert shared bootstrap markup is in `<head>` before body and stored dark is applied at earliest script execution. Do not claim paint timing from post-load computed style alone.
- Dark omissions can inherit light values. Test every semantic role in both modes.
- Intermediate font weights may synthesize differently. Redesign roles use only available 400/700 files; tests inspect computed weight on representative body, nav, heading, and chip roles.

## Security Considerations

No external assets or new dependency. Do not interpolate untrusted values into CSS.

## Unresolved Questions

None.
