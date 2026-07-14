---
type: report
title: "Red-team failure modes — NameThatUI fidelity refinement"
date: 2026-07-14
status: completed
persona: "Failure Mode Analyst"
verification: "Fact Checker + Contract Verifier"
---

# Red-Team Failure Modes

## Verdict

Murphy wins in six places. The plan can produce green phase checkpoints while empty rendering is broken, real search/filter consumers regress, WebKit failures are deferred, a security test passes for the wrong reason, rollback leaves half a feature behind, and production launch still ships fixture posts.

## Findings

### 1. Empty selection is unit-tested, but empty rendering is unreachable

- **Severity:** High
- **Plan location:** Phase 2, Requirements line 32; Tests After line 105; plan Success Criteria line 72.
- **Failure:** The selector returning `undefined` does not prove the Astro composition omits the complete preview panel or collapses the lower grid. The plan explicitly calls this “unit-proven,” although unit tests cannot render the component.
- **Murphy scenario:** `selectFeaturedPost([])` passes, while `ProfileDashboard` leaves an empty bordered column, dereferences `featuredPost`, or preserves a blank two-column slot. Every planned homepage E2E remains green because the real collection is non-empty.
- **Evidence:** `src/pages/index.astro:17` always loads the real collection and `src/pages/index.astro:49` is the sole current `ProfileDashboard` caller. All three current entries are published fixtures: `src/content/blog/ai/2026-05-01-sample-ai-trends-2026.md:4`, `src/content/blog/seo/2026-05-01-sample-technical-seo.md:4`, and `src/content/blog/digital-marketing/2026-05-01-sample-funnel-basics.md:4`; none declares `draft: true`. `tests/e2e/homepage.spec.ts:3-7` is coupled to all three fixture titles.
- **Required correction:** Add a deterministic render fixture/page that invokes `ProfileDashboard` without `featuredPost`. Assert no preview panel/link, no placeholder, and correct collapsed grid geometry. Selector tests remain necessary but are not render proof.

### 2. Phase 2 is pushed without running its real Pagefind and filter consumers

- **Severity:** High
- **Plan location:** Phase 2, Tests After lines 102–106; Regression Gate lines 126–132; checkpoint line 141.
- **Failure:** Phase 2 changes SearchTrigger markup and the homepage collection pipeline, then commits and pushes without `pagefind-search.spec.ts` or `homepage-filter.spec.ts`. Its chosen tests prove only that the dialog opens and posts exist, not search result behavior, opener restoration, filter state, or keyboard focus.
- **Murphy scenario:** The new inner chrome breaks delegated opener/focus behavior, or the featured-selection refactor accidentally passes only one post into `HomePostGrid`. Phase 2 is declared green; the first complete detection happens after Phase 3 adds unrelated changes.
- **Evidence:** The gate at `phase-02-header-profile-and-featured-post.md:128-131` omits both suites. Actual search behavior and opener restoration live at `tests/e2e/pagefind-search.spec.ts:3-21`; result querying is at lines 23–31. Filter keyboard behavior is at `tests/e2e/homepage-filter.spec.ts:27-34`, and its complete-card assertion is at line 65. Click delegation depends on `target.closest('[data-search-trigger]')` at `src/components/search/search-dialog.astro:148-155`.
- **Required correction:** Add both suites to the Phase 2 regression gate before checkpoint/push. Treat `pagefind-search.spec.ts` as a direct red/green consumer whenever the trigger's outer/inner markup changes.

### 3. Phase 2 lists a WebKit test file but never runs WebKit before handoff

- **Severity:** High
- **Plan location:** Phase 2, File Inventory line 59; Regression Gate lines 126–132; Risk/Rollback lines 149–151.
- **Failure:** The phase says it may modify `cross-browser-shell.spec.ts` and calls shared search/theme markup its highest risk, yet its gate runs Chromium only. WebKit does not execute until the end of Phase 3.
- **Murphy scenario:** Button nesting, dialog focus restoration, disclosure Escape, or theme delegation works in Chromium and fails in Safari/WebKit. Phase 2 is committed and pushed as green, forcing a later Phase 3 failure whose root cause belongs to the previous checkpoint.
- **Evidence:** Phase 2's command is explicitly `--project=chromium` at `phase-02-header-profile-and-featured-post.md:130`. `playwright.config.ts:22-25` restricts WebKit to `cross-browser-shell.spec.ts`. That spec exercises search focus, theme, and disclosure at `tests/e2e/cross-browser-shell.spec.ts:3-23`, but only after setting a 320px viewport at line 4. Phase 3 finally invokes WebKit at `phase-03-projects-responsive-hardening-and-release-gates.md:129`.
- **Required correction:** Run `cross-browser-shell.spec.ts --project=webkit` in the Phase 2 gate. Add a desktop WebKit case for the new 210×34/34×34 chrome, because the current cross-browser test covers only the mobile shell.

### 4. Required project category can make URL-security tests green for the wrong failure

- **Severity:** High
- **Plan location:** Phase 1, Tests Before line 75; Implementation Step 4 line 93; Security Considerations lines 139–141.
- **Failure:** Adding required `category` invalidates the existing unsafe-URL fixtures for a second reason. Unless the plan requires repair of those fixtures, non-HTTPS tests can throw because category is missing and stop proving the HTTPS contract.
- **Murphy scenario:** HTTPS validation is weakened during the schema edit. All three URL rejection cases stay green because the object lacks category, so Phase 1 hands a broken security contract to later phases.
- **Evidence:** `tests/unit/projects-data.test.ts:37-53` constructs each unsafe URL candidate without `category`. URL validation currently lives at `src/lib/projects.ts:7-9`; the featured schema extension is at lines 18–21. Phase 1 makes category required but only says missing/invalid categories and URLs must reject, without requiring issue-path assertions.
- **Required correction:** Give every URL-test fixture a valid category and assert the Zod issue path is `url`. Keep separate missing/invalid-category cases whose URL and all other fields are valid.

### 5. “Revert Phase 3 independently” does not roll back the project feature

- **Severity:** Medium
- **Plan location:** Plan Rollback lines 78–80; Phase 1 checkpoint lines 121–127; Phase 3 Risk/Rollback lines 151–153.
- **Failure:** Project data/schema/token changes are bundled into Phase 1, while project rendering arrives in Phase 3. Reverting Phase 3 independently removes presentation and docs but leaves the new required YAML category, exported type contract, and project-media token behind. This is not a complete project-feature rollback.
- **Murphy scenario:** The project-card redesign must be abandoned after Phase 3 because of fidelity or accessibility failure. Reverting only Phase 3 restores old cards but retains unexplained required categories and unused geometry contract. Reverting Phase 1 is no longer safe because Phase 2 consumes its author positioning and featured selector.
- **Evidence:** Phase 1 owns `src/lib/projects.ts`, project YAML, and tokens at `phase-01-start.md:50-58`, then commits all contracts together at line 127. Phase 2 consumes other Phase 1 contracts (`phase-02-header-profile-and-featured-post.md:36-40`). Phase 3 claims independent reversibility at `phase-03-projects-responsive-hardening-and-release-gates.md:153`. Current project parsing is a public exported type/loader at `src/lib/projects.ts:18-35`.
- **Required correction:** Define rollback by feature slice, not only phase. Either move project category/media-token changes into Phase 3, or document a compensating rollback that removes project-only Phase 1 fields while preserving author/selector contracts consumed by Phase 2.

### 6. Fixture content is called a launch blocker but is not an executable launch criterion

- **Severity:** Critical
- **Plan location:** Plan Cross-Plan Dependencies lines 51–57; Shared TDD Rule 5 line 65; Unresolved Questions line 84; Phase 3 Dependency Map line 115.
- **Failure:** This plan says real editorial replacement remains external and relies on the older launch plan, but the older Phase 10 has no fixture-removal todo, test, or success criterion. A contextual sentence is the only barrier. Nothing mechanically blocks deploying `sample-*` posts that explicitly say not to deploy.
- **Murphy scenario:** Fidelity work completes, the dependency metadata is marked satisfied, and Phase 10 follows its todo/success checklist. Production launches with the three fixtures and promotes one as the homepage featured preview.
- **Evidence:** The AI fixture says `Không dùng khi deploy` at `src/content/blog/ai/2026-05-01-sample-ai-trends-2026.md:9`; the other fixture markers are at `src/content/blog/seo/2026-05-01-sample-technical-seo.md:9` and `src/content/blog/digital-marketing/2026-05-01-sample-funnel-basics.md:9`. The launch plan acknowledges replacement/retirement only in context at `plans/20260422-phase1-astro-rebuild-implementation/plan.md:27`. Phase 10's todo list (`phase-10-deploy-launch.md:189-207`) and success criteria (`phase-10-deploy-launch.md:209-216`) contain no fixture gate. Production smoke currently includes `/contact` and generated endpoints but no sample-content prohibition (`phase-10-deploy-launch.md:91`).
- **Required correction:** Add a blocking Phase 10 acceptance item and automated predeploy check that fails when non-draft `sample-*` entries or the `Không dùng khi deploy` marker remain. Require replacement or explicit retirement before DNS/deploy actions, and make the visual report label the preview fixture-only until that gate clears.

## Disposition

Findings 1–4 and 6 block execution or launch. Finding 5 requires an explicit compensating rollback path before the three-checkpoint strategy can be called reversible.

