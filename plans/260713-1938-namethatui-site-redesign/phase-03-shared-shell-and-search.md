---
phase: 3
title: "Shared shell and search"
status: complete
priority: P1
effort: "5h"
dependencies: [2]
---

# Phase 3: Shared shell and search

## Context Links

- [Approved shared-shell design](../260713-1932-namethatui-site-redesign-brainstorm/brainstorm-report.md#shared-shell)
- [Architecture research](./research/architecture-report.md)
- `src/components/layout/header.astro`, `footer.astro`
- `src/components/search/search-trigger.astro`, `search-dialog.astro`

## Overview

Build the 1240px sticky NameThatUI shell, wordmark, navigation, reusable search trigger variants, theme control language, footer, and primitives while retaining all routes and existing interaction contracts.

## Requirements

- Sticky translucent header with intended 56px visual height and blur fallback.
- Semantic wordmark/badge, existing taxonomy routes, accessible mobile disclosure.
- First-focus skip link targets `main#main-content` and becomes visible on focus.
- Compact search opens the singleton Pagefind dialog through an idempotent opener-aware function; shortcut, Escape, focus return, and result behavior remain.
- Search renders results with safe DOM APIs/same-origin URL validation and ignores stale out-of-order responses.
- Mobile disclosure closes on Escape/link activation and returns focus predictably.
- Visible controls meet 44px target size; 320px header/footer never overflow.
- Footer retains all legal/social links and stacks responsively.
- Primitive styling consumes semantic tokens without new abstraction layer.

## Architecture

- Keep `Header`/`Footer` under `BaseLayout`; no new page-shell component.
- Add `compact | hero` visual variant to `SearchTrigger`; repeatable triggers retain `[data-search-trigger]` and one delegated handler.
- Keep one `SearchDialog` mounted after header. Add a real input label; centralize `openSearch(opener)`, guard `dialog.open`, track opener, restore focus, and eliminate arbitrary focus delays.
- Build Pagefind result elements with `createElement`/`textContent`; allow only same-origin HTTP(S) result URLs. Add a query generation guard so stale async responses cannot overwrite the latest query.
- Preserve native `<details>/<summary>` semantics while adding minimal Escape/link-close behavior.
- Add focused WebKit coverage rather than multiplying the full E2E suite.
- Restyle existing UI primitives and social links; do not change their public props unless a narrow variant is necessary.

## File Inventory

| File | Action | Rough change | Test impact |
|---|---|---:|---|
| `src/components/layout/header.astro` | Modify | 50–90 lines | Shell/nav/mobile/search |
| `src/components/layout/footer.astro` | Modify | 20–45 lines | Links/stacking |
| `src/layouts/base-layout.astro` | Modify | 5–12 lines | Skip link and `main#main-content` |
| `src/components/search/search-trigger.astro` | Modify | 25–45 lines | Variant/shared selector |
| `src/components/search/search-dialog.astro` | Modify | 20–45 lines | Label/focus/style/readiness |
| `src/components/ui/button.astro` | Modify | 5–20 lines | Control language |
| `src/components/ui/card.astro` | Modify | 5–20 lines | Surface language |
| `src/components/ui/link.astro` | Modify | 5–15 lines | Link states |
| `src/components/ui/tag.astro` | Modify | 5–20 lines | Chip language |
| `src/components/about/social-links.astro` | Modify | 5–20 lines | Shared controls |
| `tests/e2e/pagefind-search.spec.ts` | Modify | 15–35 lines | Remove waits, keyboard/focus |
| `tests/e2e/shared-shell.spec.ts` | Create | 100–160 lines | Geometry/nav/a11y/responsive |
| `tests/e2e/cross-browser-shell.spec.ts` | Create | 50–90 lines | Dialog/disclosure/theme in WebKit |
| `playwright.config.ts` | Modify | 8–18 lines | Focused WebKit project only |
| `.github/workflows/ci.yml` | Modify | 1–4 lines | Install Chromium + WebKit |

Delete: none. New dependencies: none.

## Test Scenario Matrix

| Priority | Scenario | Expected |
|---|---|---|
| Critical | Header at desktop/mobile | Sticky shell, correct routes, no overflow |
| Critical | Compact search click | One dialog opens; input focused |
| Critical | Repeated click/shortcut/Escape | Never throws; closes and returns to actual opener |
| Critical | Malicious Pagefind fields | Rendered as text; unsafe/cross-origin protocol rejected |
| Critical | Out-of-order query completion | Latest input owns final result state |
| Critical | 320px viewport | Menu/search/theme reachable; document width stable |
| High | Skip link | First focus visible; activation targets/focuses main on home, pillar, article |
| High | Mobile disclosure | Escape/link activation closes and returns focus |
| High | Touch targets | Visible menu/search/theme controls ≥44px |
| High | Pagefind states | Empty, result, no-result, load error remain meaningful |
| High | Footer | Legal/social URLs preserved; stacked mobile layout |
| High | Keyboard traversal | Visible focus across brand, nav, search, toggle, footer |
| Medium | Blur unavailable | Opaque header fallback remains legible |
| Medium | WebKit focused run | Dialog, disclosure, theme, and overflow contracts pass |

## Function and Interface Checklist

- [x] `SearchTrigger` default remains compatible with existing zero-prop call sites.
- [x] `[data-search-trigger]` is intentionally repeatable; exactly one visible header trigger exists per viewport plus one hero trigger on home.
- [x] `#search-dialog`, `#search-input`, and `#search-results` remain globally unique.
- [x] `window.__pagefindInit` and `window.__themeToggleInit` guards remain.
- [x] Search result URL/title/excerpt no longer flow through unsanitized `innerHTML`.
- [x] Header nav hrefs unchanged.
- [x] Footer legal/social hrefs and external `rel`/`target` remain.
- [x] UI primitive current props remain accepted.

## Dependency Map

Depends on Phase 2 final tokens. Blocks Phase 4, which consumes `SearchTrigger variant="hero"` and shell geometry.

## Tests Before

1. Add failing `shared-shell.spec.ts` geometry, skip-link, disclosure, navigation, touch, and 320px assertions.
2. Extend Pagefind spec for repeated open, actual opener restoration, stale response, hostile fields, shortcut, and Escape without fixed timeouts.
3. Add focused WebKit shell spec and capture missing browser-install/config gate.
4. Verify current theme specs remain green before component edits.

## Refactor

Restyle shell, search, primitives, and social controls. Add the narrow trigger variant, skip link, idempotent dialog/opening state, safe result rendering, stale-query guard, and minimal mobile disclosure handler without adding a framework.

## Tests After

1. `pnpm exec playwright test --project=chromium tests/e2e/shared-shell.spec.ts tests/e2e/pagefind-search.spec.ts tests/e2e/cross-browser-shell.spec.ts`
2. `pnpm exec playwright test --project=webkit tests/e2e/cross-browser-shell.spec.ts`
3. Run both theme specs and smoke spec.
4. `pnpm check && pnpm lint && pnpm build`

## Implementation Steps

1. Write failing shared-shell/search contracts.
2. Add skip link/main target and implement tokenized header, wordmark, nav, mobile disclosure, and actions.
3. Add search-trigger variants and harden the singleton dialog/opening/focus flow.
4. Replace result `innerHTML`, reject unsafe URLs, and guard stale async responses.
5. Align footer, UI primitives, and social links.
6. Replace fixed-time search synchronization with observable states.
7. Add focused WebKit project/CI install and verify keyboard, focus, touch, overflow, and routes.
8. Stage the exact Phase 3 allowlist, review staged diff/check/secrets, then checkpoint with `ak:git cp`.

## Todo

- [x] Add failing shell and search tests.
- [x] Deliver sticky responsive header and mobile menu.
- [x] Preserve one functional search dialog for all triggers.
- [x] Harden result rendering, query races, repeated opening, and opener focus.
- [x] Add skip navigation and deterministic mobile disclosure close.
- [x] Align footer/primitives and preserve URLs.
- [x] Pass focused and broad gates.
- [x] Commit and push shell checkpoint.

## Success Criteria

- [x] Shared shell matches reference hierarchy at desktop.
- [x] Mobile navigation and controls fit at 320px and work by keyboard.
- [x] Search shortcut, focus, results, Escape, and close/reset work.
- [x] Hostile Pagefind fields cannot create executable DOM and stale results cannot win.
- [x] Controls meet accepted touch and focus contracts.
- [x] Footer links and themes remain correct.
- [x] Focused WebKit shell/search/theme contract passes.

## Regression Gate

Shell/Pagefind/theme/smoke specs, Astro check, lint, and build must exit 0.

## Risk Assessment

- Duplicate search listener/dialog if hero adds its own implementation. Enforce repeatable triggers, one dialog, and one delegated handler.
- Header flex overflow at intermediate widths. Test 320, 768, 1024, and 1280.
- Native dialog/disclosure behavior differs across browsers. Run focused Chromium and WebKit contracts; do not add a framework.

## Security Considerations

Pagefind content is build-generated but is still a stored DOM boundary. Construct result DOM with `textContent`, validate URLs as same-origin HTTP(S), and keep any highlight markup out unless a minimal sanitizer is explicitly tested. No CSP/deployment expansion in this plan.

## Unresolved Questions

None.
