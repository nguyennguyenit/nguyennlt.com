# Red-Team Assumption Review — Fact Checker + Contract Verifier

Perspective: Assumption Destroyer. This review checks the plan's claimed inputs, consumers, phase boundaries, commands, generated artifacts, and release contracts against the current repository. It does not review implementation code or run quality gates.

## Findings

### 1. CRITICAL — The proposed author media contract is not source-compatible with its live consumer

**Location:** Phase 1, Architecture / Function and Interface Checklist; architecture research, Data ownership.

**Concrete failure:** The plan changes the known author's `avatar` from an optional string into structured media, but the blog author card passes that value directly to `<img src>`. The card is omitted from every phase inventory. Implementing the documented shape therefore produces `src="[object Object]"` at runtime or a type-check failure on every article, despite the explicit promise that existing author consumers remain source-compatible.

**Evidence:** Phase 1 calls for one shared `MediaReference` and claims existing consumers remain compatible (`phase-01-start.md:40-44,60-65`); the linked research makes the concrete shape `avatar: MediaReference` (`research/architecture-content-seo-report.md:72-99`). The actual public interface is `avatar?: string` (`src/lib/authors.ts:1-7`), and `AuthorCard` renders `a.avatar` directly as `src` (`src/components/blog/author-card.astro:18-20`). That component is mounted on the shared article layout (`src/layouts/blog-layout.astro:8,131`).

**Suggested fix:** Either preserve `avatar?: string` and add a separate structured profile-media field, or migrate `AuthorCard` in Phase 1 and add it to the file allowlist plus a rendered article test that verifies the image URL, dimensions, and fallback behavior.

### 2. HIGH — Phase 1 is falsely treated as an inert data phase even though it changes a live route

**Location:** Phase 1, Overview / File Inventory / Rollback Notes; top-level dependency map.

**Concrete failure:** Phase 1 replaces the three legacy project records with four new records before the homepage or revised card exists, then claims no rendered behavior changes should have shipped. `/projects` synchronously loads that YAML on every build, so the Phase 1 checkpoint immediately changes a public page's headings, descriptions, links, order, and card count. This defeats the stated sequential safety argument and makes the Phase 1 rollback assumption factually wrong.

**Evidence:** Phase 1 explicitly replaces the project records and checkpoints/pushes the result (`phase-01-start.md:20-30,46-58,98-113`) while its rollback says no rendered behavior should have shipped (`phase-01-start.md:133-135`). The live Projects route calls `loadProjects()` and renders every returned record (`src/pages/projects.astro:3-6,23-29`); the loader reads exactly the YAML Phase 1 modifies (`src/lib/projects.ts:16-22`). Current E2E also contracts the live route to three cards (`tests/e2e/eeat-pages.spec.ts:15-22`), but Phase 1's test inventory does not update that consumer test (`phase-01-start.md:46-58`).

**Suggested fix:** Treat Phase 1 as a user-visible migration: include `/projects` rendered coverage and explicitly accept the interim four-card route, or stage the new records separately and switch the live source only in Phase 3 when the new media-capable card/homepage is ready. Correct the rollback and checkpoint claims either way.

### 3. HIGH — The only approved media inputs are ephemeral and there is no blocking preflight

**Location:** Plan unresolved questions; Phase 1, Refactor / Risk Assessment; media manifest.

**Concrete failure:** All five authoritative originals exist only under macOS temporary clipboard paths. The plan intends four pushed phase checkpoints and claims no unresolved questions, but another checkout, agent, CI worker, OS cleanup, or reboot cannot reproduce the conversion. The phase merely says to verify hashes "first" and assumes the paths remain present; it never makes missing/hash-mismatched input a blocking acceptance gate.

**Evidence:** The plan declares no unresolved questions (`plan.md:83-85`). The original manifest identified workstation-only clipboard files as every source (`research/user-supplied-assets.md:12-22`), while Phase 1 directs conversion from supplied PNGs and describes disappearance only as a mitigated risk (`phase-01-start.md:44,85-90,125-131`). The adjudicated manifest now omits those local paths. Repository project data still contains no media (`src/content/pages/projects.yaml:1-14`), and the package has no checked-in image-conversion command or dependency (`package.json:9-20,22-48`).

**Suggested fix:** Before Phase 1 starts, require existence, exact hash, dimensions, and explicit approval of every input; fail the phase as blocked on any mismatch. Put originals in a stable, user-approved intake location or document that reattachment is required. Record the deterministic conversion command/options and output hashes so the committed assets are reproducible.

### 4. HIGH — The stated WebKit homepage gate has no runnable test selection

**Location:** Phase 3, Tests After / Todo; Phase 4, Tests After.

**Concrete failure:** The plan can mark Chromium/WebKit homepage coverage complete even though the repository's WebKit project rejects every homepage and responsive spec. No phase inventory adds a matching test file or changes the project filter, and “after adding the minimal WebKit test match” is not an executable command or owned artifact.

**Evidence:** Phase 3 promises a focused WebKit homepage smoke and a Chromium/WebKit pass (`phase-03-homepage-profile-and-featured-projects.md:97-103,115-121`), and Phase 4 repeats it (`phase-04-route-migration-and-hardening.md:103-109`). Its file inventory contains only existing non-WebKit-matching homepage/responsive specs (`phase-03-homepage-profile-and-featured-projects.md:47-60`). The actual WebKit project selects only `cross-browser-shell.spec.ts` (`playwright.config.ts:18-21`); homepage tests are in `tests/e2e/homepage.spec.ts:9-50` and layout coverage is in `tests/e2e/responsive-layout.spec.ts:3-35`.

**Suggested fix:** Add an owned `homepage-webkit.spec.ts` matching the current filter, or include `playwright.config.ts` in Phase 3 and deliberately widen `testMatch`. Specify an exact WebKit command and require a nonzero homepage-test count covering image decode/link behavior and overflow.

### 5. HIGH — Phase completion is allowed before the critical redirect contract is proven

**Location:** Top-level Success Criteria; Phase 4, Implementation Steps / Success Criteria.

**Concrete failure:** The migration deletes both live pages locally, but Phase 4 may be declared successful with deployed redirect smoke explicitly pending. Static parsing can prove only that `_redirects` text was copied; if Cloudflare ignores or mishandles it, both authority URLs are production 404s while the plan reports completion and unblocks launch.

**Evidence:** The top-level plan requires permanent Cloudflare redirects and absence of old route output (`plan.md:68-76`). Phase 4 acknowledges that only deployed tests prove HTTP semantics (`phase-04-route-migration-and-hardening.md:39-41,103-110`) yet explicitly permits pending production verification in both the implementation and success criteria (`phase-04-route-migration-and-hardening.md:121,132-137`). The deployment workflow publishes `dist` to the production Pages branch before smoke runs (`.github/workflows/deploy-pages.yml:42-50,76-79`), and local Playwright serves Astro preview rather than Cloudflare (`playwright.config.ts:24-29`).

**Suggested fix:** Separate `implementation-ready` from `complete`. Do not complete Phase 4 or unblock launch until exact no-follow 301/Location and followed-200 checks pass against the deployed commit. Prefer a Cloudflare preview gate before production; otherwise define automatic rollback and keep status pending.

## Verdict

The plan is not executable as written. The author interface and Phase 1 sequencing break current consumers, its authoritative media intake is not reproducible, and WebKit plus deployed redirects can be reported complete without testing the promised contract. Stabilize the inputs and interfaces, then make the release gates mechanically runnable before implementation starts.
