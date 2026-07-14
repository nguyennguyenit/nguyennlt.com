---
type: report
title: "Red-team assumptions audit — NameThatUI fidelity refinement"
date: 2026-07-14
status: completed
persona: "Assumption Destroyer"
role: "Contract Verifier"
---

# Red-Team Assumptions Audit

## Verdict

The plan is not execution-safe yet. It contains four high-risk verification gaps, one unapproved content rewrite presented as verified fact, and several fidelity claims that cannot be proven by the specified tests. The strongest findings below are based on repository searches only; no lint, build, or tests were run.

## Findings

### 1. “Verified” hero positioning silently rewrites repository-authoritative copy

- **Severity:** High
- **Location:** Phase 1, Requirements, lines 28–30; plan Success Criteria, line 70.
- **Flaw:** The plan declares the new emphasis text `Tech và growth cho thị trường Việt Nam.` to be verified, but the authoritative record says `Viết về tech và growth cho thị trường Việt Nam.` The approved brainstorm authorized a structured field, not this deletion/capitalization rewrite. Keeping scalar `bio` unchanged for schema does not make different visible homepage copy verified.
- **Failure scenario:** Implementation passes exact new-field tests while the visible author positioning loses the claim “Viết về” and changes tone. The plan then reports that verified copy was preserved even though the only repository source disagrees.
- **Evidence:** `phase-01-start.md:28-30` fixes the altered strings; `plan.md:70` promises verified author copy. `src/lib/authors.ts:32` contains the actual authoritative sentence. `tests/e2e/homepage.spec.ts:14-16` currently asserts that exact existing sentence. The brainstorm only requires structured positioning and stable `bio` (`plans/260714-1619-namethatui-fidelity-brainstorm/brainstorm-report.md:171`); it does not approve the Phase 1 wording.
- **Suggested fix:** Either preserve exact source text (`lead: "AI + SEO + Digital Marketing."`, `emphasis: "Viết về tech và growth cho thị trường Việt Nam."`) or record explicit user approval for the rewrite and classify it as an intentional content decision, not verified extraction.

### 2. Adding required project category can make the HTTPS rejection test pass for the wrong reason

- **Severity:** High
- **Location:** Phase 1, Tests Before and Implementation Steps, lines 75 and 93; Security Considerations, lines 139–141.
- **Flaw:** The plan adds a required `category` field but does not require updating unrelated negative fixtures to remain otherwise valid. The existing non-HTTPS test object has no category. After the schema change, all three unsafe-URL cases can throw solely because `category` is missing, producing a false green security test.
- **Failure scenario:** HTTPS validation is accidentally weakened or removed. `projects-data.test.ts` still passes because parsing fails on missing category before the test proves anything about `url`.
- **Evidence:** `phase-01-start.md:75` asks for missing/invalid category rejection and `phase-01-start.md:141` says invalid URLs must still be rejected. `tests/unit/projects-data.test.ts:37-53` constructs the unsafe URL fixture without `category`. The current schema validates URL at `src/lib/projects.ts:7-9` and the required featured shape at `src/lib/projects.ts:18-21`.
- **Suggested fix:** Explicitly require every non-category schema fixture to include a valid category. For URL tests, assert the Zod issue path/code targets `url`; add separate missing-category and invalid-category tests whose other fields are valid.

### 3. The empty featured-preview rendering contract has no executable render path

- **Severity:** High
- **Location:** Phase 2, Requirements line 32, Tests After line 105, and Success Criteria lines 143–147; plan Success Criteria line 72.
- **Flaw:** The plan downgrades empty rendering to “unit-proven,” but selector unit coverage proves only `undefined`, not that `ProfileDashboard` omits the entire panel and collapses its grid correctly. The only runtime caller is the homepage, and its real collection always has three published entries, so the planned E2E route cannot reach the empty UI state.
- **Failure scenario:** `selectFeaturedPost([])` correctly returns `undefined`, but the Astro component still renders an empty bordered panel, dereferences `featuredPost`, or leaves a two-column hole. Every specified E2E test passes against the non-empty fixture collection.
- **Evidence:** `phase-02-header-profile-and-featured-post.md:105` explicitly relies on unit proof for component omission. `src/pages/index.astro:17` always loads and sorts the collection and `src/pages/index.astro:49` is the only current `ProfileDashboard` render. The three content files have publication dates and no `draft: true`: `src/content/blog/ai/2026-05-01-sample-ai-trends-2026.md:4`, `src/content/blog/seo/2026-05-01-sample-technical-seo.md:4`, and `src/content/blog/digital-marketing/2026-05-01-sample-funnel-basics.md:4`. Current `tests/e2e/homepage.spec.ts:3-7` also assumes all three fixtures.
- **Suggested fix:** Add a deterministic component/render fixture that invokes `ProfileDashboard` without `featuredPost`, or factor the conditional layout into a renderable test surface. Assert no preview panel/link and a valid one-column/collapsed lower layout. Do not claim the UI empty state from selector tests alone.

### 4. Phase 2 commits and pushes before testing the two public consumers most exposed by its changes

- **Severity:** High
- **Location:** Phase 2, Regression Gate, lines 126–132; Todo checkpoint, lines 134–141.
- **Flaw:** Phase 2 changes `SearchTrigger` markup and the homepage collection/post pipeline, then checkpoints and pushes without running `pagefind-search.spec.ts` or `homepage-filter.spec.ts`. Its selected suites only prove the dialog opens and basic post presence; they do not prove Pagefind querying/opener focus or filter keyboard/state behavior.
- **Failure scenario:** Moving chrome inside the button breaks actual-opener focus restoration or click delegation, or the refactored `posts`/featured pipeline causes the filter grid to receive the wrong array. Phase 2 is committed as green; detection is deferred to Phase 3 full E2E after another layer of changes.
- **Evidence:** The Phase 2 gate at `phase-02-header-profile-and-featured-post.md:128-131` omits both suites while `phase-02-header-profile-and-featured-post.md:102-106` claims search and filters remain green. `tests/e2e/pagefind-search.spec.ts:3-21` owns idempotent open and actual-opener focus restoration and `tests/e2e/pagefind-search.spec.ts:23-31` owns real query behavior. `tests/e2e/homepage-filter.spec.ts:27-34` owns keyboard focus after filtering and `tests/e2e/homepage-filter.spec.ts:65` owns the complete card set. Search click delegation depends on `target.closest('[data-search-trigger]')` at `src/components/search/search-dialog.astro:148-155`.
- **Suggested fix:** Add `tests/e2e/pagefind-search.spec.ts` and `tests/e2e/homepage-filter.spec.ts` to the Phase 2 focused regression gate before its checkpoint. Also include the search suite in red/green work if the outer/inner trigger markup changes.

### 5. “Controlled screenshots” are a prose promise with no capture mechanism or artifact contract

- **Severity:** High
- **Location:** Phase 3, Architecture lines 43–46, File Inventory line 60, Implementation Steps lines 93–95, and Success Criteria lines 147–149.
- **Flaw:** The plan requires six reviewed captures but specifies neither screenshot calls, filenames/paths, clipping rules, reference placement, nor a command that creates them. The only created artifact is a Markdown report. Nothing prevents a report that merely states visual review occurred.
- **Failure scenario:** All semantic tests pass while desktop proportions visibly diverge. The implementer writes six prose checkmarks in `visual-verification.md`; no reproducible images or diffs exist for review or rollback.
- **Evidence:** `phase-03-projects-responsive-hardening-and-release-gates.md:43-46` promises controlled screenshots and line 60 creates only the report. Repository search finds no `toHaveScreenshot`, `page.screenshot`, or `screenshot(...)` usage in `tests/`, `src/`, or `playwright.config.ts`. Playwright configuration only enables traces (`playwright.config.ts:13-16`) and defines no screenshot policy.
- **Suggested fix:** Define exact artifact paths and six deterministic names, the capture command/script, viewport/theme setup, font/image readiness, animation suppression, and whether captures are full-page or clipped. Require the visual report to link those actual files and annotate each intentional deviation.

### 6. The header “fidelity” phase leaves major measured deltas unasserted

- **Severity:** High
- **Location:** Phase 2, Requirements lines 25–32 and Tests Before lines 72–80; Success Criteria line 145.
- **Flaw:** The phase mechanically specifies only the 34/44 boxes and 210px search width. It says header spacing is “tuned,” but does not lock the reference nav type/gap, control gap, search shadow, search icon/text/kbd sizes, theme radius, icon size, or Vietnamese accessible label. A materially non-matching header can satisfy every planned assertion.
- **Failure scenario:** Implementation wraps current 44px controls in 34px children while retaining 14px nav text, padded 44px nav-link geometry, 16px theme icon, 6px radius, shared heavy search shadow, and English theme label. Tests pass; the central desktop header still does not resemble the demo.
- **Evidence:** The demo fixes nav to 13px/500 with 22px gap at `nguyennlt NameThatUI Style.dc.html:58`, search internals/shadow at lines 65–68, and theme 8px radius/14px icon/Vietnamese label at lines 70–75. Current code differs: `src/components/layout/header.astro:31-38` uses 14px text, `gap-1`, and 12px link padding; `src/components/search/search-trigger.astro:7-8` uses `--shadow-search`; `src/components/ui/theme-toggle.astro:10-16` uses English label, 6px radius, and 16px icon. Phase 2's only quantitative header test is `phase-02-header-profile-and-featured-post.md:75`.
- **Suggested fix:** Add a compact reference-delta table to Phase 2 and computed assertions for every accepted desktop header role. Explicitly identify which deviations are retained for accessibility, and test the actual visual child rather than declaring the header materially matched from box sizes alone.

## Required plan disposition

Patch all six findings before implementation. Do not weaken the accepted stable-tie rule or repository project order; neither audit concern adds evidence against those already-verified decisions.
