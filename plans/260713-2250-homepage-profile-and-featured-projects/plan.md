---
title: 'Homepage profile and featured projects'
description: 'TDD migration of About and Projects into the updated NameThatUI homepage with real media, typed data, and permanent redirects.'
status: completed
priority: P1
effort: '16h'
branch: feature/namethatui-site-redesign
tags: [feature, frontend, refactor, seo, tdd, critical]
blockedBy: []
blocks: [20260422-phase1-astro-rebuild-implementation]
created: 2026-07-13
---

# Homepage Profile and Featured Projects

## Overview

Extend the completed NameThatUI browser redesign with the approved reference header, profile dashboard, and four real featured projects. Make `/` the canonical profile/portfolio surface; remove `/about` and `/projects` Astro pages only after their authority/content moves to homepage, then preserve inbound traffic through Cloudflare `301` redirects.

Context: [approved brainstorm](../260713-2248-home-profile-projects-brainstorm/brainstorm-report.md), [architecture/content/SEO research](./research/architecture-content-seo-report.md), [deep TDD/a11y research](./research/deep-tdd-accessibility-report.md), [verified media manifest](./research/user-supplied-assets.md), [design contract](../../docs/design-guidelines.md).

## Scope Challenge

- Existing code: reuse tokens, shell/search/theme, author/project loaders, `ProjectCard`, `SocialLinks`, schema builders, post grid, newsletter, and deployment redirects.
- Minimum change: typed media/profile data; four assets/projects; new homepage sections; header delta; Person schema migration; two route deletions/redirects; affected tests/docs.
- Complexity: four sequential phases because data/media feed tokens/header, homepage, then route migration. Two focused components and one shared media type are justified boundaries.
- Selected mode: HOLD SCOPE. Deep TDD, no adjacent features or fabricated content.

## Goals

| #   | Goal                                                                                                          | Priority |
| --- | ------------------------------------------------------------------------------------------------------------- | -------- |
| 1   | Establish typed, optimized, user-supplied profile/project media and content                                   | P1       |
| 2   | Add approved semantic depth/panel tokens and update header without shell regressions                          | P1       |
| 3   | Render accessible profile dashboard, four featured projects, and canonical Person schema on `/`               | P1       |
| 4   | Remove old pages safely, redirect inbound routes, reconcile artifacts/tests/docs, and prove release readiness | P1       |

## Phases

| #   | Phase                                                                                          | Status    |
| --- | ---------------------------------------------------------------------------------------------- | --------- |
| 1   | [Baseline, media, and typed content](./phase-01-start.md)                                      | Completed |
| 2   | [Design tokens and header](./phase-02-design-tokens-and-header.md)                             | Completed |
| 3   | [Homepage profile and featured projects](./phase-03-homepage-profile-and-featured-projects.md) | Completed |
| 4   | [Route migration and hardening](./phase-04-route-migration-and-hardening.md)                   | Completed |

## Dependency Map

`Phase 1 → Phase 2 → Phase 3 → Phase 4`

Data/media contracts precede UI. Header and tokens stabilize before homepage composition. Authority content and Person schema must exist on `/` before old pages are deleted. Each phase ends green and is checkpointed with `$ak:git cp`; stage only its file allowlist, inspect staged diff/secrets, commit conventionally, and push the current branch.

## Cross-Plan Dependencies

| Relationship | Plan                                           | Reason                                                                                                                          |
| ------------ | ---------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------- |
| Blocks       | `20260422-phase1-astro-rebuild-implementation` | Pending launch checks still require old About/Projects routes and must be reconciled before release sign-off.                   |
| Follows      | `260713-1938-namethatui-site-redesign`         | Completed NameThatUI tokens/shell are the base; this plan intentionally supersedes only its preserve-About/Projects assumption. |

## Shared TDD Rules

1. Observe focused tests fail for the intended missing contract before implementation.
2. Implement the smallest coherent layer; do not weaken unrelated assertions.
3. Run focused tests, then `pnpm lint`, `pnpm check`, `pnpm test`, and `pnpm build` whenever a shared contract changes.
4. Keep Cloudflare redirect HTTP assertions production-only; local Astro proves file/build contracts and 404 only.
5. No arbitrary waits, broad status-code allowances, generated placeholders, or screenshot snapshots as substitutes for semantic checks.

## Success Criteria

- [x] Homepage header/profile/projects match the approved updated reference at 320/768/1280px in light and dark.
- [x] Profile uses authoritative Nguyễn Lê Thái Nguyên / Nguyễn NLT data, supplied avatar, GitHub/LinkedIn, and no fabricated availability/location/title.
- [x] GoClaw, MultiClaude, Sapo MCP, and Pancake MCP render in approved order with supplied contained media and safe links.
- [x] Homepage emits exactly one Person, one WebSite, and one Organization entity with homepage canonical URLs.
- [x] About and Projects are absent from navigation, Astro output, sitemap, and Pagefind; exact permanent Cloudflare rules cover slash and non-slash variants. Deployed HTTP proof remains a launch gate, not a local implementation claim.
- [x] Posts, filters, search, theme, newsletter, articles, legal routes, SEO, and build artifacts do not regress.
- [x] Lint, Astro check, 83+ unit tests, production build, full Playwright, and focused WebKit pass; manual keyboard/theme/zoom/image review remains an explicit pre-launch gate when an interactive browser is available.
- [x] Four phase checkpoint commits are focused, secret-free, and pushed.

## Rollback

Rollback the contiguous four-phase suffix in reverse order or restore the previous Cloudflare Pages deployment. Never restore only route pages while leaving duplicate Person schema, or remove redirects while old routes are absent. A cached `301` cannot be revoked reliably; recovery must restore content at `/`, reinstate old pages where useful, monitor Search Console, and communicate corrected destinations. Re-run homepage schema, route status, sitemap, navigation, and smoke checks as one consistency set.

## Red Team Review

### Session — 2026-07-13

Three hostile lenses produced 20 raw findings. Evidence filter/deduplication/cap retained 15: 1 Critical, 7 High, 7 Medium. Fourteen accepted (three modified to scope); one rejected after threat-model verification.

| #   | Finding                                                    | Severity | Disposition                                                                                                   | Applied To            |
| --- | ---------------------------------------------------------- | -------- | ------------------------------------------------------------------------------------------------------------- | --------------------- |
| 1   | Structured avatar breaks live `AuthorCard` consumer        | Critical | Accept                                                                                                        | Phase 1               |
| 2   | Phase 1 mutates still-live Projects route                  | High     | Accept                                                                                                        | Phases 1, 4; research |
| 3   | Conversation media input is ephemeral                      | High     | Accept                                                                                                        | Phase 1; manifest     |
| 4   | Author social URLs lack build-time HTTPS validation        | High     | Accept                                                                                                        | Phase 1               |
| 5   | WebKit project cannot select homepage specs                | High     | Accept                                                                                                        | Phase 3               |
| 6   | Redirect behavior cannot be proven locally                 | High     | Accept (modified: launch remains blocked; no unauthorized deploy)                                             | Plan, Phase 4         |
| 7   | Pagefind exclusion has no result-level assertion           | High     | Accept                                                                                                        | Phase 4               |
| 8   | Production smoke accepts lookalike origins                 | High     | Accept                                                                                                        | Phase 4               |
| 9   | JSON-LD `set:html` can serialize script terminators        | Medium   | Reject (existing trusted build-time author data already feeds Person schema; no new untrusted input boundary) | None                  |
| 10  | Root-relative media grammar permits ambiguous/remote forms | Medium   | Accept (path grammar + canonical containment, no symlink framework)                                           | Phase 1               |
| 11  | Public media lacks metadata/privacy gate                   | Medium   | Accept                                                                                                        | Phase 1               |
| 12  | Tracked manifest persisted machine-local temp paths        | Medium   | Accept                                                                                                        | Manifest, Phase 1     |
| 13  | Cached permanent redirects make rollback incomplete        | Medium   | Accept                                                                                                        | Plan rollback         |
| 14  | About content deletion lacks claim migration map           | Medium   | Accept                                                                                                        | Phases 3, 4           |
| 15  | Footer duplicates canonical author socials                 | Medium   | Accept                                                                                                        | Phase 4               |

### Whole-Plan Consistency Sweep

- Files reread: `plan.md`, all four phase files, three red-team reports, both research reports, media manifest.
- Decision deltas checked: structured avatar consumer, staged featured data, verified attachment lifecycle, exact-origin production config, WebKit selection, Pagefind exclusion, launch-gated redirects, claim migration, canonical footer socials.
- Reconciled stale references: 19.
- Rejected concern verification: JSON-LD currently serializes trusted compile-time `authors.ts` data on `/about`; migration changes canonical placement, not trust boundary. A serializer hardening task requires separate scope/evidence.
- Unresolved contradictions: 0.

## Validation Log

### Verification Results — 2026-07-13

- Tier: Standard (4 phases; Fact Checker + Contract Verifier).
- Claims checked: 44.
- Verified: 42 | Failed: 2 | Unverified: 0.
- Failure 1: `loadProjects()` currently defaults to `src/content/pages/projects.yaml` (`src/lib/projects.ts`), so deleting that YAML without retargeting/removing the default would break remaining callers/tests. Patched Phase 4 inventory/checklist/steps.
- Failure 2: production redirect tests assumed `Location` serializes exactly `/`; a valid edge may return an absolute same-origin root. Patched Phase 4 to resolve/validate origin and pathname.
- Baseline evidence: `pnpm test` passed 83/83; `pnpm check` returned 0 errors and 11 existing deprecation hints on 2026-07-13.

### Confirmed Decisions

- Scope remains approved HOLD: no new CMS, deploy action, fabricated content, or unrelated serializer refactor.
- Featured data is staged separately until homepage is live; old route remains green through Phase 3.
- Local implementation proves config/build contracts; pending launch plan owns deployed redirect proof.
- Existing demo posts remain fixtures and a separate launch prerequisite.

### Whole-Plan Consistency Sweep

- Files reread: `plan.md`, four phase files, three research reports, three red-team reports, overlapping in-progress launch `plan.md`.
- Decision deltas checked: 11.
- Reconciled stale references: 7 after red-team sweep, including loader ownership and redirect-location normalization.
- Unresolved contradictions: 0.

## Unresolved Questions

None.

<!-- slug: homepage-profile-and-featured-projects -->
