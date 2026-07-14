# Red-Team Security Review — Fact Checker

Threat model: a public static Astro site deployed to Cloudflare Pages, with local profile/project media, outbound portfolio links, JSON-LD, and permanent edge redirects. Findings below are limited to concrete confidentiality, integrity, or availability failures supported by repository evidence.

## Findings

### HIGH — The production smoke target can be redirected to an attacker-controlled origin

**Phase/section:** Phase 4, Non-Functional requirements and Function/Interface checklist.

**Concrete failure:** The plan says only that `use.baseURL` should read `PLAYWRIGHT_BASE_URL`; it does not require parsing and pinning the exact production origin. The existing skip guard uses `includes('nguyennlt.com')`, so values such as `https://nguyennlt.com.attacker.example` or `https://attacker.example/?nguyennlt.com` satisfy the guard. Once the planned base-URL wiring is added, the smoke suite can issue all relative requests to that attacker origin and report a false production pass. This defeats the plan's principal evidence that permanent redirects are live and correct.

**Evidence:** Phase 4 requires an environment override but no exact-origin validation (`phase-04-route-migration-and-hardening.md:35`, `:70`, `:85`). The current guard is substring-based (`tests/e2e/production-smoke.spec.ts:9-13`), while the config is currently hard-coded (`playwright.config.ts:9-11`). The official workflow happens to supply the correct literal today (`.github/workflows/deploy-pages.yml:76-79`), but manual/alternate CI invocation remains unguarded.

**Suggested fix:** Parse the environment value with `new URL()`, require `protocol === 'https:'`, `hostname === 'nguyennlt.com'`, an allowed/default port, and root credentials absent; compare `origin` exactly. Make the smoke test assert the actual request/final URL origin, and fail configuration early rather than skip on malformed or lookalike values.

### HIGH — Cloudflare-specific redirect behavior is first verified only after production exposure

**Phase/section:** Phase 4, Tests After and Implementation step 8.

**Concrete failure:** The only HTTP-level proof of Cloudflare `_redirects` semantics is explicitly post-deployment. In the actual pipeline, `main` is deployed to the production Pages project before the smoke job runs. A malformed, ignored, or precedence-conflicted rule therefore makes `/about` and `/projects` public 404s before detection; a failing smoke job reports the incident but does not prevent it.

**Evidence:** The plan defers the exact HTTP test until “After deployment only” (`phase-04-route-migration-and-hardening.md:103-110`) and authorizes deploy-then-verify (`:121`). The workflow deploys `dist` to `--project-name=nguyennlt --branch=main` first (`.github/workflows/deploy-pages.yml:42-47`); only a separate dependent job runs smoke afterward (`:49-53`, `:76-79`). Local Astro cannot exercise the edge rules, as the plan itself states (`phase-04-route-migration-and-hardening.md:28`, `:41`).

**Suggested fix:** Add a Cloudflare preview deployment gate, run the no-follow redirect suite against its exact preview origin, and promote/deploy production only after it passes. If preview redirects differ by platform, add an automated immediate rollback/promotion guard rather than leaving failure as post-production notification.

### MEDIUM — JSON-LD gains author-controlled strings but retains script-breakout serialization

**Phase/section:** Phase 3, Architecture and schema migration.

**Concrete failure:** Phase 3 feeds author name, biography, socials, and avatar data into a third JSON-LD block. The shared serializer uses `set:html` on raw `JSON.stringify` output. JSON escaping does not escape `<`; an input containing `</script>` terminates the script element in the HTML parser and can inject markup/script. The proposed parsed-entity tests validate schema shape/count but specify no adversarial serialization case, so this browser injection sink remains accepted.

**Evidence:** Phase 3 explicitly routes author/social/image data into Person/Organization schemas (`phase-03-homepage-profile-and-featured-projects.md:43-45`, `:68`, `:94`). Author strings are ordinary unbounded strings (`src/lib/authors.ts:1-12`, `:14-23`). `Schema` serializes with `JSON.stringify` and writes it using `set:html` (`src/components/seo/schema.astro:6-10`), and the layout places it directly in `<head>` (`src/layouts/base-layout.astro:28-31`).

**Suggested fix:** Add one safe JSON-LD serializer that replaces at least `<` with `\\u003c` (and preferably `>`, `&`, U+2028/U+2029 consistently) before `set:html`. Add a unit/render test containing `</script><script>` and prove there remains one inert JSON-LD node and no executable node.

### MEDIUM — “Root-relative” media validation still permits remote tracking and ambiguous paths

**Phase/section:** Phase 1, MediaReference checklist and unsafe-media scenario.

**Concrete failure:** The plan defines only a “root-relative source.” A naïve `startsWith('/')` or `/^\//` schema accepts protocol-relative `//attacker.example/pixel.webp`; the browser then performs a third-party request from every homepage visit. It can also accept query/fragment variants and traversal-like paths that make filesystem resolution tests ambiguous. Existing consumers place the avatar value directly into `img.src`, and the project-card extension is planned to do the same.

**Evidence:** The underspecified contract is in Phase 1 (`phase-01-start.md:62`, `:73-74`). Today `Author.avatar` and `Project.image` are unconstrained strings (`src/lib/authors.ts:1-6`; `src/lib/projects.ts:6-12`), and the author card directly renders `a.avatar` as `src` (`src/components/blog/author-card.astro:18-20`). Phase 3 extends the existing project card for media (`phase-03-homepage-profile-and-featured-projects.md:52-53`, `:91-92`).

**Suggested fix:** Define the accepted grammar, e.g. exactly one leading slash under `/images/profile/` or `/images/projects/`, no second leading slash, backslash, `..`, percent-encoded traversal, query, or fragment, and `.webp` only. Resolve with `realpath`, reject symlinks, and prove the canonical file remains under the intended public subdirectory.

### MEDIUM — The public-media pipeline has no privacy/sensitive-content sanitization gate

**Phase/section:** Phase 1, Refactor, Tests After, and staged-file review.

**Concrete failure:** The avatar and four product screenshots are copied from temporary user files and deployed publicly. The plan checks hashes, dimensions, format, size, crop, and text legibility, but never requires stripping EXIF/XMP/ICC/comments or inspecting screenshot pixels for tokens, private URLs, account identifiers, notifications, or personal data. “Scan binaries for secrets” is not an actionable control: normal diff/secret scanners do not OCR pixels or enumerate image metadata. A leaked secret or location/device metadata becomes a durable public artifact.

**Evidence:** The sources and intended public outputs are enumerated in the manifest (`research/user-supplied-assets.md:16-22`), while its verification covers only hashes/dimensions and visible composition (`:33-38`). Phase 1 converts through either `cwebp` or ImageMagick without a mandatory strip operation (`phase-01-start.md:88`); its assertions cover content fields, dimensions, and byte targets only (`:94-95`), followed by a generic binary/secret review (`:104`). The deploy job publishes the entire generated `dist` directory (`.github/workflows/deploy-pages.yml:42-47`).

**Suggested fix:** Mandate deterministic metadata stripping (`-strip`/explicit no-metadata mode), verify with `exiftool` or equivalent that no metadata profiles/comments remain, and add an explicit human/OCR review checklist for each screenshot at full resolution. Record approval by output hash, not only source hash.

### MEDIUM — The plan contradicts its own ban on committing temporary paths

**Phase/section:** Phase 1, Refactor item 4 versus the referenced media manifest.

**Concrete failure:** The plan says raw clipboard/temp paths must stay out of repository and docs, yet it links to and depends on a committed research file that records all five absolute temporary paths. Besides disclosing machine-local structure, these ephemeral paths are presented as authoritative implementation inputs even though they cannot be reproduced by another checkout. The contradiction also makes the planned “scan for temp paths” impossible to enforce without exempting the plan's own source of truth.

**Evidence:** The prohibition is explicit (`phase-01-start.md:90`, `:104`), but Phase 1 links the manifest (`:18`) and the original manifest stored five workstation-only clipboard paths (`research/user-supplied-assets.md:16-22`). GitHub CI checks out only repository content (`.github/workflows/deploy-pages.yml:22-33`), confirming those paths were not reproducible project inputs. The adjudicated manifest retains only dimensions and hashes; source paths stay outside version control.

**Suggested fix:** Remove absolute temp paths from tracked docs. Retain approved role, source hash/dimensions, destination, and provenance note; stage/copy the inputs into a private controlled intake directory outside Git before execution, or require the user to reattach them if missing.

### MEDIUM — The stated rollback cannot undo cached permanent redirects

**Phase/section:** Plan rollback and Phase 4 rollback notes.

**Concrete failure:** The plan mandates immediate `301` redirects and claims restoring the prior Cloudflare deployment/reverting Phase 4 is rollback. Browsers, intermediaries, and crawlers may cache a 301; restoring `/about` and `/projects` does not make those clients request the restored pages again. The rollback therefore cannot reliably recover availability or search behavior after a mistaken consolidation.

**Evidence:** Phase 4 requires four permanent `301` rules (`phase-04-route-migration-and-hardening.md:27`, `:53`, `:69`). Its rollback is only restore/revert/reverify (`:152-154`), and the top-level rollback similarly assumes deployment restoration is sufficient (`plan.md:79-81`). The existing redirect file demonstrates that permanent status is the project's deployed mechanism (`public/_redirects:9-11`).

**Suggested fix:** Stage the migration with temporary redirects in a preview/canary and validate destination/content before switching to 301. Document that rollback cannot clear client/search caches; define the recovery response (restore content at `/`, serve corrective links/canonicals, Search Console handling, and monitoring window) before issuing the permanent rules.

## Disposition

The plan should not be executed unchanged. The two High findings undermine the only production redirect proof, while the media and JSON-LD gaps create avoidable public-site injection/privacy exposure.
