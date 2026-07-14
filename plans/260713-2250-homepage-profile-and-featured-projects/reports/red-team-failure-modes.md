# Red-Team Review: Failure Modes and Contract Verification

Perspective: Failure Mode Analyst / Contract Verifier (Standard tier). This review verifies the plan against current repository consumers; it does not assess implementation code that does not yet exist.

## Consumer map

| Contract being changed | Current consumers/callers that must remain coherent |
|---|---|
| `Author`, `SocialLink`, `getAuthor()` | About route (`src/pages/about.astro:8-24,55`), Contact (`src/pages/contact.astro:3-6,45`), blog schema/layout (`src/layouts/blog-layout.astro:13,45,57-66`), and blog author card (`src/components/blog/author-card.astro:2,9,18-45`). The new homepage/profile and homepage schemas become additional consumers. |
| `Project`, `projectSchema`, `loadProjects()` | Projects route (`src/pages/projects.astro:3-6,25-27`), `ProjectCard` (`src/components/projects/project-card.astro:2,6,9-11`), and project data tests (`tests/unit/projects-data.test.ts:2-22`). The new homepage/grid becomes an additional consumer before the old route is deleted. |
| Person/WebSite/Organization schema builders | About Person (`src/pages/about.astro:7,17-24`), homepage WebSite/Organization (`src/pages/index.astro:7,15-25`), and pure schema tests (`tests/unit/schemas.test.ts:5-7,61-99`). Blog pages also emit nested Person and Organization entities through BlogPosting (`src/lib/seo/schemas.ts:18-39`). |
| Header/footer route lists and search shell | One header `nav` array feeds both desktop and mobile navigation (`src/components/layout/header.astro:6-13,35-44,66-75`); footer has an independent link list (`src/components/layout/footer.astro:3-10`). Shell expectations are duplicated in `tests/e2e/shared-shell.spec.ts:3`. |
| `/about` and `/projects` route contract | Explicit pages (`src/pages/about.astro:1-59`, `src/pages/projects.astro:1-33`), footer/header, Lighthouse (`lighthouserc.json:4-10`), route/authority/responsive/production tests (`tests/e2e/eeat-pages.spec.ts:3-23`, `tests/e2e/responsive-layout.spec.ts:21-35`, `tests/e2e/production-smoke.spec.ts:15-43`), and deployment documentation (`docs/deployment-guide.md:134-149`). |
| `public/_redirects` and production base URL | Cloudflare deploy publishes `dist` then runs the production smoke suite against `PLAYWRIGHT_BASE_URL` (`.github/workflows/deploy-pages.yml:35-79`); Playwright currently ignores that variable and hard-codes localhost (`playwright.config.ts:9-11`). |

## Findings

### 1. CRITICAL — The planned `Author.avatar` object breaks the existing blog author card

**Phase/section:** Phase 1, Architecture and File Inventory; Phase 3, Architecture.

**Failure scenario:** The recommended shared shape changes `avatar` from an optional string to a required `MediaReference`. `AuthorCard` currently passes `a.avatar` directly to `<img src>`. Because neither Phase 1 nor Phase 3 includes `src/components/blog/author-card.astro` in its file allowlist, a blog post will render `src="[object Object]"` (or fail Astro type checking) as soon as the author record receives the new avatar. The plan's statement that existing consumers remain source-compatible is false for its own recommended interface.

**Evidence:** Phase 1 proposes a shared media contract and says existing Author consumers remain source-compatible (`phase-01-start.md:39-65`), while the research's concrete interface makes `avatar: MediaReference` (`research/architecture-content-seo-report.md:72-99`). The current contract is `avatar?: string` (`src/lib/authors.ts:1-7`), and the blog card consumes it as a string without `.src`, `.width`, or `.height` (`src/components/blog/author-card.astro:18-20`). That card is used on every blog layout (`src/layouts/blog-layout.astro:8,131`).

**Suggested fix:** Choose and document one compatible migration: either preserve `avatar?: string` and add a separate structured profile image field, or migrate `AuthorCard` to `a.avatar.src` with width/height and include it in Phase 1's file inventory, tests, allowlist, and rollback. Add a rendered article-author-card test, not only Astro type checking.

### 2. HIGH — The implementation inputs are contradictory and the only asset sources are ephemeral

**Phase/section:** Plan, Unresolved Questions; Phase 1, Context Links / Refactor / Risk Assessment.

**Failure scenario:** An implementer following the phase's linked research is told the Sapo/Pancake URLs and all media are missing, while an unlinked manifest says they are verified. The only originals were macOS temporary clipboard files. A reboot, cleanup, or execution in CI/another worktree deletes the sole source assets, making the exact approved image migration impossible even though the plan says there are no unresolved questions.

**Evidence:** Phase 1's context list omits `research/user-supplied-assets.md` (`phase-01-start.md:12-17`) and assumes temporary inputs will be available later (`phase-01-start.md:86-89,130`). The architecture report still declares media and two URLs absent (`research/architecture-content-seo-report.md:17,285-289`), but the manifest declares them supplied from five workstation-only originals (`research/user-supplied-assets.md:12-31`). Current repository content still has only the three legacy projects and no image records (`src/content/pages/projects.yaml:1-14`), while the loader permits image absence (`src/lib/projects.ts:6-12`), so the repository cannot reconstruct the promised output if temp files vanish.

**Suggested fix:** Link the manifest from `plan.md` and Phase 1, amend the stale research "unresolved" section, and make existence plus SHA-256 verification of every temp input a blocking preflight. Prefer copying originals into a stable, explicitly approved staging location before implementation; otherwise state that missing input yields `BLOCKED` and requires reattachment.

### 3. HIGH — “All URLs validate as HTTPS at build time” excludes the Author/SocialLink path

**Phase/section:** Phase 1, Non-Functional Requirements and Function/Interface Checklist.

**Failure scenario:** A typo or unsafe protocol in an author social link is emitted unchanged in Contact, blog author cards, the new profile, Person `sameAs`, and Organization `sameAs`. The plan adds `mediaSchema` and strengthens `projectSchema`, but specifies no `authorSchema`/`socialLinkSchema`; TypeScript's `string` does not validate either URL syntax or HTTPS at build time.

**Evidence:** Phase 1 promises all URLs validate as HTTPS (`phase-01-start.md:32-36`) but its schema checklist names only media and projects (`phase-01-start.md:59-65`). `SocialLink.href` is currently an unconstrained string and `getAuthor()` returns the object without parsing (`src/lib/authors.ts:9-12,26-27`). The value is placed directly into an external anchor by `SocialLinks` (`src/components/about/social-links.astro:13-19`) and directly into Person schema by the About route (`src/pages/about.astro:17-24`); Phase 3 adds two more schema consumers.

**Suggested fix:** Add a build-time `socialLinkSchema`/`authorSchema` with `z.string().url().refine(protocol === 'https:')`, parse the author registry once, and test malformed/non-HTTPS author socials. If runtime parsing is intentionally rejected, narrow the requirement to project URLs and explicitly add exact HTTPS checks for every author consumer.

### 4. HIGH — The promised WebKit homepage smoke cannot run under the current project filter

**Phase/section:** Phase 3, Tests After / Todo; Phase 4, Tests After.

**Failure scenario:** The plan reports focused Chromium/WebKit coverage as complete, but WebKit silently selects only `cross-browser-shell.spec.ts`. `homepage.spec.ts`, responsive homepage tests, project images, and overflow checks never execute in WebKit, so a Safari-only image/layout failure ships despite satisfying the written commands.

**Evidence:** Phase 3 calls for a “minimal WebKit test match” and claims a Chromium/WebKit gate (`phase-03-homepage-profile-and-featured-projects.md:97-103,115-121`), but neither its file inventory nor its commands change Playwright configuration or add a WebKit-matching spec (`phase-03-homepage-profile-and-featured-projects.md:47-60,97-103`). The actual WebKit project is restricted to `/cross-browser-shell\.spec\.ts/` (`playwright.config.ts:18-21`). Existing homepage and responsive tests live in different files (`tests/e2e/homepage.spec.ts:9-50`, `tests/e2e/responsive-layout.spec.ts:3-35`).

**Suggested fix:** Add an explicit `homepage-webkit.spec.ts` that matches the current filter, or deliberately expand WebKit `testMatch` and include `playwright.config.ts` in Phase 3's inventory/allowlist. State the exact command and assert that Playwright reports at least one WebKit homepage test, project image/link checks, and overflow coverage.

### 5. HIGH — The plan permits completion while its critical redirect behavior remains unverified

**Phase/section:** Phase 4, Implementation Steps and Success Criteria; top-level Success Criteria.

**Failure scenario:** Local tests confirm only that text rules were copied and Astro returns 404. Phase 4 can then be marked complete with production smoke “explicitly pending.” If Cloudflare rejects, normalizes, or fails to apply the rules, both inbound authority routes ship as 404s—the exact critical failure the migration is supposed to prevent—while the plan and launch dependency appear complete.

**Evidence:** The top-level contract requires permanent deployed redirects (`plan.md:68-76`), and Phase 4 correctly states only Cloudflare can prove them (`phase-04-route-migration-and-hardening.md:39-41`). It nevertheless makes deployment conditional and allows success with the production check pending (`phase-04-route-migration-and-hardening.md:121,132-137`). Current local preview cannot consume `public/_redirects` (`playwright.config.ts:24-29`), while production deployment is a separate GitHub workflow action (`.github/workflows/deploy-pages.yml:42-79`).

**Suggested fix:** Split status explicitly: implementation may be `ready-for-deploy`, but plan/Phase 4 cannot be complete and cannot unblock launch until the exact deployed 301/Location/follow checks pass. Record the deployed version/commit and smoke evidence; if deployment is not authorized, leave the phase pending rather than treating an external-state caveat as success.

### 6. HIGH — Pagefind removal is an acceptance criterion with no test that inspects its index

**Phase/section:** Phase 4, Requirements / Test Matrix / File Inventory.

**Failure scenario:** `/about` and `/projects` disappear from sitemap and HTML output but remain searchable through stale or incorrectly rebuilt Pagefind metadata. The planned build-artifact changes check route HTML, sitemap, and copied redirects, then merely retain Pagefind availability. This can pass while search still links users to redirecting or dead routes.

**Evidence:** Phase 4 requires old routes absent from Pagefind and labels this High (`phase-04-route-migration-and-hardening.md:27-30,78-86`), but the described `build-artifacts.spec.ts` work does not name a Pagefind exclusion assertion (`phase-04-route-migration-and-hardening.md:55-60`), and its research checklist says only to retain Pagefind/llms coexistence (`research/architecture-content-seo-report.md:247-251`). Current artifact tests verify that Pagefind files are served, not what they contain (`tests/e2e/build-artifacts.spec.ts:3-19`); current search tests query only a blog title (`tests/e2e/pagefind-search.spec.ts:23-31`).

**Suggested fix:** Add deterministic generated-index/search assertions: query distinctive About and legacy-project terms through Pagefind and require no `/about` or `/projects` result URLs, and/or inspect Pagefind metadata URLs after a clean build. Include this explicitly in the Phase 4 file inventory and acceptance checklist.

### 7. MEDIUM — Deleting `about.md` has no lossless content-migration acceptance check

**Phase/section:** Phase 3, Profile Requirements; Phase 4, Architecture / deletion step.

**Failure scenario:** The homepage ships identity, introduction, expertise, and topics but silently drops approved experience claims and workflow cadence when Phase 4 deletes `about.md`. Tests can remain green because the plan discourages exact biography assertions and provides no claim-by-claim migration map.

**Evidence:** Phase 4 says delete only after approved profile claims migrate (`phase-04-route-migration-and-hardening.md:39-43`) but offers no content mapping test before deletion. The source contains distinct approved statements about three implementation sectors and an Obsidian/writing workflow (`src/content/pages/about.md:15-18`) beyond the short author bio (`src/lib/authors.ts:15-22`). Phase 3's rendered contract enumerates introduction, expertise, and topics but not experience/cadence (`phase-03-homepage-profile-and-featured-projects.md:23-31`).

**Suggested fix:** Add a migration matrix listing every retained, intentionally dropped, or relocated sentence/claim from `about.md`, with user approval for omissions. Gate deletion on tests for the retained claim fragments and on Contact retaining its email/response-time copy.

### 8. MEDIUM — Identity/social source-of-truth remains duplicated in the footer

**Phase/section:** Phase 1, Author authority; Phase 3, schema flow; Phase 4, Footer modification.

**Failure scenario:** The author registry is updated and validated, so homepage profile, Contact, Person, and Organization use one pair of social URLs, but the footer continues serving its own hard-coded pair. A future profile update produces two identities on every page, and author-level tests do not catch the footer drift.

**Evidence:** Phase 3 explicitly derives schema socials from the author record (`phase-03-homepage-profile-and-featured-projects.md:41-45,89-95`), while Phase 4 scopes the footer edit to removing one About link (`phase-04-route-migration-and-hardening.md:45-53`). The actual footer duplicates GitHub and LinkedIn literals (`src/components/layout/footer.astro:11-14`), separately from the author registry (`src/lib/authors.ts:19-22`). Contact already consumes the registry through `SocialLinks` (`src/pages/contact.astro:3-6,45`).

**Suggested fix:** Either make Footer consume the canonical author socials or explicitly declare the duplication intentional and add a contract test requiring footer destinations to equal `getAuthor('Nguyễn NLT').social`. Include the footer social behavior—not only the removed route—in Phase 4 verification.

## Verdict

The plan is not safe to execute as written. Finding 1 is a direct interface break; Findings 2–6 can block implementation or allow a release to claim success without the promised cross-browser, search-index, or redirect guarantees. Resolve those before implementation, then address the two content/source-of-truth gaps to prevent silent authority drift.
