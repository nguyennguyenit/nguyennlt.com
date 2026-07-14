---
title: 'Phase 1 — nguyennlt.com WordPress → Astro 5 Rebuild'
description: 'TDD-structured Astro 5 rebuild: setup, design, content, SEO, AI search, integrations, launch on Cloudflare Pages.'
status: in-progress
priority: P1
effort: '~72h (10 phases, incl. 20% buffer)'
branch: main
tags: [astro, tailwind-v4, seo, cloudflare-pages, tdd, vietnamese]
created: 2026-04-22
blockedBy: [260713-1938-namethatui-site-redesign, 260714-1624-namethatui-fidelity-refinement]
blocks: []
---

# Phase 1 — nguyennlt.com Rebuild

## Goal

Rebuild `nguyennlt.com` from WordPress (no posts) to Astro 5 static on Cloudflare Pages. Editorial-Minimal custom design, dark default + toggle. SEO + AI-search (llms.txt) foundation. Clean slate (no WP migration).

## Context

- Brainstorm: `plans/20260422-brainstorm-nguyennlt-astro-rebuild/brainstorm-report.md`
- Research: `plans/20260422-brainstorm-nguyennlt-astro-rebuild/research/{astro-tailwind-setup,seo-ai-search-setup,integrations-setup}.md`
- Visual direction superseded by `plans/260713-1938-namethatui-site-redesign`: browser UI is light-first blue + sans/mono with complete dark mode. Phase 10 launch gates must run against that final build.
- Profile/portfolio route contract is being superseded by `plans/260713-2250-homepage-profile-and-featured-projects`: homepage becomes canonical, while `/about` and `/projects` permanently redirect to `/`. Phase 8/10 route and QA claims must be reconciled before launch.
- Final homepage visual hierarchy and responsive release gates are being refined by `plans/260714-1624-namethatui-fidelity-refinement`; Phase 10 must validate its reviewed output before launch.
- Current `sample-*` posts are demo-only. Replace or explicitly retire them before Phase 10 production deployment; redesign may use them for feature-branch rendering/tests.

## Conventions (must respect)

- Kebab-case filenames; descriptive names OK if long
- Code files < 200 lines — split when exceeded
- YAGNI / KISS / DRY
- TDD: red → green → refactor. Tests live in `tests/unit/` (Vitest + happy-dom) + `tests/e2e/` (Playwright)

## Phases

| #   | Phase                                                                                | Status                                     | Effort | BlockedBy |
| --- | ------------------------------------------------------------------------------------ | ------------------------------------------ | ------ | --------- |
| 1   | [Project Setup & Testing Foundation](phase-01-project-setup-testing-foundation.md)   | ✅ done                                    | 4h     | —         |
| 2   | [Design System (ui-ux-pro-max)](phase-02-design-system.md)                           | ✅ done                                    | 6h     | 1         |
| 3   | [Content Collections & Types](phase-03-content-collections-and-types.md)             | ✅ done                                    | 3h     | 1         |
| 4   | [Core Layout & Typography](phase-04-core-layout-and-typography.md)                   | ✅ done                                    | 8h     | 2, 3      |
| 5   | [SEO Foundation (Schema/Meta/Sitemap/RSS)](phase-05-seo-foundation.md)               | ✅ done                                    | 8h     | 3, 4      |
| 6   | [AI Search (llms.txt + OG Gen + IndexNow)](phase-06-ai-search.md)                    | ✅ done                                    | 6h     | 5         |
| 7   | [Pages & Pagefind Search (routing restructure)](phase-07-blog-pages-and-pagefind.md) | ✅ done                                    | 8h     | 4, 5      |
| 8   | [E-E-A-T Pages (About/Projects/Contact/Legal)](phase-08-eeat-pages.md)               | ✅ done                                    | 4h     | 4, 5      |
| 9   | [Integrations (MailerLite/Giscus/CF Analytics)](phase-09-integrations.md)            | ✅ done (Kit + Turnstile; Giscus deferred) | 6h     | 4         |
| 10  | [Deploy & Launch](phase-10-deploy-launch.md)                                         | 🟡 code ready (awaiting manual deploy)     | 7h     | 1–9       |

## Dependency graph

```
1 ──┬─► 2 ─► 4 ─┬─► 5 ─┬─► 6 ──┐
    │           │      │        │
    └─► 3 ──────┤      ├─► 7 ──┤
                │      │        ├─► 10
                ├─► 8 ─┘        │
                │               │
                └─► 9 ──────────┘
```

## Test matrix (aggregate)

- **Unit (Vitest) — SCOPE: pure TypeScript files under `src/lib/` only.** No `.astro` components (Vitest cannot parse Astro SFC without heavy shims). Covers: Zod schema, SEO meta builder, Schema JSON-LD composers, llms.txt generator, newsletter handler (pure fn), verify-turnstile, theme helpers, TOC builder, post filters, category slug, sitemap filter/serialize, RSS builder.
- **E2E (Playwright) — component & integration behaviour**: homepage load, theme-toggle click + persistence, blog post render + JSON-LD present, RSS/sitemap/llms.txt HTTP 200, newsletter happy-path (mocked via route interception), Giscus iframe present, Pagefind VN search (diacritic-stripped + case-insensitive + partial + category), OG image pixel snapshot with Vietnamese diacritics.
- **Build gates**: `astro check` (TS), `pnpm lint`, Lighthouse CI (Performance ≥90 mobile, A11y ≥95, SEO ≥95, Best-Practices ≥90).

## Rollback strategy

Each phase is an isolated commit set on a feature branch. Phase 10 (launch) keeps WordPress live until CF Pages smoke tests pass; DNS cutover is the only irreversible step — revert by switching nameservers back.

## Success criteria (phase 1 complete)

- Domain serves Astro build from CF Pages over HTTPS
- Lighthouse targets (mobile): Perf ≥90, A11y ≥95, SEO ≥95, BP ≥90 on `/`, `/ai`, `/ai/[slug]`, `/contact`
- `sitemap-index.xml`, `rss.xml`, `robots.txt`, `llms.txt`, `llms-full.txt` all 200 OK
- GSC + Bing WMT verified, sitemap submitted
- Newsletter signup → MailerLite double-opt-in works end-to-end
- Giscus comments render with theme sync
- All unit + e2e tests green in CI

## URL architecture (post validation session 1)

No `/blog/` prefix anywhere. Pretty URLs throughout.

- `/` — canonical profile, featured technical portfolio, latest posts, and email capture
- `/ai`, `/seo`, `/digital-marketing` — pillar category pages (listing + pillar intro)
- `/ai/<post-slug>`, `/seo/<post-slug>`, `/digital-marketing/<post-slug>` — posts
- `/privacy`, `/terms`, `/contact`, `/disclosure`, `/newsletter` — static pages; `/about` and `/projects` permanently redirect to `/`
- `/tags/<tag>` — tag listings
- `/rss.xml`, `/sitemap-index.xml`, `/robots.txt`, `/llms.txt`, `/llms-full.txt`, `/indexnow-key.txt`
- `/og/<slug>.png` — dynamic OG image endpoint (NOT category-nested; kept simple)

Route conflict check: category slugs `ai | seo | digital-marketing` do NOT collide with any live static page name (`privacy`, `terms`, `contact`, `disclosure`, `newsletter`, `tags`, `og`). Astro resolves static routes before dynamic `[category]` — safe.

Trailing-slash policy: Astro default `trailingSlash: 'ignore'`. Canonical = no trailing slash. Explicit in `astro.config.mjs` Phase 1.

## Architecture lock-ins (post red-team revision)

- **Worker-first for dynamic endpoints**: Astro stays `output:'static'` throughout. Newsletter runs as a dedicated Cloudflare Worker from Phase 9 (NOT as Astro hybrid API route). Phase 9 & 10 reconciled — no mid-plan architecture switch.
- **Integration hook order** (astro.config.mjs `integrations: [...]`): `llmsTxt()` BEFORE `pagefind()`. Integration array order = execution order for `astro:build:generated` and `astro:build:done` hooks.
- **IndexNow**: replaced standalone Worker with GitHub Action post-deploy `curl` to `https://api.indexnow.org/indexnow` (YAGNI). Key file stays at `public/indexnow-key.txt`.

## Unresolved questions

- Exact accent color + font pairing → resolved in Phase 2 (ui-ux-pro-max invocation)
- Logo vs wordmark → decide during Phase 2
- Internal-link-suggest automation → revisit at 20+ posts (deferred out of Phase 1)
- CSP header finalization (`_headers`) → stretch goal Phase 10
- Tag pages `/tags/[tag]` — implement in Phase 1 (recommended, low cost) or defer?
- Homepage hero copy — draft at Phase 4 or Phase 10?

## Validation Log

### Session 1 — 2026-04-22

**Trigger:** /ck:plan validate after red-team fixes
**Questions asked:** 11 (across 4 AskUserQuestion calls)

#### Confirmed Decisions

- **V1 Contact:** mailto: link only, no form infrastructure
- **V2 Legal:** Claude AI draft + author review (Decree 13/2023 VN)
- **V3 Publishing:** PR branch → CF Pages preview → merge main
- **V4 A11y:** Level 2 (axe-core CI + manual keyboard pre-launch)
- **V5 Backup:** Document monthly `git bundle` in deployment-guide
- **V6 Slug:** Date prefix filename `YYYY-MM-DD-slug.md`, clean URL (strip date prefix)
- **V7 URLs:** No `/blog/` prefix, pretty URL everywhere (`/ai`, `/ai/<slug>`)

#### Impact on Phases

- Phase 3: slug transform + category URL map (no `/blog/` prefix)
- Phase 4/5: sitemap/RSS/Schema URLs align to new pattern
- Phase 7: complete route restructure (biggest impact)
- Phase 8: contact simplified (mailto only), legal pages AI-draft step
- Phase 10: deployment-guide additions (PR workflow, backup, a11y checklist)

#### Residual Unresolved

- Tag pages `/tags/[tag]` implementation in Phase 1 — recommend include
- Homepage hero copy draft timing

## Revision 2 (2026-04-22 validation session 1)

- URL architecture lock-in: no `/blog/` prefix, pretty URLs, pillar = category slug at root
- Slug convention: date-prefix filename, clean URL slug via content.config slug transform
- Contact page simplified to mailto + social links
- Legal pages: Claude AI draft + author review workflow
- Publishing: PR branch → CF preview → merge main
- A11y Level 2: axe-core CI + manual keyboard pre-launch checklist
- Backup: monthly `git bundle` documented in deployment-guide
- Phase 8 effort: 5h → 4h (contact simplification)
- Phase 10 effort: 6h → 7h (deployment-guide additions)
