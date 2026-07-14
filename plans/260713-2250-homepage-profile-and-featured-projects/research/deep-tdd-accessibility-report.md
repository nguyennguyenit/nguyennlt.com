# Deep TDD, Accessibility, Responsive, and Performance Research

Date: 2026-07-13  
Scope: approved homepage profile dashboard, four featured projects, shared-header update, `/about` and `/projects` consolidation, and regression protection.  
Method: repository inspection only; no source implementation or test execution.

## Testing Baseline

The repository uses Vitest 4 with `happy-dom` for `tests/unit/**/*.test.ts` and Playwright 1.59 against a production build served by `astro preview`. Playwright runs every E2E spec in Chromium; only `cross-browser-shell.spec.ts` also runs in WebKit. E2E tests are fully parallel, have no local retries, and retry twice in CI.

There is no accessibility engine, screenshot-baseline package, Lighthouse runner, or coverage script in `package.json`. Vitest's coverage configuration covers only `src/lib/**/*.ts`, and `@vitest/coverage-v8` is not declared, so coverage should not be treated as an available gate until the dependency and script are intentionally added.

### Current coverage inventory

| Contract | Existing evidence | What it currently proves |
|---|---|---|
| Homepage structure | `homepage.spec.ts`, `smoke.spec.ts` | Existing H1/copy, exactly three demo posts, article order, newsletter after post grid, two JSON-LD scripts, singleton hero search dialog |
| Homepage progressive enhancement | `homepage-filter.spec.ts` | One pressed filter, keyboard operation, polite count, post visibility, no-JS post availability, selected-chip dark colors |
| Responsive layout | `responsive-layout.spec.ts` | Existing post grid is 1/2/3 columns at 320/768/1280; selected pages have no overflow in both themes |
| Shared shell | `shared-shell.spec.ts`, `cross-browser-shell.spec.ts` | Sticky 56px header, current six nav routes, skip link, footer links, 44px visible mobile controls, disclosure Escape behavior, compact search/theme behavior in Chromium and WebKit |
| Theme | `design-system.spec.ts`, `theme-toggle.spec.ts`, `theme-toggle-persist.spec.ts` | First-visit light, storage bootstrap, palette/token values, toggle state/persistence, storage failure, reduced motion |
| Design tokens | `design-system.spec.ts` | Existing palette, geometry, typography, dialog shadow, focus outline, local fonts |
| Existing project/about pages | `eeat-pages.spec.ts`, `inner-surface-design.spec.ts` | `/about` contains Person text; `/projects` has three linked cards; shared card colors and dark-theme legibility |
| Project data | `projects-data.test.ts` | Nonempty records with HTTPS URLs, name, description, tags array |
| Schema builders | `schemas.test.ts` | Person optional `sameAs`; WebSite search action; minimal Organization; other pure builders |
| Homepage schema | `seo-endpoints.spec.ts` | Homepage rendered JSON-LD contains `WebSite` and `Organization` strings |
| Routes/build | `route-collision.spec.ts`, `production-smoke.spec.ts`, `build-artifacts.spec.ts` | Selected status codes, production page list, Pagefind and llms artifacts |
| Search | `pagefind-search.spec.ts` | Focus restoration, Cmd/Ctrl+K, Vietnamese query, text-safe hostile data, same-origin URLs, error reset, stale-query protection |
| Newsletter | `homepage.spec.ts`, `newsletter-flow.spec.ts`, unit handler/Turnstile tests | Homepage form remains present; standalone success/bot/error flows and backend contracts |
| SEO/content stability | `seo-endpoints.spec.ts`, schema/meta/sitemap/content unit tests | Robots, sitemap/RSS basics, BlogPosting/Breadcrumb presence, pure meta/schema/content contracts |

### Tests intentionally made obsolete by the approved change

- `eeat-pages.spec.ts`: `/about` page rendering and three-project `/projects` rendering must be replaced with homepage profile/project assertions plus redirect coverage.
- `inner-surface-design.spec.ts`: project-card assertions must navigate to `/`, not `/projects`; the article/legal checks remain valid.
- `shared-shell.spec.ts`: expected navigation must remove `/about` and `/projects` while retaining AI, SEO, Digital Marketing, and Contact in desktop and mobile variants.
- `responsive-layout.spec.ts`: `/about` and `/projects` must leave the render-surface matrix; `/` must gain profile and project layout checks. Redirect behavior is a separate contract.
- `production-smoke.spec.ts`: `/about` and `/projects` must no longer expect `200`; production must request with `maxRedirects: 0` and require exactly `301` with `/` as `Location`.
- `homepage.spec.ts`: H1/copy and exact JSON-LD script count encode the old homepage and must be replaced with the approved hierarchy and exact schema entity assertions.
- `sitemap-filter.test.ts`: the fallback example `/about` is harmless as a serializer unit fixture but obscures the migration; change it to a retained generic page and separately assert removed routes are absent from the built sitemap.

## Missing Tests to Add

### Data and assets (Vitest)

Extend `projects-data.test.ts` before changing data:

- exactly four records in this exact order: GoClaw, MultiClaude, Sapo MCP, Pancake MCP;
- every record has a unique name, valid `https:` URL, nonempty description, nonempty tags, and a local root-relative image path;
- URL parsing rejects non-HTTPS protocols rather than relying only on a regex;
- every referenced image exists under `public`, is not zero bytes, and stays within an agreed byte budget;
- records contain only fields in the typed schema and do not invent metrics, availability, location, or social claims;
- author data supplies full name, bio, approved social links, and avatar path from the repository source of truth.

Add a deterministic asset test (for example `tests/unit/homepage-assets.test.ts`) that reads file headers or uses an explicitly chosen image metadata library. It should verify positive intrinsic width/height, supported web format, intended aspect-ratio class, and file-size budget. Do not infer dimensions from filenames.

Proposed budgets, which require implementation-owner acceptance because the brainstorm sets no numeric limits:

- avatar: at most 100 KiB encoded and at least 320×320 source pixels;
- each project image: at most 250 KiB encoded, at least 640px wide, and no more than 1 MiB for all five homepage images combined;
- use WebP or AVIF for photographic/screenshot media unless PNG is measurably smaller or transparency is required.

These are delivery guardrails, not product requirements already approved.

### Tokens and component rendering (Playwright)

Extend `design-system.spec.ts` with failing checks for:

- `--radius-panel: 20px` (or the final semantic token name);
- light and dark values for tile, search, and chip shadow tokens;
- new panels/cards actually consume the semantic radius/shadow tokens;
- dark values settle after theme activation without hard-coded component colors;
- reduced motion still collapses any newly introduced hover/transition motion.

Prefer checking resolved custom-property values and one representative consumer. Avoid copying every computed shadow string onto every card.

### Header and shell (Playwright)

Update `shared-shell.spec.ts` and retain `cross-browser-shell.spec.ts`:

- desktop and opened mobile menus contain AI, SEO, Digital Marketing, Contact in order;
- neither menu contains About or Projects;
- logo link, 56px sticky height, compact search, theme toggle, skip link, footer contract, Escape-close/focus restoration, singleton dialog IDs, and 44×44 visible controls remain intact;
- Cmd/Ctrl+K still opens search from the redesigned homepage and Escape restores the actual opener;
- at 320px the header has no overflow and the menu panel stays within the viewport.

Use role/name/href assertions inside the named navigation regions. Avoid asserting cosmetic wordmark text as one concatenated string if it is split into spans for styling.

### Homepage profile (Playwright)

Add stable hooks only where roles and headings cannot express the contract. Tests should prove:

- one page-level H1 and a logical heading sequence for profile/introduction, expertise/topics, featured projects, latest posts, and newsletter;
- profile is sourced from authoritative content: Nguyễn Lê Thái Nguyên / Nguyễn NLT, approved bio, GitHub and LinkedIn, and `/contact` CTA;
- no availability badge, location, or unapproved social link is rendered;
- avatar is an `img` with useful nonempty alt text, positive `width` and `height` attributes, and a stable square rendered ratio;
- standalone links/controls have at least 44×44 targets where applicable, visible focus, and sensible keyboard order: skip link → header → profile actions → featured projects → filters/posts → newsletter;
- section landmarks and lists are used where the composition is a collection; decorative elements are hidden from the accessibility tree;
- the existing three post cards, filtering, no-JS visibility, search, and newsletter remain present after the new sections are inserted.

Do not assert biography paragraphs word-for-word beyond identity-critical excerpts; exact prose assertions turn editorial edits into false regressions.

### Featured projects (Vitest + Playwright)

Tests should prove:

- four cards render in the approved order;
- each card has one meaningful heading, description, tag list, image, and primary external link;
- external links use `https:`, `target="_blank"`, and `rel` tokens containing `noopener` (add `noreferrer` only if the product contract chooses it); the existing `ref=nguyennlt.com` behavior is preserved if still intentional;
- images have project-specific alt text, explicit intrinsic `width`/`height`, `object-fit: contain`, and a neutral semantic media background;
- images are not distorted: rendered width/height ratio matches the intrinsic ratio within rounding tolerance;
- below-fold project images use `loading="lazy"`; do not require lazy loading for an image that becomes an actual LCP candidate on a common viewport;
- no card exposes placeholder text, a missing-image icon, or reference-design fake data.

### Exact schema migration (Playwright)

Replace substring checks with parsed JSON-LD:

1. collect every `application/ld+json` script;
2. `JSON.parse` each payload and flatten arrays or `@graph` if introduced;
3. require exactly one `Person`, one `WebSite`, and one `Organization` entity on `/`;
4. require the Person `url` to equal `https://nguyennlt.com/`, with authoritative name, description, approved `sameAs`, and avatar URL if emitted;
5. reject any Person URL ending in `/about` and any duplicate nested top-level Person entity;
6. retain existing article BlogPosting/Breadcrumb coverage.

Exact entity parsing prevents false passes caused by a Person nested as an article author or a type name appearing inside unrelated text.

### Route migration and build artifacts

Local `astro preview` does not apply Cloudflare Pages `_redirects`, so split verification by layer:

- Vitest/static contract: parse `public/_redirects` and require exact `/about / 301` and `/projects / 301` rules (allow spacing, reject wildcard or temporary codes).
- Build contract after `pnpm build`: require `dist/_redirects`; require that `dist/about/index.html`, `dist/about.html`, `dist/projects/index.html`, and `dist/projects.html` do not exist.
- Sitemap contract: fetch the generated sitemap document(s) and ensure neither removed canonical URL appears.
- Production/deployed contract only: request both paths with redirects disabled; require `301` and a root `Location`. Then follow once and require homepage `200`.

Do not assert a local HTTP redirect from Astro preview: that tests a deployment feature the local server does not implement.

### Accessibility automation and manual checks

The current dependency set has no axe integration. If adding a single test dependency is accepted, add `@axe-core/playwright` and scan `/` in both themes at 320 and 1280, failing on serious/critical violations. Automated scans do not replace:

- full keyboard traversal and reverse traversal;
- visible focus against light and dark surfaces;
- skip-link destination and disclosure focus restoration;
- screen-reader names for avatar, project links, search, theme, and menu;
- heading/landmark/list semantics;
- contrast for muted copy, tags, borders, focus ring, and link states;
- 200% browser zoom at 320 CSS px without loss, overlap, or two-dimensional scrolling;
- forced-colors/high-contrast inspection if supported in the target browser;
- reduced-motion inspection.

Avoid generic assertions such as “every link is 44px”: inline prose links are exempt from the standalone-control rule.

## Red–Green–Refactor Sequence

Keep each layer independently green; do not write all E2E failures at once.

1. **Baseline (green):** run lint, Astro check, unit tests, build, and the existing focused homepage/shell/design/route suites. Record pre-existing failures without weakening them.
2. **Typed content and assets (red):** add exact four-project order/data/link/image tests plus author/avatar tests. Confirm only these new tests fail.
3. **Typed content and assets (green/refactor):** update source-of-truth types/data and add optimized assets with intrinsic metadata. Remove orphaned records only after all consumers compile. Run project/schema unit tests.
4. **Semantic tokens (red):** add panel-radius and six theme-specific depth-token assertions. Confirm failures identify missing tokens.
5. **Semantic tokens (green/refactor):** add tokens and switch representative consumers to them; retain all old palette/motion tests.
6. **Header (red):** change nav expectations to the four approved links and add absence/order assertions for desktop/mobile while retaining search/theme/skip/focus tests.
7. **Header (green/refactor):** update the shared header only; run shell, cross-browser shell, Pagefind, and theme suites.
8. **Homepage profile (red):** add semantic profile, identity, avatar, CTA, keyboard/focus, and no-fabrication assertions.
9. **Homepage profile (green/refactor):** implement the smallest profile components/data wiring; retain post/filter/search/newsletter tests.
10. **Featured projects (red):** add exact order, image geometry/loading/contain, safe-link, and responsive-card assertions.
11. **Featured projects (green/refactor):** render the four data-driven cards and optimize card boundaries only after behavior is green.
12. **Schema migration (red):** parse JSON-LD and require exact singleton Person/WebSite/Organization entities with homepage canonical.
13. **Schema migration (green/refactor):** move Person construction to `/`, then ensure other pages/articles did not gain duplicates.
14. **Route migration (red):** add `_redirects`, absent-build-output, sitemap-exclusion, and production redirect expectations.
15. **Route migration (green/refactor):** add permanent rules, delete pages, remove orphaned route references/content, and update affected smoke tests.
16. **Responsive/accessibility regression (red then green):** exercise the matrix below, fix actual layout/semantic issues, and add only deterministic assertions that caught them.
17. **Broad regression:** lint → Astro check → unit → build → focused Chromium → full Chromium/WebKit configuration → manual theme/keyboard/zoom/contrast review. Do not mask failures with retries or broaden status-code expectations.

## Viewport, Theme, and Browser Matrix

### Automated layout matrix

| Width | Light | Dark | Required homepage assertions |
|---:|:---:|:---:|---|
| 320×900 | Chromium | Chromium | one-column profile and projects; profile first; no overflow; no clipped text; menu/search/theme usable; 44px standalone targets; images contained |
| 768×900 | Chromium | Chromium | content-safe profile composition; project grid expectation based on implemented breakpoint; no min-content overflow; post grid remains two columns |
| 1280×900 | Chromium + WebKit smoke | Chromium + WebKit smoke | 360px profile column plus flexible dashboard; 24px gap; two project columns; 240px media-frame target where applicable; post grid remains three columns |

The approved design explicitly requires project cards to be one column on narrow screens and two on wide screens but does not approve an exact switch width. Test the selected semantic breakpoint, not an inferred pixel threshold, once implementation chooses it.

### Interaction/accessibility matrix

Run keyboard flow, visible focus, search singleton/focus restoration, mobile disclosure Escape, theme persistence, reduced motion, and 200% zoom at least at 320 and 1280 in both themes. Keep the compact cross-browser shell test in WebKit and extend one WebKit homepage smoke to verify project images/links and absence of overflow. Chromium remains the exhaustive engine to control runtime.

Theme setup should use `page.addInitScript` before navigation so dark mode is present at first paint. Use the toggle itself only in tests specifically covering toggle behavior.

## Image and Performance Checks

### Deterministic build-time checks

- every local image reference resolves to a file beneath `public` (or to an Astro-imported asset if the implementation deliberately uses the image pipeline);
- supported extension and MIME agree;
- encoded byte budgets pass;
- source dimensions are positive and adequate for maximum rendered size/DPR;
- emitted `<img>` has numeric `width` and `height` attributes and a stable aspect ratio;
- screenshots use contain, never cover/crop; avatar may use cover because its approved frame is square;
- no image data URI/base64 is embedded in page HTML;
- below-fold project images are lazy and async-decoded where supported;
- build output contains no duplicate full-size copies with accidental cache-busting names.

Useful repository inspection commands after assets exist:

```bash
find public/images -type f -print0 | xargs -0 stat -f '%z %N' | sort -nr
find public/images -type f -print0 | xargs -0 sips -g pixelWidth -g pixelHeight
du -ch public/images/* | tail -1
```

### Browser checks

- collect failed image responses and require none;
- after `img.decode()`, require `naturalWidth > 0` and `naturalHeight > 0`;
- compare rendered and natural aspect ratios for screenshots;
- use `PerformanceResourceTiming` as a diagnostic report, not a strict transfer-size assertion, because cache and protocol behavior can produce zero or variable `transferSize`;
- inspect LCP in a cold Chromium run and confirm project media is not eagerly competing with the above-fold profile/avatar;
- use a repeatable external performance runner only after a numeric LCP/CLS budget is accepted. At minimum, require zero observable layout shift attributable to late image dimensions.

Do not make wall-clock page-load time, screenshot download time, or compressed transfer bytes a normal Playwright assertion; those are network/machine-sensitive.

## Exact Commands

Run from `/Users/plateau/Project/nguyennlt.com`.

Baseline and broad gates:

```bash
pnpm lint
pnpm check
pnpm test
pnpm build
pnpm test:e2e
```

Focused unit cycles:

```bash
pnpm exec vitest run tests/unit/projects-data.test.ts
pnpm exec vitest run tests/unit/projects-data.test.ts tests/unit/schemas.test.ts
pnpm exec vitest run tests/unit/sitemap-filter.test.ts tests/unit/meta.test.ts
```

Focused E2E cycles (each invocation builds and serves through the configured web server):

```bash
pnpm exec playwright test tests/e2e/design-system.spec.ts --project=chromium
pnpm exec playwright test tests/e2e/shared-shell.spec.ts tests/e2e/cross-browser-shell.spec.ts
pnpm exec playwright test tests/e2e/homepage.spec.ts tests/e2e/homepage-filter.spec.ts --project=chromium
pnpm exec playwright test tests/e2e/responsive-layout.spec.ts --project=chromium
pnpm exec playwright test tests/e2e/eeat-pages.spec.ts tests/e2e/seo-endpoints.spec.ts --project=chromium
pnpm exec playwright test tests/e2e/route-collision.spec.ts tests/e2e/build-artifacts.spec.ts --project=chromium
pnpm exec playwright test tests/e2e/pagefind-search.spec.ts tests/e2e/theme-toggle.spec.ts tests/e2e/theme-toggle-persist.spec.ts --project=chromium
pnpm exec playwright test tests/e2e/newsletter-flow.spec.ts --project=chromium
```

Useful debugging commands:

```bash
pnpm exec playwright test tests/e2e/homepage.spec.ts --project=chromium --headed
pnpm exec playwright test tests/e2e/responsive-layout.spec.ts --project=chromium --repeat-each=3
pnpm exec playwright show-report
```

`show-report` is useful only if an HTML reporter is enabled for that run; the repository currently uses `list` locally and `github` in CI.

Production redirect verification must target the deployed URL explicitly. The current `playwright.config.ts` hard-codes `baseURL` and does not consume `PLAYWRIGHT_BASE_URL`, despite the production-smoke comment. Before relying on the documented environment variable, wire `use.baseURL` to it or pass a temporary config/CLI setting. Once wired:

```bash
PLAYWRIGHT_BASE_URL=https://nguyennlt.com pnpm exec playwright test tests/e2e/production-smoke.spec.ts --project=chromium
```

## Likely Flaky or Brittle Assertions

- **Exact serialized CSS values:** browser serialization converts milliseconds/rem/color alpha/shadows. Existing token tests already expect normalized strings. Read custom properties and normalize whitespace; use resolved consumer styles only where behavior matters.
- **`gridTemplateColumns.split(' ')`:** complex `minmax()`/`repeat()` values or serialized functions can make a textual column count wrong. Compare distinct card `x` coordinates or bounding boxes instead.
- **Immediate bounding boxes:** fonts and image decoding can shift dimensions. Await font readiness/image decoding or assert stable CSS constraints rather than transient pixel positions.
- **`scrollWidth === viewport width`:** valuable but insufficient alone; an absolutely positioned menu may escape only while open. Open disclosures and include both `documentElement` and body/target bounding-box checks. Allow no tolerance at 320 unless a browser scrollbar model proves otherwise.
- **`:visible` and `.all()` loops:** element sets can change between retrieval and assertion. Prefer locator-native count/assertions and stable named regions.
- **Exact biography/full-description strings:** editorially brittle. Assert identity-critical fragments and data-source contracts.
- **JSON-LD script count:** adding a valid schema changes the count. Parse entity types and require singleton types instead of hard-coding total script tags.
- **Redirect status after following:** `request.get()` follows redirects by default and reports the final `200`. Use `maxRedirects: 0` for exact `301`, then separately follow.
- **Local redirect behavior:** Astro preview does not emulate Cloudflare Pages `_redirects`; test the file/build locally and the HTTP status only after deploy.
- **Resource `transferSize` and LCP wall time:** caching, service workers, browser protocol, CI CPU, and connection reuse vary. Keep deterministic encoded-size checks and collect runtime metrics diagnostically.
- **Screenshot snapshots:** font rasterization differs across Chromium/WebKit/macOS/Linux. If introduced, keep browser/OS-specific baselines, mask nondeterministic regions, disable motion, wait for fonts/images, and use a small documented threshold.
- **Focus order after filters:** existing `Tab` assertions assume the next focusable item is the visible post link. New homepage sections may intentionally change order; scope the test to the contract or assert a complete approved sequence.
- **Production smoke environment:** it currently checks `PLAYWRIGHT_BASE_URL` to decide whether to skip, while Playwright still navigates using the hard-coded local `baseURL`. This can make a supposedly production run target localhost unless configuration is corrected.
- **Fully parallel E2E with reused server:** avoid tests that mutate shared files, global backend data, or persistent browser state. Every theme test should use an isolated Playwright context and pre-navigation storage setup.

## Recommended Definition of Done

- Focused red tests were observed failing for the intended reason before each implementation layer.
- New/updated unit, Chromium, and WebKit-scoped tests pass without broad status allowances, arbitrary waits, or retries used as a fix.
- Homepage passes the 320/768/1280 × light/dark matrix with no overflow and correct profile/project composition.
- Keyboard, focus, semantics, contrast, reduced motion, and 200% zoom are manually verified; serious/critical axe findings are zero if axe is adopted.
- Five media assets have intrinsic dimensions, no failed requests, stable layout, approved crop behavior, and accepted byte budgets.
- `/about` and `/projects` have no generated Astro HTML, are absent from sitemap/navigation, and return exact deployed `301` redirects to `/`.
- Homepage contains exactly one canonical Person plus one WebSite and one Organization entity.
- Post filters, Pagefind/search shortcuts, theme persistence, newsletter, SEO endpoints, article routes, legal pages, lint, Astro check, unit tests, production build, and full Playwright do not regress.
