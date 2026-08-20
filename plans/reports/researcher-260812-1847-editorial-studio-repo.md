---
title: Repository scout — Editorial Studio
date: 2026-08-12
status: complete
---

# Repository scout — Editorial Studio

## Summary

The approved direction fits the repository: Markdown/MDX remains in `src/content/blog`, `blogSchema` is already a pure reusable Zod module, and GitHub Actions + Cloudflare Pages are authoritative build/deploy gates. There is no existing authentication, GitHub API client, media-upload service, Studio app, or workflow-status integration.

Critical fix: `.github/workflows/deploy-pages.yml` ignores `**.md`; a content-only commit to `main` therefore does **not** start the production deployment it is meant to represent. Replace this broad ignore with an allow/ignore policy that still deploys for `src/content/blog/**` (both `.md` and `.mdx`) and `public/images/blog/**`.

## Evidence inventory

| Area                  | Existing owner/pattern                                                                                                                                          | Planning implication                                                                                                                                                                                                                                                |
| --------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Blog contract         | `src/lib/content-schema.ts`, re-exported by `src/content.config.ts`                                                                                             | Reuse `blogSchema` and `BlogFrontmatter`; do not duplicate the frontmatter contract in Studio. Required: title, description, pubDatetime, category. Defaults cover tags, draft, featured, author, lang; modDatetime/ogImage optional.                               |
| Paths/URLs            | Content loader accepts `src/content/blog/**/YYYY-MM-DD-<slug>.{md,mdx}`; `src/lib/slug.ts`, `src/lib/category.ts` map date-prefixed ids to public category URLs | Studio must map enum category to directory slug, create date-prefixed filenames, preserve extension, and never infer public paths from untrusted input.                                                                                                             |
| Publishing visibility | `src/pages/[category]/[slug].astro`, RSS, OG, Pagefind/LLMs and post helpers filter `draft`                                                                     | A draft committed to a Studio branch is not production; a `draft: true` commit to `main` is also intentionally hidden from public output. Publishing must flip draft only in the confirmed main commit.                                                             |
| Markdown preview      | `src/layouts/blog-layout.astro` + `src/components/layout/prose.astro`                                                                                           | Share/extract the prose class contract for Studio preview. The production page also supplies metadata, TOC, author card and SEO; a markdown-only preview will not be fully faithful unless the preview renders through the same Astro content pipeline.             |
| Image convention      | `public/images/blog/<article-slug>/*.webp`; Markdown uses image alt text and direct `/images/blog/...` paths                                                    | Upload API needs an allowlisted target below this root, WebP validation/normalization, collision behavior, and generated Markdown that contains alt text. Current content does not evidence a caption convention.                                                   |
| Worker pattern        | `workers/newsletter/src/index.ts` is a thin entry point; pure logic lives in `src/lib/newsletter/handler.ts`; `wrangler.toml` owns its custom domain            | Use the same split for Studio: testable pure handlers/services in `src/lib/studio/**`, thin Cloudflare Worker entry in `workers/studio/src/index.ts`. Keep Studio and newsletter origins/configuration distinct.                                                    |
| Delivery              | CI runs typecheck, lint, unit, content gate, build, Playwright. Pages deploy comes from `main`; existing worker deploy uses Wrangler Versions                   | GitHub Actions remain the final guard. Studio needs GitHub Actions read/status access to show the existing CI/deploy states; it must not claim an update is deployed merely because a GitHub Contents write succeeded.                                              |
| Design/accessibility  | Semantic theme tokens in `src/styles/tokens.css`; 44px control targets; focus-visible; light/dark; reduced motion; responsive verification at 320/768/1280      | Full mobile editing needs a single-column composer, sticky-but-non-obscuring action bar, horizontal-safe diff/editor, keyboard focus flow and status text. Existing desktop article TOC only becomes a grid at `lg`; it is not an editor layout to reuse wholesale. |

## Proposed implementation phases and exact likely surfaces

### 1. Shared contracts and server-side Git boundary

Create:

- `src/lib/studio/content-paths.ts` — category/path parsing, filename/path allowlists, image-root rules, traversal rejection.
- `src/lib/studio/markdown.ts` — parse/serialize Markdown frontmatter using `gray-matter`, call `blogSchema.safeParse`, enforce explicit `modDatetime` policy.
- `src/lib/studio/github-client.ts` — injected GitHub REST transport, repository-scoped reads/writes, base-SHA optimistic concurrency, branch/commit/compare/run helpers.
- `src/lib/studio/publish-service.ts` — draft branch save, main publish/update, diff confirmation token/base SHA, optional PR, rollback-as-new-commit.
- `src/lib/studio/media-service.ts` — allowlisted WebP upload contract; image transformation choice must be resolved before implementation (no image transformer dependency currently exists).
- `workers/studio/src/index.ts` and `workers/studio/wrangler.toml` — separate custom domain `studio.nguyennlt.com`, Worker secrets and route handling.

Modify:

- `package.json` / lockfile only for actual Studio dependencies (none is required for path/schema/GitHub REST work).
- `tsconfig.json`, `eslint.config.js`, `vitest.config.ts` only if the new worker/app needs explicit inclusion/resolution.

Test seams: dependency-inject `fetch`, clock and GitHub repository settings; unit-test all path validation, schema errors/defaults, SHA conflict, sanitized commit messages, draft-vs-main targeting, rollback contents, and disallowed MIME/path cases. Model handler tests after `tests/unit/newsletter-handler.test.ts`.

### 2. Studio web application and responsive editor

Create a separately deployable Studio application, likely `apps/studio/` (its own `astro.config.mjs`, `package.json` if the repo becomes a workspace, pages/components/styles). The current root is a single Astro static app with `site: https://nguyennlt.com`, no `pnpm-workspace.yaml`, and one Pages project; adding Studio routes to the public app cannot provide the required separate domain/deployment/auth boundary cleanly.

Likely components:

- `apps/studio/src/pages/index.astro`, `apps/studio/src/pages/posts/[...path].astro`
- `apps/studio/src/components/studio/post-list.astro`, `post-editor.astro`, `frontmatter-form.astro`, `markdown-editor.astro`, `preview.astro`, `diff-dialog.astro`, `publish-dialog.astro`, `deploy-status.astro`, `media-upload.astro`
- `apps/studio/src/styles/tokens.css` and `global.css`, initially carrying the semantic token/touch/focus contracts from the public app rather than importing public-page shell/header components.

Do not modify `BlogLayout` to turn it into an editor. Extract only a small shared prose-class/token module if doing so avoids divergence without coupling Studio to public navigation. For preview fidelity, phase the implementation: markdown/prose preview first; only add a server-rendered preview endpoint if acceptance requires the production article frame, MDX components and Astro rendering exactly.

Add Playwright Studio specs under `tests/e2e/studio/` (or a separate Studio Playwright config if it runs independently): unauthorized UI/API, editor keyboard flow, 320/768/1280 no-overflow in both themes, 44px action targets, draft save, diff/confirm publish and conflict recovery. Existing Playwright config assumes the public root app at port 4321, so it cannot test a separate Studio build unchanged.

### 3. Delivery, auth, status and rollback integration

Create:

- `.github/workflows/deploy-studio.yml` for the Studio app/Worker deployment, with isolated concurrency from public Pages and newsletter worker.
- Optional `.github/workflows/studio-dispatch.yml` only if GitHub Actions APIs cannot provide the required workflow/deployment status without a repo-local dispatch/status bridge.

Modify:

- `.github/workflows/deploy-pages.yml` — remove `**.md` from `paths-ignore`; retain ignores for workers/plans/docs while ensuring `src/content/blog/**` and `public/images/blog/**` changes trigger build/deploy.
- `.github/workflows/ci.yml` — add focused Studio type/unit/e2e checks once its package/config exists, while retaining the public content/build gate.
- `docs/deployment-guide.md` after deployment decisions are implemented: a second Pages/Worker project/domain, Cloudflare Access policy, Worker-only GitHub credential, Studio build/deploy, and rollback operations. Do not place the credential in Pages `PUBLIC_*` variables.
- `docs/design-guidelines.md` only to record enduring Studio UI contracts if the Studio inherits/extends them.

Use a GitHub App with repository-only Contents read/write and Actions read where possible, stored exclusively as Worker secrets. Cloudflare Access identity must be verified server-side by the Worker, not trusted from a browser-supplied header. The current newsletter Worker's CORS helper is a reusable testing pattern, but its fixed allowed origin is not an auth mechanism and should not be copied as Studio authorization.

## Conflicts and decisions to preserve

- The approved brainstorm explicitly supersedes the prior draft-PR-only workflow: direct, confirmed updates to `main` are intended, PR remains optional. Do not reintroduce mandatory PRs.
- The same brainstorm requires full desktop and mobile editing; do not scope mobile to quick fixes. It does not require autosave, rich text, collaboration, AI, calendar or a database.
- `blogSchema` evolution already has a drift guard in `tests/unit/llms-schema-drift.test.ts`; adding required frontmatter fields means updating `src/lib/ai-search/collect-posts.ts` as well as Studio serialization/tests.
- The public site remains static and serves only `draft: false`. Studio's branch preview/draft listing is a separate authenticated concern; do not expose draft content through public Astro routes or Pagefind/LLMs/RSS.
- Existing public visual rules require theme parity, reduced motion, focus visibility and 44px hit targets. Studio should reuse semantic values but needs its own layout shell, not public header/footer/navigation.

## Open implementation decisions

1. Pick the Studio hosting shape: separate Astro Pages project plus Studio API Worker, or a Worker/Assets app. The current single-app Pages configuration does not decide this.
2. Confirm GitHub App availability versus a temporary fine-grained token and decide the exact GitHub Actions/deployment status API used.
3. Choose where image normalization runs. The repo only has WebP assets and no processor; browser conversion, Worker-compatible transform, or prevalidated WebP-only upload have materially different dependencies and limits.
4. Decide whether "preview gần với giao diện bài thật" requires exact server-rendered Astro/MDX output in MVP or the production prose/theme contract is sufficient.

Status: DONE

Summary: Mapped the public Astro/content/worker/test/deploy contracts and a phased file-level implementation route; identified the blocking Markdown deployment trigger defect.

Concerns/Blockers: No implementation blocker, but the four hosting/auth/media/preview decisions above must be settled during planning before code changes begin.
