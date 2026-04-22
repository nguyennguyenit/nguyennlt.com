# Phase 01 — Project Setup & Testing Foundation

## Context Links
- Research: `../20260422-brainstorm-nguyennlt-astro-rebuild/research/astro-tailwind-setup.md` (§1, §2, §6)
- Brainstorm: `../20260422-brainstorm-nguyennlt-astro-rebuild/brainstorm-report.md` §4.3

## Overview
- **Priority:** P1 (blocks everything)
- **Status:** ✅ done (2026-04-22)
- **Effort:** 4h
- **Brief:** Bootstrap Astro 5 + TS strict + Tailwind v4 (Vite plugin) + Vitest (happy-dom) + Playwright. Establish kebab-case conventions, `tests/` tree, lint/format, git hygiene. TDD infra ready so all later phases write tests first.

## Key Insights
- `@astrojs/tailwind` is **deprecated** — use Tailwind's native Vite plugin + `@import "tailwindcss"` in CSS.
- Astro 5 default tsconfig preset is `strict`. Keep it; add `paths` aliases.
- Node v22.12.0+ required (even major only).
- Happy-dom is the environment; don't confuse with a test framework.

## Requirements
**Functional**
- `pnpm dev` runs Astro dev server.
- `pnpm test` runs Vitest; `pnpm test:e2e` runs Playwright; `pnpm build` produces `dist/`.
- `pnpm lint` (ESLint + astro-eslint-parser) + `pnpm format` (Prettier + prettier-plugin-astro) pass on empty project.

**Non-functional**
- TS strict, no `any` in new code.
- Aliases `@/`, `@components/`, `@layouts/`, `@styles/`, `@utils/`.
- All source files kebab-case, < 200 lines.

## Architecture
```
/
├── src/
│   ├── components/ (empty placeholder)
│   ├── layouts/
│   ├── pages/
│   │   └── index.astro (hello-world, removed in Phase 7)
│   ├── styles/global.css
│   └── env.d.ts
├── tests/
│   ├── unit/sanity.test.ts
│   ├── e2e/smoke.spec.ts
│   └── fixtures/
├── astro.config.mjs
├── tsconfig.json
├── vitest.config.ts
├── playwright.config.ts
├── .eslintrc.cjs / eslint.config.js
├── .prettierrc
├── .gitignore
├── .env.example
└── package.json
```

## Related Code Files
**Create:** `package.json`, `astro.config.mjs`, `tsconfig.json`, `vitest.config.ts`, `playwright.config.ts`, `vitest.setup.ts`, `src/styles/global.css`, `src/pages/index.astro`, `tests/unit/sanity.test.ts`, `tests/e2e/smoke.spec.ts`, `.gitignore`, `.prettierrc`, `.eslintrc.cjs`, `.env.example`, `README.md`.
**Modify:** none (greenfield).
**Delete:** none.

## Implementation Steps (TDD)

1. **Init repo**
   ```bash
   cd /Users/plateau/Project/nguyennlt.com
   git init -b main   # if not already
   pnpm create astro@latest . -- --template minimal --typescript strict --install --no-git
   ```
2. **Test first — `tests/unit/sanity.test.ts`** (RED)
   ```ts
   import { describe, it, expect } from 'vitest';
   describe('toolchain', () => {
     it('runs vitest with happy-dom', () => {
       expect(typeof window).toBe('object');
     });
   });
   ```
3. **Install test deps → make sanity GREEN**
   ```bash
   pnpm add -D vitest happy-dom @playwright/test
   pnpm exec playwright install --with-deps chromium
   ```
   **Vitest scope rule (locked):** Vitest covers ONLY `src/lib/**/*.ts` pure TS functions. `.astro` component behaviour is tested via Playwright e2e — do NOT attempt DOM assertions on Astro SFC output in Vitest (no loader exists; happy-dom sees only the runtime HTML we hand-build). This rule eliminates the need for `@testing-library/dom`.
4. **Write `vitest.config.ts`** — environment `happy-dom`, globals true, coverage v8, setupFiles `./vitest.setup.ts`. Verify `pnpm test` passes.
5. **Test first — `tests/e2e/smoke.spec.ts`** (RED)
   ```ts
   import { test, expect } from '@playwright/test';
   test('homepage renders', async ({ page }) => {
     await page.goto('/');
     await expect(page).toHaveTitle(/nguyennlt/i);
   });
   ```
6. **Implement** `src/pages/index.astro` returning `<title>nguyennlt.com</title>` placeholder; `playwright.config.ts` with:
   ```ts
   webServer: {
     command: 'pnpm build && pnpm preview',
     port: 4321,
     reuseExistingServer: !process.env.CI,
     timeout: 120_000,
   }
   ```
   Build-then-preview ensures e2e always runs against a fresh static build (matches production). Run `pnpm test:e2e` → GREEN.
7. **Tailwind v4 install**
   ```bash
   pnpm add -D tailwindcss @tailwindcss/vite @tailwindcss/typography
   ```
   `astro.config.mjs`:
   ```js
   import { defineConfig } from 'astro/config';
   import tailwindcss from '@tailwindcss/vite';
   export default defineConfig({
     site: 'https://nguyennlt.com',
     trailingSlash: 'ignore', // explicit: canonical = no trailing slash
     vite: { plugins: [tailwindcss()] },
   });
   ```
   `src/styles/global.css`:
   ```css
   @import "tailwindcss";
   @plugin "@tailwindcss/typography";
   ```
8. **Test first — Tailwind class compiles** (unit): create `tests/unit/tailwind-build.test.ts` that imports generated CSS fixture (or a snapshot of `pnpm build`) and asserts a utility class exists. GREEN after Tailwind wired.
9. **tsconfig paths** — extend `astro/tsconfigs/strict`, add `baseUrl: src/`, `paths: { "@/*":["./*"], "@components/*":["components/*"], ... }`.
10. **Lint + format** — `pnpm add -D eslint eslint-plugin-astro @typescript-eslint/parser prettier prettier-plugin-astro`. Minimal configs. Add `pnpm lint` / `pnpm format` scripts.
11. **package.json scripts** (final):
    ```json
    { "scripts": {
      "dev":"astro dev","build":"astro build","preview":"astro preview",
      "check":"astro check","test":"vitest run","test:watch":"vitest",
      "test:e2e":"playwright test","lint":"eslint . --ext .ts,.astro",
      "format":"prettier --write ."
    }}
    ```
12. **.gitignore** — `node_modules`, `dist`, `.astro`, `.env`, `.env.local`, `playwright-report`, `test-results`, `coverage`, `.wrangler`, `internal-link-suggestions.md`.
13. **.env.example** — placeholder keys for later phases (MAILERLITE_API_KEY, TURNSTILE_*, INDEXNOW_KEY).
14. **Verify**: `pnpm check && pnpm lint && pnpm test && pnpm build && pnpm test:e2e` all GREEN. Commit.

## Todo List
- [x] `pnpm create astro@latest` init minimal + strict TS
- [x] Install vitest + happy-dom + @playwright/test
- [x] Red sanity unit test → green via vitest.config.ts
- [x] Red smoke e2e test → green via playwright.config.ts + placeholder index.astro
- [x] Install Tailwind v4 Vite plugin; `global.css` with `@import "tailwindcss"`
- [x] TS paths + strict verified via `astro check`
- [x] ESLint + Prettier configured
- [x] `.gitignore` + `.env.example`
- [x] package.json scripts complete
- [x] Full pipeline green; initial commit

## Success Criteria
- `pnpm check && pnpm lint && pnpm test && pnpm build && pnpm test:e2e` all exit 0.
- `dist/` contains HTML with Tailwind CSS bundled.
- Repo has no secrets committed.

## Risk Assessment
| Risk | Likelihood | Impact | Mitigation |
|---|---|---|---|
| Tailwind v4 Vite plugin breaking change mid-phase | Low | Med | Pin versions in lockfile |
| Node <22.12 on CI | Med | High | `engines` field + `.nvmrc` |
| Playwright browser download slow on CI | Med | Low | Cache `~/.cache/ms-playwright` |
| `@astrojs/tailwind` accidentally added | Low | Med | Explicit check in lint (no-deprecated-deps) |

## Security Considerations
- `.env` in `.gitignore`; only `.env.example` committed.
- No secrets in `astro.config.mjs`.
- Pin deps via pnpm lockfile; Dependabot optional (Phase 10).

## Next Steps
- Unblocks: Phase 2 (design system can now consume Tailwind `@theme`), Phase 3 (content collections require Astro running).

## Revision 1 (2026-04-22)
- **H2**: Removed `@testing-library/dom` from deps. Locked Vitest scope to `src/lib/**/*.ts` pure fns only. Component behaviour deferred to Playwright e2e.
- **H1/M9**: Playwright `webServer` now runs `pnpm build && pnpm preview` with `reuseExistingServer: !CI` and 120s timeout — fixes stale-dist risk.
- **L5**: Added `.wrangler` and `internal-link-suggestions.md` to `.gitignore`.

## Revision 2 (2026-04-22 validation session 1)
- **V7**: Explicit `trailingSlash: 'ignore'` in `astro.config.mjs` — canonical URLs without trailing slash. Documents URL policy at project init.
