---
type: research
title: "Architecture, content, SEO, and route migration"
date: 2026-07-13
status: complete
scope: "Homepage profile and featured projects"
---

# Architecture, Content, SEO, and Route Migration

## Summary

Implement the approved redesign as a static homepage composition fed by the existing typed author and project modules. Extend those records only with verified profile/media fields, render profile and featured-project components from `src/pages/index.astro`, and keep the existing pure schema builders. Delete the two Astro route files only after their content and Person entity have moved to `/`.

Treat route removal and redirecting as separate contracts. Astro build/preview can prove that `/about` and `/projects` no longer produce HTML; Cloudflare Pages alone applies `public/_redirects`, so deployed smoke tests must prove the `301` response and resolve either a relative or absolute `Location` to the same-origin root.

The avatar, four project images, source hashes/dimensions, and all approved destinations are recorded in `research/user-supplied-assets.md`. They are conversation attachments rather than repository inputs until Phase 1; any unavailable/hash-mismatched attachment blocks implementation and requires reattachment. Do not substitute concept-file media or fabricate fields. Approved order: GoClaw, MultiClaude, Sapo MCP, Pancake MCP.

## Evidence and Current Inventory

### Runtime and data flow

| File / symbol | Current contract | Migration impact |
|---|---|---|
| `src/pages/index.astro:11-26` | Builds the canonical `/` URL, loads all non-draft posts, and creates WebSite plus Organization schemas. Social URLs are duplicated inline. | Add author/project loading and one Person schema; derive identity/social inputs from the author record. Preserve post, search, newsletter, WebSite, and Organization flows. |
| `src/pages/index.astro:29-60` | Renders hero search, post grid, then newsletter. | Insert the profile dashboard and featured projects without changing post filtering or newsletter hooks/order unless the accepted visual plan explicitly places the new sections between them. |
| `src/pages/about.astro:10-24` | Loads and renders `pages/about.md`; `getAuthor('Nguyễn NLT')` feeds Person schema at canonical `/about`. | Migrate verified content and the Person entity before deleting this route. |
| `src/pages/projects.astro:4-27` | `loadProjects()` feeds `ProjectCard` on `/projects`. | Move the same typed data flow to homepage, then delete the route. |
| `src/lib/authors.ts:1-27`, `getAuthor` | Author identity source: name, full name, short bio, optional avatar string, GitHub, LinkedIn. Unknown names silently fall back to Nguyễn NLT. | Extend the known-author record with verified structured profile/media fields; do not introduce a second homepage-only identity literal. Keep fallback behavior unless separately changing its public contract. |
| `src/content/pages/about.md:1-22` | Richer verified biography, expertise, experience, email, and response-time copy. | Extract only approved homepage claims into the typed author/profile record, then delete this orphaned content file. Contact-specific copy remains on `/contact`. |
| `src/lib/projects.ts:6-22`, `projectSchema`, `loadProjects` | Synchronous build-time YAML loader; validates name, URL, description, tags, optional image. | Keep build-time loading; strengthen media and HTTPS validation for the new cards. YAML sequence should define approved display order. |
| `src/content/pages/projects.yaml:1-14` | Three legacy SEO/content projects, no media. It is not part of the Astro `pages` collection because that loader matches `*.md` only (`src/content.config.ts:31-40`). | Keep unchanged while `/projects` is live. Stage approved records in `featured-projects.yaml`; delete the legacy file with the route in Phase 4. |
| `src/components/projects/project-card.astro:9-40` | Adds `ref=nguyennlt.com` with `URL.searchParams`, opens externally with `target="_blank" rel="noopener"`, and renders tags. | Preserve URL/referral/rel behavior; extend the component for contained intrinsic media and the approved card composition. |
| `src/components/about/social-links.astro:11-26` | Reusable GitHub/LinkedIn list with 44px targets and `rel="noopener me"`. Also consumed by `/contact`. | Retain it as a shared component; route deletion does not make it orphaned. A directory rename is unnecessary churn. |
| `src/pages/contact.astro:3-45` | Uses `getAuthor` and `SocialLinks`. | Author interface changes must remain compatible with Contact. Do not move contact-only response-time claims into Person schema. |

### SEO and routing

| File / symbol | Current contract | Migration impact |
|---|---|---|
| `src/lib/seo/schemas.ts:60-82`, `buildPersonSchema` | Pure builder supports name, alternate name, canonical URL, description, image, sameAs, and optional job title. | No builder change is required. Homepage supplies canonical `/`, verified image, and author fields. Omit job title unless explicitly verified. |
| `src/lib/seo/schemas.ts:84-126` | Independent WebSite and Organization builders. | Retain both homepage entities. Derive Organization `sameAs` from author socials to prevent drift. |
| `src/components/seo/schema.astro:1-10` and `src/layouts/base-layout.astro:28-31` | Each schema is serialized as an independent JSON-LD script in the head slot. | Homepage should render exactly three scripts: WebSite, Organization, Person. “Exactly one Person” must be tested recursively by entity type, not by text substring alone. |
| `src/pages/[category]/index.astro:11-23` | Dynamic-looking route statically generates only `ai`, `seo`, and `digital-marketing`. | After deleting the explicit pages, `/about` and `/projects` do not collide with this route and should have no Astro output. |
| `astro.config.mjs:13-31` | Canonical site is `https://nguyennlt.com`, `trailingSlash: 'ignore'`, static build by default, sitemap + llms + Pagefind integrations. | No adapter/config change. Removed pages naturally leave sitemap/Pagefind on the next build. Redirect behavior remains a Cloudflare concern. |
| `src/lib/seo/sitemap-config.ts:8-29` | Excludes only draft/preview URLs; all other built pages are serialized. | No code change needed for route removal. Add build evidence that `/about` and `/projects` are absent from `dist/sitemap-0.xml`. |
| `public/_redirects:1-15` | Existing Cloudflare rules cover WordPress paths and `/feed` (both slash forms). | Add explicit permanent rules for both slash forms of each removed route. Keep them distinct from Astro routing. |

### Shell and launch references

| File | Current dependency | Required reconciliation |
|---|---|---|
| `src/components/layout/header.astro:6-13` | Desktop/mobile share one nav array containing Projects and About. | Remove those two entries once; retain AI, SEO, Digital Marketing, Contact, search, theme, disclosure, and focus behavior. |
| `src/components/layout/footer.astro:3-10` | Footer contains `/about`. | Remove the stale route; do not leave an internal link whose only purpose is to redirect. |
| `tests/e2e/production-smoke.spec.ts:15-43` | Expects `/about` and `/projects` to resolve `200`. | Replace with explicit no-follow `301` assertions and keep remaining pages/endpoints at `200`. |
| `lighthouserc.json:4-10` | Audits `/about` as one of five URLs. | Remove `/about`; homepage is already audited. Use another live representative such as `/contact` if five distinct targets remain desired. |
| `docs/deployment-guide.md:134-149` | Manual keyboard checklist names `/about`. | Replace it with homepage profile/projects coverage. |
| `plans/20260422-phase1-astro-rebuild-implementation/phase-10-deploy-launch.md` | Still marked pending and repeatedly treats `/about` and `/projects` as live `200` routes and `/about` as a Lighthouse/Rich Results/manual-QA target. | Make this homepage migration a blocker of launch completion and reconcile route, Lighthouse, Rich Results, smoke, and manual-QA statements before launch sign-off. |
| `plans/260713-1938-namethatui-site-redesign/plan.md:47-50,106-153` | Completed redesign blocks the pending launch plan; real content remains a launch prerequisite. | New plan follows the completed redesign and also blocks launch. It does not resolve the separate requirement to replace three demo blog posts with real editorial content. |
| `.github/workflows/deploy-pages.yml:35-101` | Build/deploy, production smoke, then sitemap-driven IndexNow. | Source/config/test changes trigger deployment. New sitemap automatically updates the IndexNow URL list after smoke succeeds. |

## Recommended Design

### Data ownership

Use one build-time source per domain:

1. `src/lib/authors.ts` owns verified identity/profile data.
2. `src/content/pages/featured-projects.yaml` owns the ordered homepage records while the legacy `/projects` route remains live; Phase 4 removes the old `projects.yaml` after route deletion.
3. `src/pages/index.astro` composes those records with posts and schema builders; it should not duplicate biography, socials, project descriptions, or URLs.

Extend `Author` with a structured, reusable profile rather than page-shaped HTML. A minimal shape is:

```ts
interface MediaReference {
  src: string;
  alt: string;
  width: number;
  height: number;
}

interface ExpertiseItem {
  title: string;
  description: string;
}

interface Author {
  name: string;
  fullName: string;
  bio: string;
  avatar: MediaReference;
  introduction: string;
  expertise: ExpertiseItem[];
  topics: string[];
  social: SocialLink[];
}
```

Populate introduction/expertise/topics only from approved statements already in `about.md` or later explicit user input. Avoid encoding visual labels such as “profile card title” in the record. `avatar.alt`, width, and height belong with the media record because they are content/intrinsic metadata, not layout.

Strengthen `projectSchema` to require the media record above (or equivalent individual fields), require HTTPS, and retain name, URL, description, and tags. Add a focused `loadFeaturedProjects()` entrypoint for the new YAML so Phase 1 does not mutate the still-live `/projects` route. Do not add metrics, status, location, owners, dates, sorting, or a featured flag.

The concept file contains candidate repository strings and project prose, but the approved brainstorm explicitly distinguishes GitHub destinations for GoClaw/MultiClaude from supplied overview URLs for Sapo/Pancake. Therefore:

- use the explicitly approved GoClaw and MultiClaude destinations supplied for implementation;
- use the verified Sapo/Pancake overview URLs from the media manifest;
- use supplied screenshots only after their final repository paths and intrinsic dimensions exist;
- do not infer missing production values from `nguyennlt NameThatUI Style.dc.html`.

### Components and composition

Recommended boundaries:

- `src/components/home/profile-dashboard.astro`: accepts one typed `Author`; renders portrait, identity, introduction, expertise, topics, socials, and `/contact` CTA. It owns profile layout only.
- `src/components/projects/featured-project-grid.astro`: accepts `Project[]`; renders section heading/list and delegates each item to `ProjectCard`.
- `src/components/projects/project-card.astro`: retain and extend the existing typed card for intrinsic `<img>` media, `object-fit: contain`, neutral media surface, alt text, tags, and safe outbound URL.
- `src/pages/index.astro`: loads author/projects once, creates schema inputs, and orders page sections. Keep business/data transformations out of markup.

Do not fold all profile/project markup into `index.astro`: both sections have enough independent responsive and accessibility behavior to justify a component boundary. Conversely, avoid splitting portrait, expertise, topics, and CTA into one-file components unless implementation complexity proves a reuse need.

Use normal `<img>` for public-path media with explicit `width`, `height`, `loading`, and `decoding`, or move media into `src/assets` and use Astro image metadata consistently. Do not mix strategies within the same project list. Given the existing `public/images/**` touchpoint and YAML loader, explicit public paths plus required dimensions are the least coupled design. Load the above-fold portrait eagerly; lazy-load below-fold project screenshots. Preserve the original screenshot aspect ratio inside a bounded media panel with `object-fit: contain`.

### Person, Website, and Organization schema

In `index.astro`:

1. Resolve the canonical site string once.
2. Load `author` once.
3. Build Person with `name`, `alternateName`, `url: ${site}/`, verified `description`, absolute avatar URL, and `sameAs: author.social.map(...)`.
4. Omit `jobTitle` until the user supplies an authoritative title; current content establishes subject areas, not a formal title.
5. Keep Website and Organization canonical URLs at `${site}/` and derive Organization `sameAs` from the same author social list.
6. Emit each builder output once through the existing schema slot.

No `buildPersonSchema` API expansion is necessary. The migration should assert one top-level Person object across all homepage JSON-LD scripts, its `url === 'https://nguyennlt.com/'`, and no `/about` string in homepage canonical/schema output.

### Route and redirect sequence

Apply in this order so authority/content is never temporarily lost:

1. Add and validate verified author/project/media records.
2. Render homepage profile/projects and the Person entity.
3. Remove About/Projects links from header/footer and other live navigation.
4. Add Cloudflare redirect rules:

```text
/about      /  301
/about/     /  301
/projects   /  301
/projects/  /  301
```

5. Delete `src/pages/about.astro` and `src/pages/projects.astro`.
6. Delete `src/content/pages/about.md` after all approved profile claims are represented in the typed author record. Delete legacy `projects.yaml`; retain `featured-projects.yaml` as homepage source and remove/retarget any loader default that referenced the deleted file.
7. Build; confirm no old HTML, canonical, sitemap, Pagefind, or internal-link references remain.
8. Deploy to a Cloudflare Pages preview/production environment and verify the actual `301`/`Location` behavior without following redirects.

Do not add Astro redirect pages or meta refreshes: they would recreate build output and can conflict with the explicit Cloudflare ownership decision. Do not point old canonicals at `/`; removed pages should contain no HTML at all.

## Dependency and Integration Impacts

- Homepage schema count changes from two to three, so `tests/e2e/homepage.spec.ts:41` must intentionally change rather than be weakened.
- About/project E-E-A-T coverage moves to homepage; contact/legal tests remain in place.
- The footer still owns external social links, and Contact still consumes `SocialLinks`; deleting About does not authorize deleting `src/components/about/social-links.astro`.
- Removing routes changes generated sitemap and Pagefind content without changing integrations. Verify outputs, but do not modify `astro.config.mjs`, llms generators, sitemap filtering, or Pagefind integration unless a failing artifact proves a stale URL source.
- Existing demo blog posts remain demo-only. Featured projects are real portfolio content but do not satisfy the launch plan's separate real-editorial-content prerequisite.
- The completed NameThatUI redesign established current tokens, shell, and responsive contracts. This plan should consume them and add only the approved panel/depth tokens; it supersedes old “preserve all routes” assumptions specifically for `/about` and `/projects`.
- The pending launch plan and current deployment files disagree about completion state: workflows and guide exist, but Phase 10 still says pending and retains old route assertions. Treat plan reconciliation and deployed smoke changes as release blockers, not optional documentation cleanup.
- On release, submit/use the regenerated sitemap through the existing pipeline. Permanent redirects preserve inbound navigation; monitor Search Console for unexpected old variants or backlinks, then add evidence-based aliases only if observed.

## Edge Cases

| Edge case | Required behavior |
|---|---|
| `/about/` or `/projects/` requested directly | Explicit `301` to `/`, same as non-slash form. |
| Local Astro preview receives removed route | Expected `404`; this does not disprove Cloudflare redirect configuration. |
| Cloudflare test client follows redirects by default | Use `maxRedirects: 0`; assert status and `Location` before separately following to homepage. |
| Project overview URL already has query/hash | `URL.searchParams.set` preserves other query fields; test resulting destination and `ref`. Hash remains client-side. |
| Non-HTTPS or malformed project URL | Reject at build-time schema validation. Do not render unsafe protocols. |
| Mixed screenshot dimensions | Required intrinsic metadata plus contained rendering; never force destructive crop. |
| Missing image or alt/dimensions | Build/data test fails before render. Do not silently substitute a placeholder. |
| Very long description/tag/URL | Card uses `min-width: 0`, wrapping, flexible height, and no 320px overflow. |
| Duplicate project or wrong YAML order | Unit test fails exact name sequence and uniqueness. |
| Empty social list | UI remains valid; Person builder omits `sameAs` by current contract. Approved production record should still retain verified GitHub/LinkedIn. |
| Avatar path is relative in JSON-LD | Convert to an absolute `${site}/...` URL for schema while using the public path in markup. |
| Duplicate Person entity | Recursively parse all JSON-LD and assert exactly one `@type: Person`; script-count or substring assertions are insufficient. |
| Stale `/about` in sitemap/Pagefind/canonical/internal nav | Fail artifact/link tests; do not compensate with canonical tags. |

## Exact Test Targets

### Unit/data

1. `tests/unit/projects-data.test.ts`
   - exact names and order: GoClaw, MultiClaude, Sapo MCP, Pancake MCP;
   - unique names/URLs;
   - every URL uses `https:`;
   - every description and tag array is non-empty as approved;
   - every image path, alt, width, and height is present and valid;
   - every referenced public image exists.
2. Add `tests/unit/authors.test.ts` (or extend an existing author-focused unit file)
   - canonical author identity/socials remain unchanged;
   - avatar metadata is complete;
   - expertise/topics are non-empty verified strings;
   - existing fallback behavior remains intentional.
3. `tests/unit/schemas.test.ts`
   - retain pure Person optional-field tests;
   - add image serialization coverage if homepage supplies it;
   - no builder rewrite unless these pure tests demonstrate a missing field.
4. Add `tests/unit/redirects-config.test.ts`
   - read `public/_redirects` and assert the four exact 301 rules;
   - ensure no redirect targets `/about` or `/projects`;
   - preserve existing WordPress/feed rules.

### Homepage and shell E2E

1. `tests/e2e/homepage.spec.ts`
   - profile heading/name/verified introduction, avatar alt and intrinsic dimensions;
   - contact CTA and GitHub/LinkedIn destinations;
   - four project cards in exact order with supplied image paths/alt;
   - external `target`, `rel`, HTTPS, and `ref=nguyennlt.com` behavior;
   - existing post-grid and newsletter ordering/hook assertions remain;
   - JSON-LD script count becomes three only if each expected entity is parsed and verified.
2. `tests/e2e/seo-endpoints.spec.ts`
   - parse homepage JSON-LD;
   - assert one each of WebSite, Organization, Person;
   - recursively assert exactly one Person;
   - assert Person canonical `/`, verified identity, image, sameAs, and no `/about` canonical.
3. `tests/e2e/shared-shell.spec.ts`
   - exact desktop/mobile nav is AI, SEO, Digital Marketing, Contact;
   - About/Projects absent;
   - keep sticky height, skip link, search, theme, mobile Escape/focus, touch-target assertions.
4. `tests/e2e/responsive-layout.spec.ts`
   - remove old route loops;
   - test homepage profile/project layouts at 320/768/1280 in light/dark;
   - assert no horizontal overflow, profile-first stacking, one/two project columns at agreed breakpoints, and screenshot containment.
5. `tests/e2e/inner-surface-design.spec.ts`
   - move project card surface/dark-theme checks from `/projects` to homepage;
   - preserve article/legal checks unchanged.
6. `tests/e2e/eeat-pages.spec.ts`
   - replace removed About/Projects page cases with homepage profile/project authority checks, or rename the file to describe the surviving behavior;
   - keep Contact and legal cases intact.

### Route, artifact, and deployed checks

1. `tests/e2e/route-collision.spec.ts`
   - under Astro preview, request `/about`, `/about/`, `/projects`, `/projects/` with redirects disabled and assert no live Astro page (expected `404`);
   - retain pillar/tag route assertions.
2. `tests/e2e/build-artifacts.spec.ts`
   - assert `dist/about/index.html` and `dist/projects/index.html` do not exist;
   - assert `dist/sitemap-0.xml` contains neither URL;
   - assert `dist/_redirects` contains the source rules copied from `public`;
   - retain Pagefind/llms coexistence checks.
3. `tests/e2e/production-smoke.spec.ts`
   - remove old `200` expectations for `/about` and `/projects`;
   - make no-follow requests for both slash forms, assert `301`, and resolve `Location` to an exact same-origin `/`;
   - follow each redirect once and assert the homepage profile is present;
   - retain remaining pages/endpoints and newsletter worker checks.

Focused execution order:

```bash
pnpm exec vitest run tests/unit/projects-data.test.ts tests/unit/authors.test.ts tests/unit/schemas.test.ts tests/unit/redirects-config.test.ts
pnpm exec playwright test tests/e2e/homepage.spec.ts tests/e2e/seo-endpoints.spec.ts tests/e2e/shared-shell.spec.ts
pnpm exec playwright test tests/e2e/responsive-layout.spec.ts tests/e2e/inner-surface-design.spec.ts tests/e2e/eeat-pages.spec.ts
pnpm exec playwright test tests/e2e/route-collision.spec.ts tests/e2e/build-artifacts.spec.ts
pnpm lint
pnpm check
pnpm test
pnpm build
pnpm test:e2e
PLAYWRIGHT_BASE_URL=https://nguyennlt.com pnpm exec playwright test tests/e2e/production-smoke.spec.ts
```

The deployed smoke command must run only after Cloudflare has the new build because Astro preview cannot apply `_redirects`.

## Rollback

Rollback is code/config-only; there is no database or content migration.

1. Keep route consolidation in one reversible commit or a contiguous, documented commit suffix.
2. If pre-deploy verification fails, revert homepage/profile/project/schema changes together; do not restore only the pages while leaving duplicate Person schema on `/`.
3. If deployed redirects or homepage fail, use the previous Cloudflare Pages deployment, then revert the release commits. The prior deployment restores `/about` and `/projects` HTML and their original sitemap entries.
4. If only redirect syntax fails but homepage is healthy, restore old pages or roll back the deployment rather than leaving inbound URLs as 404s.
5. After any rollback, verify homepage schema count, old-route status, sitemap contents, navigation links, and production smoke as one consistency set.

## Unresolved Inputs

None. The formal `jobTitle` stays omitted; only approved repository claims are migrated.
