---
title: "NameThatUI fidelity refinement"
description: "Deep-TDD refinement of the implemented homepage to match the supplied NameThatUI composition while preserving verified content and production contracts."
status: in-progress
priority: P1
effort: "14h"
branch: feature/namethatui-site-redesign
tags: [feature, frontend, refactor, tdd, critical]
blockedBy: []
blocks: [20260422-phase1-astro-rebuild-implementation]
created: 2026-07-14
---

# NameThatUI Fidelity Refinement

## Overview

Close the measured gap between the current Astro homepage and `nguyennlt NameThatUI Style.dc.html`. Demo owns visual hierarchy, geometry, and token roles; typed repository records own identity, claims, project order, links, and post data. Preserve completed routes, schema, search, theme, newsletter, Pagefind, responsive, and accessibility contracts.

Context: [approved brainstorm](../260714-1619-namethatui-fidelity-brainstorm/brainstorm-report.md), [brainstorm red-team](../260714-1619-namethatui-fidelity-brainstorm/reports/red-team-brainstorm.md), [data-contract research](./research/architecture-data-contracts.md), [deep-TDD/fidelity research](./research/deep-tdd-fidelity.md), [design contract](../../docs/design-guidelines.md).

## Scope Challenge

- Existing code: reuse semantic tokens, author/project loaders, content collection, post route helpers, shell controls, responsive tests, and 112-test unit baseline.
- Minimum change: additive typed fields/helper; measured token roles; header/profile/project composition; one small preview component; focused test updates.
- Complexity: 3 sequential phases, about 22 touched files, one justified new component plus one evidence spec, no new package/service/schema migration.
- Selected mode: **HOLD SCOPE**, explicit `$ak:plan --deep --tdd`. No content/CMS/inner-page expansion.

## Goals

| # | Goal | Priority |
| --- | --- | --- |
| 1 | Lock verified data, deterministic featured selection, and reusable fidelity tokens with tests first | P1 |
| 2 | Match reference header, hero, dashboard, and featured-preview hierarchy without fake content/interactions | P1 |
| 3 | Match project-card anatomy and prove responsive/a11y/shared-contract convergence | P1 |

## Phases

| # | Phase | Status | Effort | Dependency |
| --- | --- | --- | --- | --- |
| 1 | [Design and data contract start](./phase-01-start.md) | Complete | 3h | — |
| 2 | [Header, profile, and featured post](./phase-02-header-profile-and-featured-post.md) | Complete | 5h | Phase 1 |
| 3 | [Projects, responsive hardening, and release gates](./phase-03-projects-responsive-hardening-and-release-gates.md) | Complete | 6h | Phase 2 |

## Dependency Map

`Phase 1 contracts/tokens → Phase 2 shell/profile integration → Phase 3 project UI + broad convergence`

Each phase observes focused red before implementation, ends green, then uses `$ak:git cp` to stage only its allowlist, inspect staged diff/secrets, commit conventionally, and push the current branch.

## Cross-Plan Dependencies

| Relationship | Plan | Reason |
| --- | --- | --- |
| Blocks | `20260422-phase1-astro-rebuild-implementation` | Its pending launch gate must validate final homepage fidelity and keep fixture content explicitly non-production. |
| Follows | `260713-1938-namethatui-site-redesign` | Reuses completed site-wide NameThatUI tokens/shell. |
| Follows | `260713-2250-homepage-profile-and-featured-projects` | Refines its completed homepage/profile/project migration without reversing route/content authority. |

## Shared TDD Rules

1. Record exact failing assertion and focused command before changing its implementation.
2. Never weaken unrelated assertions; update selectors only for an intentional public anatomy change.
3. Prefer pure unit coverage for selection/data; computed DOM/geometry coverage for Astro UI.
4. Screenshots supplement semantics and bounds; no bulk pixel-baseline approval.
5. Current fixtures may power a preview on this branch but remain a documented launch blocker.

## Success Criteria

- [ ] Exact reference semantic colors/depth plus stable 72px section, 360px profile, 24px panel, and 240px media roles are encoded without broad literal duplication.
- [ ] Verified author copy renders in controlled lead/accent hierarchy; `bio`, schema, identity, social, and experience claims remain intact; demo-only claims stay absent.
- [ ] Header exposes `Giới thiệu` root anchor, real search/theme behavior, 34px visible chrome inside at least 44px activation boxes, and Contact through profile/footer.
- [ ] Combined expertise/topics and one collection-backed featured preview reproduce reference hierarchy; empty selection fabricates nothing.
- [ ] Four projects keep repository order and safe URLs, with explicit category, contained media, technology chips, and exactly one external CTA each.
- [ ] 320/768/1280 light/dark bounds, anchor offset, keyboard/focus, theme, search, filters, schema, newsletter, Pagefind, redirects, and inner surfaces do not regress.
- [ ] `pnpm lint`, `pnpm check`, `pnpm test`, `pnpm build`, full Playwright, configured WebKit, and manual visual/reflow review pass.
- [ ] One reviewed planning checkpoint plus three focused implementation checkpoints are secret-free and pushed.

## Rollback

Revert the contiguous three-checkpoint suffix in reverse order. Phase 2 depends on Phase 1 author/selector contracts; never revert only those fields while leaving their Astro consumers. Project category/media contracts live with Phase 3 so its project slice can be reverted independently. Re-run unit, build, homepage/shell/responsive E2E, schema, and redirect checks after rollback. No database or external-state rollback exists.

## Red Team Review

### Session — 2026-07-14

Three hostile lenses produced 17 raw findings; evidence filtering and deduplication retained 11: 1 Critical, 8 High, 2 Medium. Eight accepted (one modified), three rejected after scope/threat-model verification.

| # | Finding | Severity | Disposition | Applied To |
| --- | --- | --- | --- | --- |
| 1 | Hero emphasis silently rewrites authoritative copy | High | Accept | Phase 1–2 |
| 2 | Empty selector has no reachable Astro render proof | High | Accept (modified: selector automation + explicit conditional code-review gate; no test-only public route/dependency) | Phase 2, code review |
| 3 | Phase 2 omits direct Pagefind/filter consumers | High | Accept | Phase 2 |
| 4 | Visual screenshots lack reproducible artifact contract | High | Accept | Phase 3 |
| 5 | Measured header deltas remain unasserted | High | Accept | Phase 2 |
| 6 | Push lacks repository-wide CI/deploy/secret policy changes | High | Reject: feature-branch checkpoint does not deploy; local `$ak:git cp` staged secret/diff gate is in scope; workflow/branch-policy redesign is not | None |
| 7 | Pre-existing JSON-LD serializer permits script terminators | High | Reject: no new untrusted boundary; previously verified trusted compile-time threat model; separate security hardening scope | None |
| 8 | Fixed HTTPS project URLs permit credential-bearing forms | Medium | Reject: exact four approved destinations are already asserted; no new runtime/content trust boundary | None |
| 9 | Shared controls checkpoint before meaningful WebKit proof | High | Accept | Phase 2 |
| 10 | Phase-only rollback leaves project contract residue | Medium | Accept: move project data/media contracts into Phase 3 | Phases 1, 3, rollback |
| 11 | Fixture launch warning is not executable | Critical | Accept | Overlapping launch Phase 10 |

### Whole-Plan Consistency Sweep

- Decision deltas: exact hero copy; direct consumer gates; explicit header roles; project slice ownership; fixture predeploy gate; screenshot artifacts.
- Files reread after patch: `plan.md`, all three phase files, three reviewer reports, overlapping launch `plan.md` and Phase 10.
- Reconciled stale references: 12 across phase ownership, exact hero copy, direct test consumers, WebKit timing, header roles, visual artifacts, rollback, and launch embedded contracts.
- Unresolved contradictions: 0.

## Validation Log

### Session 1 — 2026-07-14

- Trigger: automatic deep-plan validation after red-team patch.
- Tier: Standard (3 phases; Fact Checker + Contract Verifier; 10 claims/phase).
- Questions asked: 0. All decision topics were already resolved by user choice 1 and the approved/red-teamed brainstorm.
- Claims checked: 30.
- Verified: 30 | Failed: 0 | Unverified: 0.

Verified groups:

1. Phase 1 paths, author consumers, scalar `bio` schema use, post helper exports/callers, default `featured`, token test surface, and focused commands.
2. Phase 2 header/search/theme hooks, singleton dialog delegation, storage key, homepage-only dashboard caller, schema count, route helpers, Pagefind/filter direct consumers, and WebKit selection.
3. Phase 3 project loader/type/grid/card consumers, YAML order, exact URL/media tests, two stale `h3 a` selectors, inner-surface consumers, build/Pagefind gate, and launch-plan dependency.

Validation decisions: keep exact `Viết về…` copy; treat optional render omission as selector automation plus mandatory code-review evidence; update all nine theme-label test consumers if the label changes; keep project and media contracts atomic in Phase 3.

## Unresolved Questions

None. User selected visual fidelity with verified content; red-team resolved fixture status, project order, featured precedence, empty state, and unavailable read-time behavior.

<!-- slug: namethatui-fidelity-refinement -->
