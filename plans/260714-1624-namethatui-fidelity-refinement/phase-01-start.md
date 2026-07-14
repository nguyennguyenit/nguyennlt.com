---
phase: 1
title: "Design and data contract start"
status: completed
priority: P1
effort: "3h"
dependencies: []
---

# Phase 1: Design and Data Contract Start

## Context Links

- [Plan](./plan.md)
- [Approved brainstorm](../260714-1619-namethatui-fidelity-brainstorm/brainstorm-report.md)
- [Brainstorm red-team](../260714-1619-namethatui-fidelity-brainstorm/reports/red-team-brainstorm.md)
- [Architecture/data research](./research/architecture-data-contracts.md)
- [Deep-TDD/fidelity research](./research/deep-tdd-fidelity.md)

## Overview

Lock the minimal data and token contracts required by the reference before any component consumes them. Preserve all current consumers, array order, schema/meta copy, and collection behavior.

Baseline 2026-07-14: `pnpm test` 112/112; `pnpm check` 0 errors and 10 existing deprecation hints; focused homepage/design/responsive/shell Chromium 44/44.

## Requirements

- Add required `homepagePositioning: { lead, emphasis }` to `Author`; keep `bio` unchanged.
- Preserve exact verified positioning semantics: lead `AI + SEO + Digital Marketing.`; emphasis `Viết về tech và growth cho thị trường Việt Nam.`
- Add pure generic `selectFeaturedPost()` owning non-draft filtering, stable newest-first order, featured preference, fallback, and `undefined` empty result.
- Add only shared stable reference roles missing from tokens: 72px section space, 360px profile column, and 24px panel gap. Project-specific category/media contracts stay atomic with Phase 3. Do not tokenize header-only shadows/padding.
- Keep `blogSchema`, routes, collection loader, project loader signature, and existing generic helpers unchanged.

## Architecture

```text
authors.ts ── Author.homepagePositioning ──► profile dashboard (Phase 2)
getCollection(blog) ── selectFeaturedPost ──► optional preview (Phase 2)
tokens.css ── shared geometry roles ────────► Phases 2–3
```

The selector returns the newest explicitly featured non-draft entry; if none, newest non-draft; if none, `undefined`. Stable input order resolves equal timestamps. It never mutates input or hardcodes fixture IDs.

## File Inventory

| Action | File | Current size | Change / test impact |
| --- | --- | ---: | --- |
| Modify | `src/lib/authors.ts` | 56 lines | Add/populate nested positioning; all author consumers remain compatible. |
| Modify | `src/lib/posts.ts` | 68 lines | Add one pure generic selector beside existing filters. |
| Modify | `src/styles/tokens.css` | 103 lines | Add three shared stable geometry roles. |
| Modify | `tests/unit/authors.test.ts` | 47 lines | Positioning exactness; preserve bio/claims/fallback. |
| Modify | `tests/unit/post-filters.test.ts` | 122 lines | Selector truth table and non-mutation. |
| Modify | `tests/e2e/design-system.spec.ts` | 268 lines | Computed shared geometry-token values. |

## Interface Checklist

- [x] `Author` remains inferred/exported; `SocialLink` unchanged; all six runtime consumers parse without changes.
- [x] `getAuthor()` fallback behavior and scalar `bio` remain exact.
- [x] `selectFeaturedPost<T>()` accepts real `BlogEntry` and lightweight synthetic unit values without casts.
- [x] `filterNonDraft()` and `sortByDateDesc()` signatures/behavior remain unchanged for category/tag pages.
- [x] `src/content.config.ts` and `blogSchema` remain untouched.

## Tests Before

| Priority | Scenario | Expected red evidence |
| --- | --- | --- |
| Critical | Author has structured exact positioning while `bio`/highlights remain unchanged | `authors.test.ts` fails on missing field. |
| Critical | Selector: empty, all drafts, fallback, older featured over newer unfeatured, multiple featured, ties, draft featured, non-mutation | `post-filters.test.ts` fails on missing export/behavior. |
| High | Three shared semantic geometry tokens compute exact reference values | `design-system.spec.ts` fails on empty computed properties. |
| Medium | Demo-only claims and project reorder remain absent | Existing and extended assertions remain green/red only for intended deltas. |

Focused red commands:

```bash
pnpm exec vitest run tests/unit/authors.test.ts tests/unit/post-filters.test.ts tests/unit/content-schema.test.ts
pnpm exec playwright test tests/e2e/design-system.spec.ts --project=chromium
```

Record failure count/message in the phase report before source edits.

## Refactor / Implementation Steps

1. Write all Phase 1 failing tests; prove failures correspond only to missing contracts.
2. Add `homepagePositioning` required nested Zod field and sole record values. Do not split `bio` at render time.
3. Implement `selectFeaturedPost()` by composing existing filter/sort helpers; preserve stable tie order and readonly input.
4. Add three shared semantic geometry tokens and extend computed-token contract. Keep project-only media and one-use header chrome values out of this phase.
5. Run focused green gates, then regressions. Refactor only duplication revealed by tests.

## Tests After

- `tests/unit/content-schema.test.ts`: `featured` default remains false.
- `tests/unit/homepage-assets.test.ts`: author/project media contracts remain intact.
- `pnpm check`: all source consumers compile with additive fields; no new hints/errors.
- Search confirms no fixture ID, project sorting, punctuation splitting, or read-time helper added.

## Dependency Map

| Output | Consumer | Gate before handoff |
| --- | --- | --- |
| `homepagePositioning` | Phase 2 profile hero | Author unit + Astro check green. |
| `selectFeaturedPost()` | Phase 2 homepage | Full selector matrix green. |
| Shared geometry tokens | Phases 2–3 | Computed token E2E green in both themes where applicable. |

## Regression Gate

```bash
pnpm exec vitest run tests/unit/authors.test.ts tests/unit/post-filters.test.ts tests/unit/content-schema.test.ts tests/unit/homepage-assets.test.ts
pnpm check
pnpm exec playwright test tests/e2e/design-system.spec.ts --project=chromium
```

## Todo

- [x] Observe and record focused red tests.
- [x] Implement author/post/shared-token contracts.
- [x] Pass focused and regression gates.
- [x] Review diff for data reorder, fabricated claims, schema drift, and secrets.
- [x] `$ak:git cp` checkpoint: `feat(design): add homepage data and layout contracts`.

## Success Criteria

- [x] Every new contract is exact, typed, tested, additive, and consumed only in later phases.
- [x] Existing content/schema/route consumers remain green; input/order preservation is proven.
- [x] Phase checkpoint is focused, secret-free, pushed, and Phase 2 is unblocked.

## Risk Assessment and Rollback

Required author fields can break the build if data is not populated atomically. Commit tests, schema, and record together. Roll back this entire checkpoint if parsing fails; do not leave optional fallback fields that hide incomplete content.

## Security Considerations

No runtime input boundary changes. Existing project HTTPS/media constraints remain untouched in this phase.
