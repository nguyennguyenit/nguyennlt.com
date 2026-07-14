---
date: 2026-07-14
topic: namethatui-fidelity-refinement
status: completed
---

# NameThatUI Fidelity Refinement

## Context and decision

The homepage already had working content, routes, search, theme, newsletter, Pagefind, redirects, and accessibility contracts, but its composition differed from the supplied NameThatUI demo. The governing decision was explicit: the demo owns presentation—hierarchy, geometry, rhythm, and token roles—while typed repository records own facts, identity, claims, project order, links, and post data. This prevented visual refinement from silently rewriting content or inventing interactions.

## TDD and red-team findings

Work proceeded in three test-first checkpoints. Phase 1 recorded five intended unit failures and one browser failure for missing author positioning, featured-post selection, and geometry tokens. Phase 2 recorded nine intended browser failures for the hero, dashboard, root anchor, compact header controls, and tablet profile constraint. Phase 3 recorded four intended project-data failures and two browser failures for category validation and the old two-link card anatomy.

Red-team review reduced 17 raw concerns to 11 evidence-backed findings: eight were accepted, one with modified scope, and three were rejected after threat-model verification. The accepted changes protected authoritative hero copy, made empty featured selection explicit, added direct Pagefind/filter regression gates, measured header roles, reproducible visual artifacts, meaningful WebKit coverage, atomic project rollback boundaries, and an executable fixture-content launch gate. Repository-wide policy changes, pre-existing trusted JSON-LD serialization, and credential-bearing variants of four fixed approved project URLs were outside this feature's verified threat model.

## Implementation architecture

- `Author.homepagePositioning` separates controlled homepage lead/emphasis from the unchanged scalar `bio` used by schema and other consumers.
- `selectFeaturedPost()` composes existing non-draft filtering and stable date sorting, prefers the newest explicit feature, falls back to the newest published post, and returns `undefined` for an empty published set.
- The homepage loads the collection once, passes all sorted published posts to the grid, and conditionally renders one collection-backed preview without placeholders.
- Semantic tokens encode the 72px section cadence, 360px profile column, 24px panel gap, and 240px project media frame.
- Search and theme retain their delegated behavior while separating 44px semantic targets from 34px visual chrome.
- Project records add a closed `AI/ML | MCP` category. Cards preserve repository order and safe destinations, use one descriptive external CTA, and add the referral parameter through `URLSearchParams`.

## Verification

- Lint and formatting checks passed; `git diff --check` passed.
- Astro check completed with 0 errors, 0 warnings, and 10 pre-existing deprecation hints.
- Vitest passed 118/118 tests across 20 files.
- Production build generated 19 pages plus Pagefind, sitemap, and LLM outputs.
- Production-preview Playwright passed 107 tests; 22 production-only smoke cases were skipped by their existing environment guard, and configured WebKit coverage passed.
- The focused visual suite passed 6/6 and produced 12 reviewed captures across 320px, 768px, and 1280px in light and dark, plus desktop header/profile/project clips.

The first dev-server screenshots were rejected because Astro's development toolbar covered the project section. Every retained artifact was recaptured from a fresh production build and preview after fonts and images settled. The evidence also covers keyboard focus return, 44px edge activation, sticky-anchor placement, six-cell bounds, reduced motion, and a 640px reflow proxy without horizontal overflow.

## Known limitation

The current three posts remain fixtures. They may exercise the featured preview on this branch, but they are not production editorial approval. Replacement remains an executable launch prerequisite in the existing `20260422-phase1-astro-rebuild-implementation` launch plan.

## Checkpoints

- `ef6deab` — `feat(design): add homepage data and layout contracts`
- `b4087d7` — `feat(home): align header and profile composition`
- `ab3b3bc` — `feat(projects): align cards and harden responsive fidelity`

## Lessons

- Separate presentation authority from factual authority before refining a reference design.
- Assert semantic targets and visible chrome independently; compact appearance must not reduce interaction size.
- Screenshots support, but do not replace, semantic, geometry, keyboard, and contract tests.
- Capture visual evidence from production preview when development tooling can contaminate the result.
- Keep data-schema additions atomic with their first rendering consumer and rollback boundary.
