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
pnpm skills:sync  # copy .agents/skills → .claude/.cursor
pnpm skills:check # fail if those mirrors drifted
```

## Requirements

- Node >= 22.12.0 (see `.nvmrc`)
- pnpm >= 10

## Structure

See `plans/260713-1938-namethatui-site-redesign/plan.md` for the redesign plan and `plans/20260422-phase1-astro-rebuild-implementation/plan.md` for the broader rebuild roadmap.

## Content readiness

The three current blog entries are demo fixtures used to verify rendering and tests. Replace them with reviewed editorial content before the separate launch plan is completed; do not represent them as production articles.
