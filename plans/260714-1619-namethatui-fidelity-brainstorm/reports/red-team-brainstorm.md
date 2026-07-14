---
type: report
title: "Red-team — NameThatUI visual-fidelity brainstorm"
date: 2026-07-14
status: completed
subject: "../brainstorm-report.md"
---

# Red-Team: NameThatUI Visual-Fidelity Brainstorm

## Summary

Hostile review of the approved visual-fidelity/verified-content direction. Lenses: source fidelity, factual authority, responsive/accessibility, data contracts, SEO/integrations, and TDD quality.

Result: 14 evidence-backed findings. One critical, seven high, six medium. Accept 12, modify one, reject one. Patch the brainstorm before planning.

## Findings

| # | Severity | Finding | Evidence | Disposition |
| --- | --- | --- | --- | --- |
| 1 | Critical | “Real featured post” is impossible with current content: every blog entry is explicitly a sample fixture and one says “Không dùng khi deploy.” | `src/content/blog/**`; `docs/design-guidelines.md` already calls all three demo fixtures | Accept with launch boundary: reuse the existing collection deterministically for fidelity; never call it production-real; keep real editorial replacement as launch prerequisite. |
| 2 | High | Hero lead/accent cannot be derived safely from current scalar `author.bio`; punctuation splitting would be brittle and mix SEO copy with layout. | `src/lib/authors.ts` exposes only scalar `bio`; homepage currently renders it as one heading | Accept: add a typed structured homepage-positioning field; keep `bio` intact for schema/meta consumers. |
| 3 | High | Combining intro and removing highlight cards can silently discard two repository-authoritative experience claims. | `author.highlights` renders as two cards in `profile-dashboard.astro` | Accept: compose one concise intro from existing introduction/highlight claims; test that the verified claims remain visible. |
| 4 | High | Featured-selection behavior is underspecified when multiple posts are `featured`, none are featured, or dates tie. | `featured` exists in `blogSchema`, but all current entries default false; sort helper compares dates only | Accept: define pure helper: sorted non-drafts → first featured → first entry fallback; stable input order resolves ties; empty collection omits panel rather than fabricating content. |
| 5 | High | The planned read-time field does not exist anywhere; inventing it would violate verified-content scope. | no `readTime`, word-count, or reading-time helper in `src/` or `tests/` | Accept: do not add read time in this refinement. Use real category/path/date metadata already available; omit unavailable demo metadata. |
| 6 | High | Project category is not modeled. Deriving `AI/ML` or `MCP` from arbitrary tags/URLs creates hidden classification rules. | `featuredProjectSchema` has only `name/url/description/tags/image` | Accept: add an explicit validated `category` field to featured-project YAML/schema and test all four approved values. |
| 7 | High | Demo order is GoClaw, MultiClaude, Pancake, Sapo, while repository-approved order is GoClaw, MultiClaude, Sapo, Pancake. A literal reorder would reverse an explicit prior decision without new factual evidence. | demo `PROJECTS`; `featured-projects.yaml`; completed approved plan | Reject reorder: verified repo ordering remains authoritative under selected option 1. Record this intentional visual deviation. |
| 8 | High | “34px visual controls with 44px target” is not achieved by setting `min-height:44px`; current controls visibly render 44px. | `SearchTrigger` and `ThemeToggle` put border/background on the 44px button | Accept: use a 44px transparent hit box with a 34px bordered visual child, or an equivalent pseudo-element; test both hit and visual boxes. |
| 9 | Medium | Replacing header Contact with `/#gioi-thieu` changes every inner-page nav and may create a needless homepage reload if not normalized. | shared `header.astro` owns desktop/mobile nav | Accept: exact root anchor for cross-route correctness; native same-page scroll on `/`; add `scroll-margin` and desktop/mobile tests. Footer and profile CTA retain Contact. |
| 10 | Medium | A fully clickable featured card can create nested links or an oversized ambiguous target. | demo uses `onClick` container; production requirements demand semantic link | Accept: one descriptive canonical anchor; no nested controls or JS navigation. |
| 11 | Medium | Current project cards expose the same external URL twice, adding duplicate keyboard stops. Literal demo anatomy needs only the explicit CTA. | `project-card.astro` links both heading and footer CTA | Accept: keep one clear external CTA; heading remains text. Verify safe `target/rel/ref` once per card. |
| 12 | Medium | Reference 360px/flexible and 44/56 grids can overflow due long Vietnamese/technical tokens even when grid column count tests pass. | current tests check page width and columns; tags include `Digital Marketing`, `PostgreSQL`, `WebSocket` | Accept: retain `minmax(0,1fr)`, `min-w-0`, wrapping, and assert internal card bounds at 320/768/1280 in both themes. |
| 13 | Medium | Exact screenshot snapshots would be noisy across font rasterization and fail to prove semantics. | current suite uses CSS/DOM geometry and semantic assertions; no snapshot infrastructure | Accept: structural/computed geometry tests plus controlled side-by-side screenshots for review; screenshots supplement, not replace, contract tests. |
| 14 | Medium | Adding a token for every one-off literal creates an opaque token catalog and violates YAGNI. | demo exposes many one-use font/padding values; current tokens already cover most primitives | Modify: add semantic tokens only for stable design roles or repeated values; document deliberate component-local values in the plan. |

## Threat/Contract Model

- Protected facts: author identity, social accounts, availability/location/experience claims, project metadata, canonical routes/schema.
- Exposed contracts: header navigation, theme/search hooks, post collection ordering/filtering, project URL/referral behavior, homepage JSON-LD, responsive no-overflow.
- Visual-only source: inline demo styles, fake `DCLogic` handlers, placeholder media slots, demo claims.
- No new untrusted runtime input is introduced; this is compile-time typed content and static rendering.

## TDD Attacks

1. Empty post collection must render profile layout without an empty/broken featured card.
2. Multiple `featured` posts must choose the newest featured post after deterministic sorting.
3. No featured flags must select the newest non-draft entry, including stable behavior for tied dates.
4. Profile must retain every approved fact while prohibiting demo-only claims.
5. Header root anchor must work from homepage and an article route; Contact remains present in profile/footer.
6. Each project has one safe external CTA, explicit category, contained image, and no duplicate tab stop.
7. Internal bounds, not only document width, remain inside viewport at representative widths/themes.
8. Visual 34px header chrome retains a measured 44px activation box.
9. Shared changes must keep search singleton, theme persistence, schema count, Pagefind, redirects, and newsletter hooks green.

## Required Brainstorm Patches

- Reclassify featured post as existing fixture-backed preview and preserve editorial replacement launch gate.
- Add typed structured homepage positioning rather than splitting `bio`.
- Preserve verified highlight claims inside the consolidated introduction.
- Specify deterministic featured-post helper and empty state.
- Remove read-time promise.
- Model project category explicitly; preserve repository project order intentionally.
- Specify one project CTA and measurable visual-vs-hit control geometry.
- Tighten responsive internal-bound and TDD requirements.

## Recommendations

Patch all accepted/modified findings, then use both reports as input to `$ak:plan --deep --tdd`. Plan audit must verify every red-team amendment appears in a phase and test gate.

## Unresolved Questions

None. Project ordering follows the user's selected content-authority rule; current fixture promotion is explicitly non-production and remains a launch prerequisite.

