# nguyennlt.com

Astro 6 + Tailwind v4 rebuild of `nguyennlt.com`. Editorial-Minimal dark-default design, static-first, Cloudflare Pages.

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
pnpm format       # prettier write
```

## Requirements
- Node >= 22.12.0 (see `.nvmrc`)
- pnpm >= 10

## Structure
See `plans/20260422-phase1-astro-rebuild-implementation/plan.md` for the full rebuild roadmap.
