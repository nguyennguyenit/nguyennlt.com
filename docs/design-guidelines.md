# NameThatUI Design Guidelines

This document defines the browser-rendered design contract for `nguyennlt.com`. The source of truth is `src/styles/tokens.css`; components should consume semantic tokens rather than duplicating palette values.

## Theme contract

- Light is the first-visit default, even when the operating system prefers dark.
- A user-selected theme is persisted in local storage under `theme` as `light` or `dark`.
- The shared head bootstrap applies a stored dark choice before body markup renders.
- `html.dark` overrides every semantic color used by browser surfaces. Do not add dark-only component literals.
- Meaningful text uses `--color-ink` or `--color-muted`. `--color-faint` is decorative only.

Core palette:

| Role          | Light     | Dark      |
| ------------- | --------- | --------- |
| Accent        | `#2563EB` | `#4C8DFF` |
| Background    | `#FAFAFA` | `#0E0E10` |
| Card          | `#FFFFFF` | `#17171A` |
| Ink           | `#111111` | `#F2F2F3` |
| Muted         | `#6B6B70` | `#9A9A9E` |
| Strong border | `#E5E5E3` | `#2A2A2E` |

## Typography

- Use self-hosted Be Vietnam Pro for display and body text: regular `400` and bold `700`.
- Use the system mono stack for paths, dates, badges, labels, and keyboard hints.
- Do not introduce serif body or interface styling.
- Headings use balanced wrapping; body copy uses pretty wrapping.
- Article prose is capped by `--container-prose` at 680px.

## Geometry and composition

- Shared shell: `--container-shell`, 1240px.
- Homepage profile: a structured 720px positioning hero precedes the dashboard; the portrait card is full-width at 320px, centered at a maximum 360px through the one-column tablet state, then becomes a 360px column beside the flexible dashboard from 1024px.
- The dashboard keeps verified introduction/highlight copy, combines expertise and topics, and conditionally renders one collection-backed featured-post preview. An empty selection omits the whole preview panel.
- Featured projects: one column through 768px and two columns from 1024px. Each card stacks below 768px, then uses a 44/56 media/content split with a contained 240px media frame.
- New profile/project panels use `--radius-panel`; tile, search, and chip depth use their semantic shadow tokens in both themes.
- Header: `--header-height`, 56px, sticky and translucent. Compact search/theme controls keep 34px visible chrome inside at least 44px semantic hit targets.
- Homepage grid: one column at 320px, two from 768px, three from 1280px.
- Article headings reserve space for the sticky header. Reading progress sits at the header's lower edge; sticky article navigation uses the same height contract.
- Reuse radius, spacing, shadow, motion, and category-gradient tokens from `tokens.css`.

## Components and interaction

- Controls and primary links must have a minimum 44px touch target where they are used as standalone controls.
- All interactive elements require the shared visible `:focus-visible` outline.
- Respect `prefers-reduced-motion`; nonessential motion collapses to near-zero duration and reading progress is hidden.
- Search triggers are repeatable, but the Pagefind dialog and its IDs are singletons.
- Homepage filters are progressive enhancement: every post is server-rendered and visible without JavaScript. Buttons use mutually exclusive `aria-pressed` state and update a polite live result count.
- Cards use semantic articles and real links. Category colors are decorative; content and routes come from existing entries and helpers.
- Featured project cards expose the closed `AI/ML` or `MCP` category, preserve GoClaw → MultiClaude → Sapo MCP → Pancake MCP order, and provide exactly one descriptive external CTA.
- External social and project links preserve their current `target` and `rel` contracts.

## Content and integration boundaries

- The homepage is the canonical profile and portfolio surface. `/about` and `/projects` are retired Astro routes with permanent Cloudflare Pages redirects to `/`.
- Profile/project components consume typed author and featured-project records. Do not duplicate identity, social URLs, project URLs, or media metadata in markup.
- Keep Pagefind indexing, newsletter backend, deployment, and OG generation unchanged unless a scoped feature explicitly updates their contracts.
- Newsletter field names, `data-*` hooks, live status, Turnstile, and worker request behavior are public integration contracts.
- The current three blog posts are demo fixtures. Do not fabricate more posts to fill the visual grid; real editorial content is a separate launch prerequisite.

## Verification

Before shipping a design change, run:

```bash
pnpm lint
pnpm check
pnpm test
pnpm build
pnpm test:e2e
```

Also inspect representative home, pillar, article, contact, and legal surfaces at 320px, 768px, and 1280px in light and dark. Verify keyboard flow, visible focus, no horizontal overflow, contained project media, article measure, sticky-header offsets, and reduced-motion behavior.
