---
title: "NameThatUI site redesign"
description: "TDD site-wide adaptation of the approved NameThatUI light/dark design system."
status: complete
priority: P1
effort: "26h"
branch: feature/namethatui-site-redesign
tags: [feature, frontend, refactor, critical]
blockedBy: []
blocks: [20260422-phase1-astro-rebuild-implementation]
created: 2026-07-13
---

# NameThatUI site redesign

## Overview

Replace browser-rendered gold/dark-default editorial UI with the approved NameThatUI blue, sans/mono, light-first system plus complete dark mode. Reuse existing Astro contracts. Deliver responsive, accessible production behavior without changing routes, content schema, SEO/OG generation, Pagefind indexing, newsletter backend, or deployment architecture.

Context: [approved brainstorm](../260713-1932-namethatui-site-redesign-brainstorm/brainstorm-report.md), [architecture research](./research/architecture-report.md), [TDD research](./research/tdd-report.md).

## Goals

| # | Goal | Priority |
|---|------|----------|
| 1 | Encode complete semantic light/dark tokens and local sans typography | P1 |
| 2 | Rebuild shared shell/search/control language while preserving behavior | P1 |
| 3 | Deliver demo-backed homepage hero, filters, cards, and newsletter order | P1 |
| 4 | Align inner surfaces and prove responsive/a11y/business regressions absent | P1 |

## Phases

| # | Phase | Status |
|---|-------|--------|
| 1 | [Establish green baseline](./phase-01-start.md) | Complete |
| 2 | [Design foundation and theme](./phase-02-design-foundation-and-theme.md) | Complete |
| 3 | [Shared shell and search](./phase-03-shared-shell-and-search.md) | Complete |
| 4 | [Homepage composition and tabs](./phase-04-homepage-composition-and-tabs.md) | Complete |
| 5 | [Inner surfaces and hardening](./phase-05-inner-surfaces-and-hardening.md) | Complete |

## Dependency Map

`Phase 1 → Phase 2 → Phase 3 → Phase 4 → Phase 5`

Sequential by design: token names feed shell; shell variants feed homepage; shared visual contracts must stabilize before the inner-page sweep. Each phase ends green and gets its own `ak:git cp` checkpoint. Every checkpoint stages only its phase allowlist, then runs staged name/stat/diff/check and secret review before push.

## Cross-Plan Dependencies

This plan blocks `20260422-phase1-astro-rebuild-implementation` because its remaining launch phase must validate the final redesigned build, Lighthouse state, keyboard flow, and both themes.

## Success Criteria

- [x] Exact approved light and dark token contracts render with a pre-body stored-dark bootstrap and light-safe CSS defaults.
- [x] Homepage matches reference hierarchy with functional search, progressive filters, current demo cards, and newsletter after grid.
- [x] Grid responds 1/2/3 columns; representative pages have no horizontal overflow at 320/768/1280px.
- [x] Search, theme, newsletter, routes, content, SEO/schema, TOC, reading progress, and Pagefind behavior remain intact.
- [x] Focus, keyboard, reduced-motion, meaningful-text contrast, and 44px touch contracts pass.
- [x] `pnpm lint`, `pnpm check`, `pnpm test`, `pnpm build`, and `pnpm test:e2e` pass.

## Scope Boundary

No additional fake/demo content, route/IA/schema/backend/deployment/OG changes, CMS/sidebar, Google Fonts request, new UI framework, axe dependency, or generalized filtering library.

## Rollback

Record the pre-redesign commit. Because phases are sequentially coupled, roll back by reverting the contiguous redesign suffix in reverse dependency order, or revert the complete redesign merge. Re-run the same build and affected regression gates after rollback. No migration or external data rollback exists.

## Red Team Review

### Session — 2026-07-13

**Raw findings:** 26 across Failure Mode, Assumption, and Security lenses. 15 retained after evidence filter/deduplication/cap: 15 accepted/resolved. Severity: 1 Critical, 7 High, 7 Medium.

| # | Finding | Severity | Disposition | Applied To |
|---|---|---|---|---|
| 1 | Non-draft content is explicitly fixture-only | Critical | Accept (demo-only decision) | Phase 4, launch dependency |
| 2 | Theme logic duplicated/unsafe; flash claim unobservable | High | Accept | Phase 2, plan |
| 3 | Skip navigation absent | High | Accept | Phase 3 |
| 4 | Search reopen/opener flow can throw or strand focus | High | Accept | Phase 3 |
| 5 | Pagefind values reach unsanitized `innerHTML` | High | Accept | Phase 3 |
| 6 | Async search can commit stale responses | Medium | Accept | Phase 3 |
| 7 | Mobile disclosure lacks deterministic close/focus | Medium | Accept | Phase 3 |
| 8 | Chromium-only gate cannot prove native dialog/disclosure | High | Accept | Phase 3, Phase 5 |
| 9 | Trigger repeatability confused with singleton IDs | High | Accept | Phase 3 |
| 10 | Typography relies on undefined synthetic weights | Medium | Accept | Phase 2 |
| 11 | Filter group and live announcement undefined | Medium | Accept | Phase 4 |
| 12 | Tile chip lacks deterministic fallback | Medium | Accept | Phase 4 |
| 13 | Single-checkpoint rollback breaks dependent suffix | High | Accept | Plan |
| 14 | Sticky header/progress/fragment stacking undefined | Medium | Accept | Phase 5 |
| 15 | Repeated `git cp` lacks checkpoint allowlist | Medium | Accept | Plan, phases |

Rejected after threat/scope verification:

- Newsletter opt-in semantics, DoS controls, and upstream timeouts: existing backend/product contract; redesign does not change that trust boundary. Requires separate product decision.
- CSP/header phase: deployment expansion rejected; unsafe Pagefind sink is removed directly.
- Project URL protocol: trusted build-time project content and no contract change in this plan.
- OG template recolor: explicitly excluded; “site-wide” wording narrowed to browser-rendered surfaces.

### Whole-Plan Consistency Sweep

- Files reread: `plan.md`, all five phase files, both research reports.
- Decision deltas checked: safe shared theme bootstrap, skip link, hardened search, focused WebKit, filter semantics, deterministic chip, rollback, stacking, staging.
- Reconciled stale references: 18.
- Unresolved contradictions: 0.

## Validation Log

### Verification Results — 2026-07-13

- Tier: Full (5 phases).
- Claims sampled: 78.
- Verified: 77 | Failed: 1 | Unverified: 0.
- Failed claim patched: `[data-search-trigger]` is repeatable; only search IDs are singleton.
- Confirmed: current sample entries are demo-only inputs for redesign rendering/tests; no new fake entries or demo-content edits. Real content replacement remains a launch prerequisite outside this redesign.
- Recommendation: ready for TDD implementation.

### Session 1 — 2026-07-13

**Trigger:** Red-team found all current posts self-identify as non-production fixtures.
**Questions asked:** 1

#### Questions & Answers

1. **[Scope/content]** How must the three current sample fixtures be treated in production homepage output?
   - **Answer:** “Đấy là bài demo thôi”.
   - **Rationale:** Existing entries may exercise the redesign on the feature branch, but cannot be represented as real production editorial content.

#### Confirmed Decisions

- Keep current demo files unchanged and use them for redesign rendering/tests.
- Create no additional fake posts and make no content/schema/filtering mechanism solely for this redesign.
- Real posts must replace demo content before the separate launch plan completes.

#### Impact on Phases

- Phase 4: render existing demo entries honestly; tests avoid “real production content” claims and do not hardcode six cards.
- Existing launch plan: content readiness remains a manual prerequisite before final deploy.

### Whole-Plan Consistency Sweep

- Files reread: `plan.md`, all five phase files, both research reports, overlapping launch plan.
- Decision deltas checked: demo-only content policy.
- Reconciled stale references: 9.
- Unresolved contradictions: 0.

### Final Implementation Verification — 2026-07-13

- Phase checkpoints: `1ff318c`, `0ca19aa`, `7d3264e`, `e6b0dd4`, `68290ca`, and final review remediation `8b93be7`.
- Automated gates: lint passed; Astro check reported 0 errors and 11 existing deprecation hints; unit tests passed 83/83; 21 static pages built; Chromium E2E passed 93 with 20 production-only skips, and the focused WebKit shell run passed 1/1.
- Browser review: representative inner routes passed all 30 combinations of 320/768/1280px and light/dark without overflow; the article measure rendered at exactly 680px.
- Interaction review: keyboard skip/focus flow, persisted dark mode, reduced motion, search, filters, newsletter, TOC links, reading progress, and cross-browser shell behavior passed.
- Content boundary: the three existing demo posts remain unchanged; no post, content schema, backend, SEO builder, deployment, or OG contract was added or modified.
- Final code review: all findings, including newsletter touch targets and stale wording, were remediated and re-reviewed with no remaining blocker.

## Unresolved Questions

None.

<!-- slug: namethatui-site-redesign -->
