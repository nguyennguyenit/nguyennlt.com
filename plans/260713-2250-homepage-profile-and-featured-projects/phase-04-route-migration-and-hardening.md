---
phase: 4
title: 'Route migration and hardening'
status: completed
priority: P1
effort: '4h'
dependencies: [3]
---

# Phase 4: Route Migration and Hardening

## Context Links

- [Plan](./plan.md)
- [Route/SEO research](./research/architecture-content-seo-report.md#route-and-redirect-sequence)
- `public/_redirects`
- [Pending launch plan](../20260422-phase1-astro-rebuild-implementation/plan.md)

## Overview

After homepage authority and projects are green, delete the old pages/content, add permanent Cloudflare redirects, remove stale internal/generated references, reconcile launch checks/docs, and run the complete release-quality audit.

## Requirements

### Functional

- `/about`, `/about/`, `/projects`, `/projects/` have explicit Cloudflare `301` rules to `/`.
- Astro build emits no About/Projects HTML; local preview returns 404 because it does not apply `_redirects`.
- Removed routes are absent from header/footer, sitemap, Pagefind, Lighthouse live URL list, and 200-page smoke list.
- Production smoke disables redirect following, asserts exact 301/Location, then follows to homepage 200 as a pending launch gate after deployment.

### Non-Functional

- Preserve all WordPress/feed redirect rules.
- Production Playwright parses `PLAYWRIGHT_BASE_URL`, requires the exact HTTPS `nguyennlt.com` origin without credentials/lookalike hostname, and fails early on invalid values.
- Contact/legal/article/search/newsletter/deployment behavior remains unchanged.
- Documentation and pending launch plan match actual routes/schema/QA targets.

## Architecture

Cloudflare Pages owns redirects through `public/_redirects`; Astro owns only live pages. Do not create Astro redirect pages or meta refreshes. Build artifact tests inspect copied rules/no HTML/no sitemap URLs. Production-only tests prove HTTP redirect semantics.

Delete `about.md` only after Phase 3 has migrated the approved claim map: identity/intro, three focus areas, implementation sectors, and writing cadence; Contact retains email/response-time copy, while detailed legacy project URLs are intentionally replaced by the approved technical portfolio. Delete legacy `projects.yaml` after its route disappears; keep `featured-projects.yaml`, `projects.ts`, `ProjectCard`, and `SocialLinks`.

## File Inventory

| File                                                                                                      | Action        |            Rough change | Test impact                                              |
| --------------------------------------------------------------------------------------------------------- | ------------- | ----------------------: | -------------------------------------------------------- |
| `src/pages/about.astro`                                                                                   | Delete        |                61 lines | Route absent; Person already migrated                    |
| `src/pages/projects.astro`                                                                                | Delete        |                32 lines | Route absent; cards already migrated                     |
| `src/content/pages/about.md`                                                                              | Delete        |                22 lines | Orphan removed after typed migration                     |
| `src/content/pages/projects.yaml`                                                                         | Delete        |                14 lines | Legacy route-only portfolio removed                      |
| `src/lib/projects.ts`                                                                                     | Modify        |              3–10 lines | Remove/retarget legacy default after data deletion       |
| `src/components/layout/footer.astro`                                                                      | Modify        |              5–15 lines | Remove About; consume canonical author social URLs       |
| `public/_redirects`                                                                                       | Modify        |              6–10 lines | Four exact permanent rules                               |
| `playwright.config.ts`                                                                                    | Modify        |               1–5 lines | Honor production base URL                                |
| `tests/unit/redirects-config.test.ts`                                                                     | Create        |             35–55 lines | Static redirect contract                                 |
| `tests/unit/sitemap-filter.test.ts`                                                                       | Modify        |              3–10 lines | Retained generic fallback fixture                        |
| `tests/e2e/eeat-pages.spec.ts`                                                                            | Modify/rename |             25–50 lines | Homepage authority/projects; Contact/legal retained      |
| `tests/e2e/route-collision.spec.ts`                                                                       | Modify        |             20–35 lines | Removed local routes 404                                 |
| `tests/e2e/build-artifacts.spec.ts`                                                                       | Modify        |             30–55 lines | No HTML; rules/sitemap absent                            |
| `tests/e2e/production-smoke.spec.ts`                                                                      | Modify        |             25–45 lines | Exact deployed 301 and follow                            |
| `tests/e2e/pagefind-search.spec.ts`                                                                       | Modify        |             15–30 lines | No result URLs for removed routes/legacy content         |
| `tests/e2e/responsive-layout.spec.ts`                                                                     | Modify        |              5–15 lines | Remove obsolete route matrix entries                     |
| `lighthouserc.json`                                                                                       | Modify        |               1–3 lines | Replace `/about` with retained `/contact` or reduce list |
| `docs/design-guidelines.md`                                                                               | Modify        |             10–25 lines | Canonical profile/project/route contract                 |
| `docs/deployment-guide.md`                                                                                | Modify        |              3–10 lines | Homepage manual QA target                                |
| `plans/20260422-phase1-astro-rebuild-implementation/{plan,phase-08-eeat-pages,phase-10-deploy-launch}.md` | Modify        | targeted reconciliation | Launch dependency/route/check truth                      |

## Function and Interface Checklist

- [x] `_redirects`: exact four rules plus all existing legacy/feed rules.
- [x] Playwright `use.baseURL`: exact-origin validated production override with localhost fallback only when env is absent.
- [x] Sitemap/Pagefind integrations: unchanged unless generated evidence proves a stale source.
- [x] `SocialLinks`: retained for Contact despite About directory name.
- [x] `loadFeaturedProjects`/ProjectCard: retained for homepage; after legacy YAML deletion, no exported loader/default path references the removed file.
- [x] Footer social destinations derive from `getAuthor()` rather than duplicate literals.
- [x] Launch plan status remains in-progress; only superseded route/check claims change.

## Test Scenario Matrix

| Priority | Scenario                      | Expected evidence                                                                                                              |
| -------- | ----------------------------- | ------------------------------------------------------------------------------------------------------------------------------ |
| Critical | Old route output removed      | No dist HTML; local no-follow 404                                                                                              |
| Critical | Deployed redirect correct     | Slash/non-slash exact 301; resolved `Location` is same-origin root whether serialized relative/absolute; follow → homepage 200 |
| Critical | Authority survives            | Homepage Person/profile/projects tests green after deletions                                                                   |
| High     | Generated discovery clean     | Sitemap/internal nav contain neither old canonical; Pagefind query/index yields no old route URLs                              |
| High     | Existing rules preserved      | WordPress 410 and feed 301 unit assertions unchanged                                                                           |
| High     | Production smoke targets prod | Config consumes env and skip guard agrees                                                                                      |
| Medium   | Docs/plans accurate           | Searches find old routes only in historical/completed context or redirect tests                                                |

## Tests Before

1. Add redirect-config tests for exact four rules and preservation of legacy rules; observe red.
2. Add local route/build artifact/sitemap absence tests; observe current live pages.
3. Change production smoke from 200 list to exact no-follow redirect contract, normalize relative/absolute `Location` through `new URL`, and first prove config rejects lookalike/malformed origins and targets the exact production origin.
4. Keep Contact/legal and homepage authority tests unchanged.

## Refactor

1. Add redirect rules and environment-aware Playwright base URL.
2. Remove About footer link, pages, and orphaned About/legacy-project content; retarget/remove any loader default that referenced deleted YAML.
3. Update only affected tests/Lighthouse/docs/current launch-plan claims.
4. Build and inspect `dist`/sitemap/Pagefind/internal links; query Pagefind for distinctive removed About/legacy-project terms and reject `/about` or `/projects` result URLs.
5. Do not pretend local preview validates Cloudflare HTTP behavior.

## Tests After

1. `pnpm exec vitest run tests/unit/redirects-config.test.ts tests/unit/projects-data.test.ts tests/unit/authors.test.ts tests/unit/sitemap-filter.test.ts`.
2. `pnpm build` then focused route/artifact/homepage/SEO/authority suites.
3. `pnpm lint && pnpm check && pnpm test && pnpm build && pnpm test:e2e`.
4. Focused WebKit shell/homepage smoke.
5. Manual: 320/768/1280 light/dark; keyboard/reverse; focus; 200% zoom; reduced motion; image decode/contain; no overflow.
6. Launch gate after deployment only: `PLAYWRIGHT_BASE_URL=https://nguyennlt.com pnpm exec playwright test tests/e2e/production-smoke.spec.ts --project=chromium`; record deployed commit/result before launch plan completes.

## Implementation Steps

1. Write/observe red redirect/route/artifact/production-config tests.
2. Implement redirect config, delete routes/content, and clean internal references.
3. Reconcile Lighthouse, maintained docs, and pending launch plan.
4. Run focused then full automated gates and manual review.
5. Run code review; patch all evidence-backed findings and repeat affected/full gates.
6. Inspect/stage Phase 4 allowlist only; secret review.
7. `$ak:git cp` checkpoint: `refactor(routes): consolidate profile and projects on home`.
8. Do not deploy in this plan. Leave the pending launch plan blocked until its authorized deployment records exact redirect smoke evidence.

## Todo

- [x] Write failing redirect/route/artifact tests.
- [x] Add permanent rules and production base-URL wiring.
- [x] Delete old pages/content and stale live links.
- [x] Reconcile maintained docs and pending launch plan.
- [x] Pass full automated and code-review gates; record interactive-browser and production-only gates explicitly.
- [x] Commit and push Phase 4 only.

## Success Criteria

- [x] Local build proves removed Astro routes and clean generated artifacts, including Pagefind exclusion.
- [x] Cloudflare redirect config is deterministic and legacy-safe.
- [x] Full local test suite and review are green; production redirect check remains an explicit unresolved launch gate, not a claimed implementation result.
- [x] Maintained docs and launch plan state match actual implementation.

## Dependency Map

Depends on Phase 3 because homepage must hold authority/projects before deletion. Local implementation completion does not unblock launch: the pending plan still requires deployed redirect evidence, real editorial content, and production QA.

## Risk Assessment

| Risk                                          | Impact              | Mitigation                                                                       |
| --------------------------------------------- | ------------------- | -------------------------------------------------------------------------------- |
| Local tests falsely claim Cloudflare redirect | Release 404         | Static config/build tests locally; exact HTTP test only deployed                 |
| Slash variant misses redirect                 | Broken inbound link | Four explicit rules and unit/production cases                                    |
| Historical plan edits distort record          | Audit confusion     | Update only in-progress launch plan; leave completed historical artifacts intact |
| Production test silently targets localhost    | False green         | Environment-aware config plus request URL evidence                               |

## Rollback Notes

Restore prior Cloudflare deployment or revert Phase 4, then revert Phase 3 if necessary. Re-verify old pages, schema count, sitemap, navigation, and redirect status together.
