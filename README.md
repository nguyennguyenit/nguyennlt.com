# nguyennlt.com

Astro 6 + Tailwind v4 rebuild of `nguyennlt.com`. Static-first NameThatUI design system with a light default, complete persisted dark mode, and Cloudflare Pages deployment.

The browser UI uses a blue accent, self-hosted Be Vietnam Pro, mono metadata, a 1240px shell, a 720px search-led homepage hero, responsive card grids, and a 680px article measure. See [docs/design-guidelines.md](docs/design-guidelines.md) for the maintained visual and accessibility contracts.

## Stack

- Astro 6 (static output)
- TypeScript strict
- Tailwind v4 (Vite plugin, CSS-first tokens via `@theme`)
- Vitest + happy-dom (unit; scope: `src/lib/**/*.ts`)
- Playwright (e2e; component + integration behaviour)
- ESLint + Prettier (`prettier-plugin-astro`)

## Scripts

```bash
pnpm dev          # astro dev server
pnpm build        # astro build → dist/
pnpm preview      # serve dist/
pnpm check        # astro check (TS)
pnpm test         # vitest run
pnpm test:watch   # vitest watch
pnpm test:e2e     # playwright test (auto build+preview)
pnpm lint         # eslint .ts,.astro
pnpm mcp:index    # write workers/blog-mcp/generated/posts.json (MCP Worker input)
pnpm skills:sync  # copy .agents/skills → .claude/.cursor
pnpm skills:check # fail if those mirrors drifted
```

## Agent-readable layer

One collector (`src/lib/ai-search/collect-posts.ts`) reads every non-draft post and feeds all of these:

- **Markdown copies**: each post is also served as `/<category>/<slug>.md` (title, description, canonical URL, dates, raw body). Post HTML links it with `<link rel="alternate" type="text/markdown">`. `public/_headers` serves `.md` as `text/markdown`, `X-Robots-Tag: noindex` and `Link: <canonical>; rel="canonical"`; they are kept out of the sitemap and Pagefind.
- **`/llms.txt`, `/llms-full.txt`**: post list (with Markdown links), an `## MCP` section, and the full archive.
- **MCP server**: public, read-only, no auth, at `https://nguyennlt.com/mcp` (tools `search`, `list`, `get`). Code lives in `workers/blog-mcp`; setup for readers is at `/ket-noi-mcp`.
- **`pnpm mcp:index`**: runs the collector and writes `workers/blog-mcp/generated/posts.json`, the main interface between the site and the Worker (the Worker also imports `src/lib/search/phrase-rank.ts` directly). It runs under plain Node type stripping, so modules in the collector's import chain use explicit `.ts` import extensions.

## Requirements

- Node >= 22.12.0 (see `.nvmrc`)
- pnpm >= 10

## Structure

See `plans/260713-1938-namethatui-site-redesign/plan.md` for the redesign plan and `plans/20260422-phase1-astro-rebuild-implementation/plan.md` for the broader rebuild roadmap.

## Content readiness

The three current blog entries are demo fixtures used to verify rendering and tests. Replace them with reviewed editorial content before the separate launch plan is completed; do not represent them as production articles.
