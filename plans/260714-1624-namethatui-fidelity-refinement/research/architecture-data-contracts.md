---
type: research
title: "Architecture and data contracts — NameThatUI fidelity refinement"
date: 2026-07-14
status: completed
subject: "../plan.md"
---

# Architecture and Data Contracts

## Summary

Research conducted 2026-07-14 against the approved brainstorm, red-team report, current Astro source, content records, and focused unit/e2e tests.

Recommended contract delta is intentionally small:

1. Add required structured homepage positioning copy to `Author`; keep `bio` unchanged for SEO and article consumers.
2. Add an explicit closed project category (`AI/ML` or `MCP`) to each featured-project record; keep array order authoritative.
3. Add one pure featured-post selector to `src/lib/posts.ts`; it owns non-draft filtering, stable newest-first sorting, featured preference, fallback, and empty behavior.
4. Pass the selected `BlogEntry | undefined` from `index.astro` into the profile/dashboard composition. Render no featured panel when undefined.
5. Do not change `blogSchema`, collection loading, routes, or existing generic post helpers.

This keeps factual records in their existing typed sources and keeps presentation mapping in Astro components. No new CMS, view-model layer, route, or derived read-time system is justified.

## Evidence and Current Call Graph

### Author contract

`src/lib/authors.ts` is the single parsed author source. `getAuthor(name)` returns the named record or the existing Nguyễn NLT fallback.

| Consumer/caller | Fields consumed | Contract implication |
| --- | --- | --- |
| `src/pages/index.astro` | `social`, `fullName`, `name`, `bio`, `avatar`; passes the full `Author` to `ProfileDashboard` | `bio` is Person JSON-LD description and must remain scalar/stable. New positioning is homepage-only. |
| `src/components/home/profile-dashboard.astro` | Every current author field | Sole intended consumer of new structured positioning. Existing introduction/highlights must remain visible after consolidation. |
| `src/pages/contact.astro` → `SocialLinks` | `social` | No change. |
| `src/components/layout/footer.astro` | `social` | No change. |
| `src/layouts/blog-layout.astro` | `name` for BlogPosting schema; author name passed to `AuthorCard` | No change to lookup/fallback. |
| `src/components/blog/author-card.astro` | `avatar`, `name`, `bio`, `social` | Confirms `bio` cannot be repurposed into hero fragments. |
| `src/components/about/social-links.astro` | exported `SocialLink` type | Additive `Author` change does not affect this type. |
| `tests/unit/authors.test.ts` | identity, copy, highlights, avatar, social, HTTPS, fallback | Extend with positioning assertions; preserve every existing assertion. |
| `tests/unit/homepage-assets.test.ts` | `avatar` | Regression only; no expected change. |

### Post contract

`src/lib/content-schema.ts` already defines `featured: z.boolean().default(false)`, `draft`, `pubDatetime`, title, description, category, tags, and author. `src/content.config.ts` only wires the glob loader to that schema; it needs no modification.

| Consumer/caller | Current behavior | Contract implication |
| --- | --- | --- |
| `src/pages/index.astro` | `sortByDateDesc(filterNonDraft(getCollection('blog')))`; same array feeds `HomePostGrid` | Replace only the homepage pipeline with one shared sorted list plus selector, or let selector own a copy. Do not remove the full sorted list required by the grid. |
| `src/pages/[category]/index.astro` | category filter + existing non-draft/date helpers | Must remain unchanged. |
| `src/pages/tags/[tag].astro` | tag filter + existing non-draft/date helpers | Must remain unchanged. |
| `src/components/home/home-post-grid.astro` | receives sorted `CollectionEntry<'blog'>[]`; derives filters | Must continue receiving all non-draft posts, not only the featured item. |
| `src/components/blog/post-card.astro` | derives canonical path using `postSlug`, `postUrl`, and category label | Featured preview should reuse these helpers, not duplicate slug/category route rules. Existing card anatomy is not suitable because it contains separate category/title links. |
| `tests/unit/post-filters.test.ts` | generic helper contracts | Natural home for selector tests using synthetic entries. |
| `tests/unit/content-schema.test.ts` | proves `featured` defaults false | No schema change; keep as regression coverage. |

All three current collection entries are explicit fixtures and all currently resolve `featured` to false. Their publication timestamps are 10:00, 09:00, and 08:00 UTC on 2026-05-01, so current fallback selects the Digital Marketing fixture. This preview remains non-production content; the selector must never hardcode any fixture ID.

### Featured-project contract

`loadFeaturedProjects()` reads YAML in file order and maps each item through `featuredProjectSchema.parse`. No sorting occurs.

| Consumer/caller | Fields consumed | Contract implication |
| --- | --- | --- |
| `src/pages/index.astro` | calls `loadFeaturedProjects()` and passes all records | Preserve loader API and YAML order. |
| `src/components/projects/featured-project-grid.astro` | maps `FeaturedProject[]` without reordering | Preserve GoClaw, MultiClaude, Sapo MCP, Pancake MCP order. |
| `src/components/projects/project-card.astro` | all current fields; builds a copied HTTPS URL with `ref=nguyennlt.com` | Add category rendering; retain URL validation/referral behavior; reduce two anchors to one CTA. |
| `tests/unit/projects-data.test.ts` | order, URLs, uniqueness, completeness, HTTPS rejection | Extend with category values and invalid-category rejection. |
| `tests/unit/homepage-assets.test.ts` | project images | Regression only. |
| `tests/e2e/homepage.spec.ts` | count/order/media and currently expects the heading anchor | Update intentionally for category + exactly one CTA. Current `h3 a` expectation will become invalid. |
| `tests/e2e/cross-browser-shell.spec.ts` | first project `h3 a` referral URL | Retarget to the single project CTA. |
| `tests/e2e/responsive-layout.spec.ts` | project grid columns, object containment, page width | Extend to internal card/media bounds and wrapping. |

The supplied reference declares categories `AI/ML` for GoClaw/MultiClaude and `MCP` for Pancake/Sapo. The approved brainstorm explicitly accepts modeled category metadata, while repository YAML remains authoritative for project names, destinations, descriptions, tags, images, and order.

## Recommended Minimal Typed Contracts

### Structured author positioning

Add one required nested field to `authorSchema`:

```ts
homepagePositioning: z.object({
  lead: z.string().trim().min(1),
  emphasis: z.string().trim().min(1),
}),
```

Recommended usage:

- `lead`: neutral first hero line/phrase.
- `emphasis`: accent second line/phrase.
- `bio`: unchanged exact scalar used by Person JSON-LD and article author cards.

Why nested: the two strings are one atomic homepage composition and should not become generic author biography fields. Why required: only one parsed author exists, and silently falling back to punctuation splitting would recreate the failure the contract is meant to prevent.

Do not add typography, color, line breaks, HTML, or an array of arbitrary fragments to data. Components own markup and visual emphasis.

### Project category

Add a closed schema and field:

```ts
const projectCategorySchema = z.enum(['AI/ML', 'MCP']);

export const featuredProjectSchema = projectSchema.extend({
  category: projectCategorySchema,
  tags: z.array(z.string().trim().min(1)).min(1),
  image: mediaSchema,
});
```

Populate YAML in existing order:

| Project | Category |
| --- | --- |
| GoClaw | `AI/ML` |
| MultiClaude | `AI/ML` |
| Sapo MCP | `MCP` |
| Pancake MCP | `MCP` |

Do not infer category from tags, name, URL, or repository owner. Do not reorder records to match the demo.

### Featured-post selector

Add the helper beside the existing post filters:

```ts
type FeaturedPostCandidate = {
  data: {
    draft?: boolean;
    featured?: boolean;
    pubDatetime: Date;
  };
};

export function selectFeaturedPost<T extends FeaturedPostCandidate>(
  items: readonly T[],
): T | undefined {
  const sorted = sortByDateDesc(filterNonDraft(items));
  return sorted.find((item) => item.data.featured === true) ?? sorted[0];
}
```

The generic constraint is the minimum needed by selection. It keeps unit tests lightweight and supports real `BlogEntry` values without casting. The function does not mutate caller input: filtering and sorting return new arrays.

Do not add a separate `FeaturedPost` DTO. `BlogEntry` already carries every required verified field. Route/category/date presentation should be derived at render time with `postSlug`, `postUrl`, `categoryLabel`, and `toLocaleDateString('vi-VN', ...)`, matching existing post components.

### Component boundary

Recommended props:

```ts
interface ProfileDashboardProps {
  author: Author;
  featuredPost?: BlogEntry;
}
```

`index.astro` obtains the collection once, computes `posts`, computes `featuredPost`, and passes both to their consumers. A small `featured-post-preview.astro` accepting `{ entry: BlogEntry }` is justified if it keeps route/date derivation and the one-anchor contract out of the already-large dashboard. It should render one canonical anchor and no nested controls/links.

When `featuredPost` is undefined, omit the entire preview panel. Do not render an empty box, placeholder, fake content, or disabled link. The combined expertise/topics panel remains and the layout must collapse naturally.

## Deterministic Selector Semantics

Normative order:

1. Exclude only entries where `data.draft === true` (existing missing/false semantics remain published).
2. Sort remaining entries by `pubDatetime` descending.
3. For equal timestamps, retain original input order.
4. Return the first sorted entry with `featured === true`.
5. If none is featured, return the first sorted entry.
6. If no non-draft entry remains, return `undefined`.

Consequences:

- Multiple featured entries: newest featured wins.
- Newer unfeatured versus older featured: older featured wins because preference occurs after sorting but searches the full sorted list.
- Tied featured entries: first input entry wins.
- No featured entries with a date tie: first input entry wins.
- Draft featured entries never win.
- Caller input stays unchanged.

Modern ECMAScript specifies stable `Array.prototype.sort`; the existing spread in `sortByDateDesc` both preserves caller input and provides the required tie behavior. Do not add an ID/slug tiebreaker: that would contradict the approved stable-input-order rule. Determinism is relative to collection input order; if future product requirements demand environment-independent tie ordering, that is a separate contract decision.

## File Inventory

### Contract/data implementation

| File | Change |
| --- | --- |
| `src/lib/authors.ts` | Add and populate required `homepagePositioning`; preserve every existing field and fallback. |
| `src/lib/posts.ts` | Add generic pure `selectFeaturedPost`; keep existing helpers unchanged. |
| `src/lib/projects.ts` | Validate closed project category; preserve loader signature/order/HTTPS parsing. |
| `src/content/pages/featured-projects.yaml` | Add explicit category to all four records without reordering. |
| `src/pages/index.astro` | Select featured entry from the same loaded collection and pass it to dashboard; keep all posts for grid and `bio` for JSON-LD. |

### Rendering integration

| File | Change |
| --- | --- |
| `src/components/home/profile-dashboard.astro` | Render structured hero; consolidate intro without dropping highlights; combine expertise/topics; conditionally place featured preview. |
| `src/components/home/featured-post-preview.astro` (new, recommended) | Derive canonical path/category/date and render one semantic link from `BlogEntry`. |
| `src/components/projects/project-card.astro` | Render category and keep exactly one safe external CTA. |
| `src/components/projects/featured-project-grid.astro` | Layout-only if card proportions/rhythm require it; never sort. |

### Focused tests

| File | Required delta |
| --- | --- |
| `tests/unit/authors.test.ts` | Exact positioning structure/copy; existing identity/highlight/social/fallback assertions remain. |
| `tests/unit/post-filters.test.ts` | Featured, fallback, multiple featured, tied dates, draft featured, all drafts, empty, and input non-mutation. Add `featured?` to synthetic test data. |
| `tests/unit/projects-data.test.ts` | Exact category sequence plus invalid/missing category rejection; preserve order/URL/media assertions. |
| `tests/e2e/homepage.spec.ts` | Two-level hero, preserved verified claims, conditional preview content from collection, canonical route/category/date, one preview link, category chips, one project CTA. Update old `h3 a` assertion. |
| `tests/e2e/cross-browser-shell.spec.ts` | Retarget project referral assertion from removed heading link to CTA. |
| `tests/e2e/responsive-layout.spec.ts` | Assert profile/card/media/tag bounds at 320/768/1280 in both themes, not document width alone. |

Regression suites that should remain green without contract edits: `tests/unit/content-schema.test.ts`, `tests/unit/homepage-assets.test.ts`, `tests/e2e/homepage-filter.spec.ts`, `tests/e2e/eeat-pages.spec.ts`, `tests/e2e/shared-shell.spec.ts`, theme/search/newsletter/build/SEO suites.

`src/content.config.ts` requires no change. `blogSchema` already owns `featured`; duplicating or moving the field would add schema drift risk.

## Test Matrix

### Selector unit cases

| Input | Expected |
| --- | --- |
| Empty | `undefined` |
| Only drafts | `undefined` |
| One published unfeatured | That entry |
| Newer unfeatured + older featured | Older featured |
| Multiple featured with different dates | Newest featured |
| Featured draft + published fallback | Published fallback |
| Equal-date featured entries in A/B order | A |
| Equal-date unfeatured entries in A/B order | A |
| Frozen/read-only input | Selection succeeds; input order unchanged |

### Render/integration cases

- Hero renders `lead` and `emphasis` as separate controlled nodes; no punctuation splitting.
- Homepage JSON-LD still contains the unchanged `bio` description and exactly the existing three schema blocks.
- Introduction retains both current highlight claims even though card anatomy changes.
- Preview title, description, category label, date, and href equal the selected collection record.
- Preview contains exactly one anchor and no invented read time.
- Empty selector result produces no preview panel; dashboard remains valid.
- Project category values and approved order are visible.
- Each project has exactly one external anchor with HTTPS, `target="_blank"`, `rel` containing `noopener`, and `ref=nguyennlt.com` exactly once.
- Long descriptions/tags remain inside card bounds; media stays contained; no horizontal overflow in either theme.

## Risks and Mitigations

| Risk | Impact | Mitigation |
| --- | --- | --- |
| Repurposing `bio` for hero layout | Changes Person JSON-LD and article author cards | Add `homepagePositioning`; assert `bio` unchanged. |
| Punctuation-based hero split | Copy edits break composition | Required typed fields; direct render only. |
| Selector called on drafts/unsorted data | Wrong promotion or leaked draft | Selector owns filtering and sorting; direct unit coverage. |
| Unstable tie expectations | Cross-run featured changes | Rely on specified stable sort and controlled input order; document no secondary key. |
| Duplicated collection fetch | Build work and divergent arrays | One `getCollection('blog')` in homepage; derive both outputs. |
| New preview duplicates route logic | Broken canonical paths | Reuse `postSlug`, `postUrl`, `categoryLabel`. |
| Empty collection leaves broken grid | Empty visual shell | Optional prop and conditional whole-panel render. |
| Fixture presented as production editorial content | Misleading launch state | Keep demo language/launch gate; never hardcode or call preview production-real. |
| Project taxonomy inferred from tags | Hidden classification rules | Explicit closed enum in YAML/schema. |
| Category enum becomes prematurely broad | Opaque taxonomy | Keep only approved `AI/ML` and `MCP`; expand only with a new record requirement. |
| Single-CTA change breaks existing selectors | False e2e failures or missed referral check | Deliberately update `homepage.spec.ts` and `cross-browser-shell.spec.ts`. |
| Required Author field affects shared consumers | Parse failure at build | Populate the sole record in the same contract checkpoint; run author unit test before UI work. |

## Phase Boundaries

### Phase 1 — Red tests and typed data contracts

Owns `authors.ts`, `posts.ts`, `projects.ts`, project YAML, and their three unit tests. Establish red/green proof for structured positioning, explicit category, selector semantics, and preserved existing values/order. No component restyling in this phase.

Exit gate: focused unit tests green; `content-schema` and homepage-asset regressions green; no source data reordered; selector input non-mutation proven.

### Phase 2 — Homepage integration

Owns `index.astro`, `profile-dashboard.astro`, optional `featured-post-preview.astro`, and focused homepage e2e assertions. Integrate one collection fetch, selector output, structured hero, consolidated verified intro, combined expertise/topics, and conditional one-link preview.

Exit gate: current collection selects the expected newest fallback; semantic preview fields/route/date are collection-backed; `bio` JSON-LD unchanged; empty behavior is unit-proven; homepage filter/search/schema/newsletter contracts green.

### Phase 3 — Project rendering and responsive hardening

Owns project card/grid presentation, intentional e2e selector updates, internal-bound checks, and broad release gates. Preserve category/order/referral behavior while reducing each project to one CTA.

Exit gate: 320/768/1280 light/dark bounds pass; exactly one safe CTA per project; full lint, Astro check, unit, build, and Playwright suites pass.

Do not mix contract invention into later visual phases. If a category label or positioning statement changes after Phase 1, treat it as an explicit content decision, not a CSS adjustment.

## Actionable Next Steps

1. Put the Phase 1 selector/data tests red before source changes.
2. Implement the three minimal contracts and re-run focused unit tests.
3. Integrate featured preview without changing `blogSchema` or collection loading.
4. Update only e2e selectors invalidated by the intentional one-CTA anatomy.
5. Finish with responsive internal bounds and broad regression gates.

## Unresolved Questions

None. The approved reports settle content authority, project order, category labels, featured precedence, tie behavior, empty behavior, and fixture launch status.
