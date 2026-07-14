---
type: report
title: "Security red-team — NameThatUI fidelity refinement plan"
date: 2026-07-14
status: completed
persona: security-adversary
verification-role: fact-checker
subject: "../plan.md"
---

# Security Red-Team: NameThatUI Fidelity Refinement Plan

## Verdict

**DESTROYED.** Five evidence-backed gaps remain: two High, three Medium. No lint, build, typecheck, dependency audit, or test command was run; findings came from plan/source/workflow inspection only.

## Findings

### 1. Pushed checkpoints have neither enforced CI-before-deploy nor mechanical secret gates

**Severity:** High  
**Location:** `plan.md` — Dependency Map / Success Criteria, lines 49 and 75–76; `phase-03-projects-responsive-hardening-and-release-gates.md` — Regression Gate / Todo, lines 117–143

**Flaw:** The plan requires local gates, manual staged-diff/secret inspection, and pushed checkpoints, but never requires a PR, protected branch, required status check, or automated secret scan. In this repository, CI and production deploy are independent `main`-push workflows. Deploy only builds before publishing and does not wait for CI. Package scripts and CI contain no secret scanner.

**Failure scenario:** A direct merge/push reaches `main` with a leaked token or a focus/link regression. Production deployment starts while CI is still running or later fails. A manually missed secret remains in Git history even if removed afterward.

**Evidence:**

- Checkpoint push/manual secret inspection: `plans/260714-1624-namethatui-fidelity-refinement/plan.md:49`, `plans/260714-1624-namethatui-fidelity-refinement/plan.md:76`.
- Final gate has no PR/status-check or secret-scan command: `plans/260714-1624-namethatui-fidelity-refinement/phase-03-projects-responsive-hardening-and-release-gates.md:121-143`.
- CI independently triggers on PR/main push: `.github/workflows/ci.yml:3-6`; E2E runs at `.github/workflows/ci.yml:44-48`.
- Production deploy separately triggers on `main` and publishes after install/build only: `.github/workflows/deploy-pages.yml:3-10`, `.github/workflows/deploy-pages.yml:33-47`.
- Package scripts contain no secret scanner: `package.json:9-20`; CI contains only check/lint/unit/build/E2E: `.github/workflows/ci.yml:24-48`.
- `.gitignore` covers only three exact env filenames: `.gitignore:15-18`.

**Suggested fix:** Require feature branch → PR → protected `main` with required CI success → reviewed merge. Make production deployment depend on successful CI or environment approval. Add a deterministic staged/history secret scan locally and in CI; expand environment ignore rules deliberately while retaining example files.

### 2. “Preserve schema” preserves a raw JSON-LD script-injection sink

**Severity:** High  
**Location:** `phase-02-header-profile-and-featured-post.md` — Interface Checklist / Security Considerations, lines 66 and 153–155; `phase-03-projects-responsive-hardening-and-release-gates.md` — Requirements, line 30

**Flaw:** The plan treats compile-time content as trusted and promises schema preservation, but the current schema component injects plain `JSON.stringify(data)` via `set:html`. JSON stringification does not escape `<`; a value containing `</script><script>…` terminates the JSON-LD element in the HTML parser. No hostile-schema test is planned.

**Failure scenario:** A compromised content contribution inserts a malicious post title/description or author string. Zod accepts it as text and the static build succeeds. The generated page executes the payload as first-party script.

**Evidence:**

- Raw sink: `src/components/seo/schema.astro:6-10`.
- Blog title/description accept ordinary strings: `src/lib/content-schema.ts:7-9`.
- Blog content is copied into JSON-LD: `src/layouts/blog-layout.astro:57-78`.
- Homepage author strings feed Person JSON-LD: `src/pages/index.astro:31-46`; author strings are only trim/min validated: `src/lib/authors.ts:13-22`.
- Plan preserves three schema blocks and calls collection entries trusted: `plans/260714-1624-namethatui-fidelity-refinement/phase-02-header-profile-and-featured-post.md:66`, `plans/260714-1624-namethatui-fidelity-refinement/phase-02-header-profile-and-featured-post.md:153-155`.

**Suggested fix:** Add narrowly scoped schema hardening: escape `<` as `\u003c` during JSON-LD serialization and add a hostile-string test proving no extra script element/execution occurs.

### 3. “HTTPS” validation permits deceptive credential-bearing project URLs

**Severity:** Medium  
**Location:** `phase-01-start.md` — Requirements / Security Considerations, lines 31 and 139–141; `phase-03-projects-responsive-hardening-and-release-gates.md` — Requirements, lines 27–28

**Flaw:** The plan equates the existing HTTPS check with outbound-link safety. The schema checks only protocol. A URL such as `https://trusted.example@evil.example/path` includes userinfo, passes validation, and visually disguises the actual host. The card serializes it directly into a new-tab CTA.

**Failure scenario:** A tampered YAML record appears to name a trusted host but sends visitors to an attacker domain. Zod accepts it because the scheme is HTTPS.

**Evidence:**

- Protocol-only validation: `src/lib/projects.ts:7-15`.
- Parsed URL goes directly to new-tab links: `src/components/projects/project-card.astro:9-12`, `src/components/projects/project-card.astro:37-40`, `src/components/projects/project-card.astro:61-64`.
- Plan says retain existing HTTPS validation: `plans/260714-1624-namethatui-fidelity-refinement/phase-01-start.md:139-141`.

**Suggested fix:** Reject URL username/password, and pin these four fixed records to exact approved destinations or an explicit hostname allowlist. Add credential-bearing/deceptive URL rejection tests.

### 4. Empty-preview behavior is claimed without a component-boundary test

**Severity:** Medium  
**Location:** `phase-02-header-profile-and-featured-post.md` — Requirements / Tests After, lines 32 and 105

**Flaw:** The plan says the whole preview panel disappears for an empty selection, then declares selector unit proof sufficient. A selector test can prove `undefined`; it cannot prove `ProfileDashboard` avoids dereferencing it or emitting an empty anchor/panel. Current homepage E2E always sees three published fixtures.

**Failure scenario:** `selectFeaturedPost([])` passes, but dashboard markup unconditionally renders broken preview UI. All planned homepage tests remain green until launch cleanup removes fixture posts.

**Evidence:**

- Plan leaves empty behavior “unit-proven”: `plans/260714-1624-namethatui-fidelity-refinement/phase-02-header-profile-and-featured-post.md:105`.
- Homepage loads the real collection: `src/pages/index.astro:17`.
- Glob loader includes all blog Markdown/MDX: `src/content.config.ts:9-16`.
- Current homepage E2E requires three post cards: `tests/e2e/homepage.spec.ts:60-68`.

**Suggested fix:** Add an Astro render/integration test or test seam supplying `featuredPost={undefined}`. Assert zero preview panel/anchor and a valid remaining dashboard. Keep selector unit coverage separately.

### 5. Shared focus/click controls are pushed before meaningful WebKit proof

**Severity:** Medium  
**Location:** `phase-02-header-profile-and-featured-post.md` — File Inventory / Regression Gate, lines 48–59 and 126–132; `phase-03-projects-responsive-hardening-and-release-gates.md` — Regression Gate, line 129

**Flaw:** Phase 2 rewrites shared search/theme control markup, then pushes after Chromium-only gates. WebKit is deferred to Phase 3, and its configured scope is one 320px shell test that does not assert 34/44 chrome, outer-edge activation, root-anchor behavior, or desktop focus state.

**Failure scenario:** Safari/WebKit handles nested chrome hit testing or focus differently. The Phase 2 checkpoint is declared green and pushed. The later WebKit test still passes because it clicks control centers and checks only basic state.

**Evidence:**

- Phase 2 changes header/search/theme controls: `plans/260714-1624-namethatui-fidelity-refinement/phase-02-header-profile-and-featured-post.md:48-59`.
- Phase 2 regression command is Chromium-only and excludes cross-browser shell: `plans/260714-1624-namethatui-fidelity-refinement/phase-02-header-profile-and-featured-post.md:126-132`.
- Playwright limits WebKit to one spec: `playwright.config.ts:17-26`.
- That spec uses only a 320px viewport and basic center-click/focus assertions: `tests/e2e/cross-browser-shell.spec.ts:3-23`.

**Suggested fix:** Extend the WebKit shell spec with changed 34/44 control geometry, outer-edge activation, focus return, and root-anchor contracts at mobile and desktop widths. Run it in Phase 2 before pushing that checkpoint.

## Required Plan Patches

1. Enforce PR/CI-before-deploy and mechanical secret scanning.
2. Harden JSON-LD serialization and prove hostile content cannot break out.
3. Strengthen project URL validation beyond protocol.
4. Add component-level empty-preview proof.
5. Move meaningful WebKit control/focus coverage into Phase 2.

## Threat Model Notes

- Relevant adversaries: compromised content contributors, supply-chain/branch actors, malicious external destinations, and shared keyboard/focus regressions.
- Auth/IDOR/CSRF are not relevant to this static-first refinement.
- No raw secret values were printed or recorded.

## Unresolved Questions

- Is `main` protected with required `CI / check` status outside the repository? No repository evidence proves it; until verified, finding 1 remains High.
