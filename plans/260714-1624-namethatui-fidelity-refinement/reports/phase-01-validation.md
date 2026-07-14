# Phase 1 Validation

Date: 2026-07-14

## Red Evidence

- Unit command: `pnpm exec vitest run tests/unit/authors.test.ts tests/unit/post-filters.test.ts tests/unit/content-schema.test.ts`
- Result before implementation: 5 intended failures, 22 passes.
- Cause: missing `homepagePositioning` and missing `selectFeaturedPost()` export/behavior.
- Browser command: `pnpm exec playwright test tests/e2e/design-system.spec.ts --project=chromium`
- Result before implementation: 1 intended failure, 6 passes.
- Cause: `--section-space`, `--profile-column`, and `--panel-gap` computed as empty values.

## Green Evidence

- Focused/regression Vitest: 35/35 passed.
- Astro check: 0 errors, 0 warnings, 10 pre-existing deprecation hints.
- Chromium design-system E2E: 7/7 passed.
- `git diff --check`: passed after cleaning planning-report whitespace.

## Scope Review

- Scalar `bio`, author fallback, social records, highlights, and project ordering remain unchanged.
- The selector is generic and non-mutating, with empty, all-draft, fallback, featured precedence, equal-date stability, and draft-featured coverage.
- Only the three shared geometry roles entered `tokens.css`; project-specific roles remain in Phase 3.
- `src/content.config.ts`, routes, project records, and collection loader remain untouched.

The independent tester reported that Phase 1 line 29 used `Tech và growth…`; direct source verification showed the line already reads the authoritative `Viết về tech và growth…`, matching implementation and tests. No correction was required.
