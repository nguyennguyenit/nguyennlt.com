---
phase: 1
title: 'Foundation and Delivery Contracts'
status: pending
priority: P1
effort: '3-4 days'
dependencies: []
---

# Phase 1: Foundation and Delivery Contracts

## Overview

Create the isolated Studio build boundary, shared content contracts and deployment triggers required before adding credentials or write behavior.

## Requirements

- Functional: Studio has an independent Vite build and Worker deployment target.
- Functional: content-only changes trigger the public Pages workflow.
- Non-functional: public site output and current content routes remain unchanged.
- Non-functional: shared schema/path logic is framework-independent and unit-testable.

## Architecture

Use a root-managed Vite/Preact build under `apps/studio/`; serve its output from a separate `workers/studio` Worker. Keep pure domain code in `src/lib/studio/**`, matching the existing newsletter thin-worker pattern. The Studio host is separate, but repository dependencies remain managed by the root pnpm lockfile.

## Related code files

- Create: `apps/studio/index.html`
- Create: `apps/studio/vite.config.ts`
- Create: `apps/studio/src/main.tsx`
- Create: `apps/studio/src/styles.css`
- Create: `workers/studio/src/index.ts`
- Create: `workers/studio/wrangler.toml`
- Create: `src/lib/studio/content-paths.ts`
- Create: `src/lib/studio/contracts.ts`
- Create: `tests/unit/studio-content-paths.test.ts`
- Create: `.github/workflows/deploy-studio.yml`
- Modify: `package.json`
- Modify: `pnpm-lock.yaml`
- Modify: `.github/workflows/deploy-pages.yml`
- Modify: `.github/workflows/ci.yml`

## Implementation steps

1. Add only the dependencies required by the chosen UI/editor stack and scripts `studio:dev`, `studio:build`, `studio:check`.
2. Scaffold an accessible shell that builds without write credentials and can be served as Worker static assets.
3. Define API request/response, article identifier, publish state and error contracts in pure TypeScript.
4. Implement category-to-directory, filename, article image root and path-traversal rules using existing category helpers where appropriate.
5. Correct `Deploy Pages` path filtering so blog Markdown/MDX and blog images trigger production, while plans/docs/worker-only changes may remain ignored.
6. Add Studio deployment workflow scoped to Studio files; keep Worker secrets outside GitHub and source control.
7. Extend CI to typecheck and build the Studio bundle without deploying it.

## Success criteria

- [ ] `pnpm studio:build` produces only Studio static assets.
- [ ] Existing `pnpm build` output is unchanged for public routes.
- [ ] Unit tests reject traversal, invalid category, invalid extension and cross-article media paths.
- [ ] Workflow trigger tests or assertions prove `src/content/blog/**/*.md{,x}` and `public/images/blog/**` cause Pages deployment.
- [ ] Studio Worker deployment is isolated from the newsletter Worker.

## Risk assessment

The largest risk is coupling Studio dependencies into the public bundle. Guard with separate Vite entry/build output and build-artifact tests. Do not introduce a workspace migration unless root dependency management proves insufficient.

## Security considerations

No credential or mutation logic ships in this phase. Add restrictive default CSP/headers and ensure the static bundle contains no environment secrets.

## Validation

```bash
pnpm studio:build
pnpm build
pnpm test -- studio-content-paths
pnpm lint
pnpm check
```
