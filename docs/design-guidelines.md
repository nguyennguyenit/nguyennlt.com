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
- Article titles use standard wrapping so they fill the measure instead of
  breaking early. Other headings use balanced wrapping. Body copy uses standard wrapping
  so WebKit does not balance prose into visibly narrow lines on mobile.
- Article prose is capped by `--container-prose` at 680px.
- Article image captions are italic, smaller than body copy, centered, and sit
  tightly under the image. They come from the italic paragraph immediately after
  a Markdown image and render as `figcaption`.

## Geometry and composition

- Shared shell: `--container-shell`, 1240px.
- Homepage profile: a structured 720px positioning hero precedes the dashboard; the portrait card is full-width at 320px, centered at a maximum 360px through the one-column tablet state, then becomes a 360px column beside the flexible dashboard from 1024px.
- The dashboard keeps verified introduction/highlight copy, combines expertise and topics, and conditionally renders one collection-backed featured-post preview. An empty selection omits the whole preview panel.
- Featured projects: one column through 768px and two columns from 1024px. Each card stacks below 768px, then uses a 44/56 media/content split with an 18px inset around a cropped, rounded 240px media frame. Technology labels are compact, non-interactive monospace chips rather than shared 44px controls.
- New profile/project panels use `--radius-panel`; tile, search, and chip depth use their semantic shadow tokens in both themes.
- Header: `--header-height`, 56px, sticky and translucent. Compact search/theme controls keep 34px visible chrome inside at least 44px semantic hit targets.
- Homepage grid: one column at 320px, two from 768px, three from 1280px.
- Homepage article cards and the featured-post preview reuse a non-empty article `ogImage` as a decorative cover; tile cards preserve the full asset, the featured preview may crop within its audited safe area, and absent covers retain the category-gradient fallback.
- Homepage newsletter: the `footer` variant uses the 1240px shell, a 48px-gap two-column desktop grid, and a single-column mobile stack. Its 54px form shell and 40px visual submit chrome consume `--newsletter-form-height` and `--newsletter-button-height`; the submit target remains at least 44px.
- Article headings reserve space for the sticky header. Reading progress sits at the header's lower edge; sticky article navigation uses the same height contract.
- Reuse radius, spacing, shadow, motion, and category-gradient tokens from `tokens.css`.

## Components and interaction

- Controls and primary links must have a minimum 44px touch target where they are used as standalone controls.
- Homepage profile destinations use 44px icon-only links; each link must retain an accessible name and matching tooltip while keeping the SVG decorative.
- All interactive elements require the shared visible `:focus-visible` outline.
- Respect `prefers-reduced-motion`; nonessential motion collapses to near-zero duration and reading progress is hidden.
- Search triggers are repeatable, but the Pagefind dialog and its IDs are singletons.
- Homepage filters are progressive enhancement: every post is server-rendered and visible without JavaScript. Buttons use mutually exclusive `aria-pressed` state and update a polite live result count.
- Cards use semantic articles and real links. Category colors are decorative; content and routes come from existing entries and helpers.
- Featured project cards expose the closed `AI/ML` or `MCP` category, preserve GoClaw → MultiClaude → Sapo MCP → Pancake MCP order, and provide exactly one descriptive external CTA. GitHub destinations use “View Code” with the GitHub mark; other HTTPS destinations use “View Project” with the external-link mark. The compact visual CTA retains at least a 44px effective hit area.
- External social and project links preserve their current `target` and `rel` contracts.
- The shared footer keeps the reference primary hierarchy while retaining privacy, terms, and disclosure as a subordinate legal group.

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
