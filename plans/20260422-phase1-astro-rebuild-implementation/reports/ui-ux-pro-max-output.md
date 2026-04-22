# ui-ux-pro-max output — Phase 02 artifact

Skill invocation deferred (per risk mitigation: time-box + fall back to brainstorm tokens). Author to revisit before launch if desired.

## Direction
Editorial Minimal · dark default · serif body · sans headings.

## Finalized tokens (Phase 02)

| Token | Dark | Light | Note |
|---|---|---|---|
| `--color-bg` | `#0F0F10` | `#FAFAF8` | |
| `--color-surface` | `#1A1A1C` | `#FFFFFF` | |
| `--color-ink` | `#EDEDEE` | `#111111` | contrast ≥ 13:1 |
| `--color-muted` | `#9A9A9E` | `#6B6B70` | ≥ 4.5:1 body |
| `--color-border` | `#2A2A2D` | `#E5E5E3` | |
| `--color-accent` | `#E5B341` (saffron) | `#8A5E0A` (burnt amber) | **Provisional** — revisit |

Saffron chosen as a niche-neutral editorial accent (warm, authority, distinct from tech-blue glut). Dark-mode contrast on `#0F0F10` ≈ 9.4:1; light-mode darker variant on `#FAFAF8` ≈ 6.8:1 — both pass AA for text.

## Typography stack
- Serif body: Charter → Source Serif 4 → Georgia
- Sans heading/UI: Inter → system-ui
- Mono meta/code: JetBrains Mono → ui-monospace
- VN diacritic: Be Vietnam Pro (applied via `:lang(vi)`)

## Spacing / radius
4/8/12/16/24/32/48/64 px; radius 4–6 px (subtle).

## Motion
All transitions ≤ 200 ms; `prefers-reduced-motion` drops to 0.01 ms.

## Deferred
- Logo / wordmark — revisit at Phase 4 when header is built
- Font self-host (`public/fonts/`) — Phase 2 leaves system fallbacks; self-host arrives with OG image font in Phase 6
- Accent lock-in — optional ui-ux-pro-max re-run before launch

## Unresolved
- Saffron accent final? (stakeholder sign-off)
- Logo mark?
