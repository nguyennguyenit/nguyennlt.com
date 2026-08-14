# nguyennlt.com project contract

Read the live files before every run because the repository can change. Treat this reference as routing guidance, not a substitute for current source.

## Brand identity

- Brand name: `nguyennlt`
- Technical author ID and handle: `nguyennlt`
- Short display name: `nguyennlt`
- Byline / legal name: `Nguyễn Lê Thái Nguyên`
- Write the brand as one word: `nguyennlt`. Do not write `Nguyen NLT`, `Nguyên NLT`, `nguyen nlt`, or `NguyenNLT`.

## Homepage voice

The homepage is the canonical profile and portfolio surface. Live copy lives in `src/lib/authors.ts`, `src/content/pages/featured-projects.yaml`, newsletter defaults, and homepage meta/schema. It is the same person and the same anti-hype stance as articles, but a different job.

Do not write the homepage as a SERP article. Do not write articles in the homepage intro register. Article voice stays in [editorial-method.md](editorial-method.md). Homepage copy still follows [vietnamese-punctuation.md](vietnamese-punctuation.md) and [vietnamese-terminology.md](vietnamese-terminology.md).

Treat this section as the target register. Do not imitate the live `introduction` strings until Nguyên has approved a rewrite.

### Job by surface

| Surface | Job |
|---|---|
| H1 + lead | Name the site topic. Do not tell a story. |
| Introduction | Who Nguyên is, what he is doing now, who should stay. |
| Expertise / topic chips | Factual labels only. No slogans. |
| Featured project cards | One sentence of what the product does. No anecdote. |
| Meta, Person `bio`, newsletter | The same positioning as the H1, in a more neutral register than the intro. |

Those layers must agree. Do not let the H1, bio, intro, and newsletter state different site purposes.

### Register

- First person (`mình`) in the introduction. Direct Vietnamese. Short sentences. Dry anti-hype.
- Keep: first person, natural Vietnamese, marketer → AI/tooling path, Vietnam and ecommerce focus, refusal of agency slogans.
- Do not: dismiss the reader, use unexplained slang as personality, empty adjectives, hype `!`, or the English em dash (`—`). Anti-hype does not require sounding uninterested. A joke is allowed only when it is specific and does not weaken Trust.
- Open with fact, not attitude: name + work; then scope (AI × Digital Marketing × ecommerce, Vietnam); then who should stay and the next step.
- Prefer concrete work over vibe. One English working term per concept, and only as a real label (`SEO`, `MCP`, `Facebook Ads`).
- Do not invent case studies, metrics, expert claims, or availability. Expertise chips must match work Nguyên actually does.
- Project cards stay in the capability register even when the intro is more spoken.

## Repository and content

- Repository: `/Users/plateau/Project/nguyennlt.com`
- Package manager: pnpm
- Blog root: `src/content/blog/`
- Categories and routes:
  - `AI` → `src/content/blog/ai/` → `/ai/<slug>`
  - `SEO` → `src/content/blog/seo/` → `/seo/<slug>`
  - `DigitalMarketing` → `src/content/blog/digital-marketing/` → `/digital-marketing/<slug>`
- Filename: `YYYY-MM-DD-<slug>.md` or `.mdx`; the public slug strips the date prefix.
- Editorial images: `public/images/blog/<slug>/`
- Generated OG fallback: `/og/<slug>.png`

Read these owners before editing:

- `AGENTS.md`
- `src/lib/content-schema.ts`
- `src/content.config.ts`
- `scripts/new-post.ts`
- `data/editorial-terminology.json`
- `scripts/terminology.mjs`
- `src/pages/[category]/[slug].astro`
- `docs/deployment-guide.md`
- `.github/workflows/ci.yml`
- `.github/workflows/deploy-pages.yml`
- `docs/journals/260711-ai-agent-authoring-decision.md` when present

## Current frontmatter shape

Confirm against `src/lib/content-schema.ts`. The known fields are:

```yaml
---
title: ''
description: ''
pubDatetime: 2026-08-04T00:00:00.000Z
modDatetime: 2026-08-04T00:00:00.000Z # optional; updates only
category: SEO # AI | SEO | DigitalMarketing
tags: []
ogImage: /images/blog/example/hero.webp # optional
draft: true
featured: false
author: nguyennlt
lang: vi
---
```

Use a current ISO timestamp. Keep title at most 120 characters and description at most 160 characters. Do not add unsupported frontmatter fields.

## Safe publication model

The approved project decision is repository-native authoring with human-controlled publication:

1. Draft on a `post/<slug>` branch with `draft: true`.
2. Research, write, add links and images, and validate.
3. Switch to `draft: false` for the publication candidate.
4. Open a GitHub Draft PR and provide a verified preview when available.
5. Nguyên reviews and merges.
6. A main-branch workflow deploys to Cloudflare Pages.
7. Verify production; do not equate merge success with deploy success.

Do not merge, push directly to `main`, or run a production deployment. Do not change that policy based on an ambiguous “publish” request.

## Validation routing

Discover current scripts from `package.json`. The known useful gates are:

```bash
pnpm launch:content-check
pnpm check
pnpm lint
pnpm test
pnpm build
pnpm exec playwright test tests/e2e/blog-post-render.spec.ts tests/e2e/seo-endpoints.spec.ts tests/e2e/build-artifacts.spec.ts
```

Run focused checks first and broaden after shared or public contracts change. Do not weaken tests or conceal failures.

## Pipeline caveats to verify

- Draft posts are excluded from static routes, so a true rendered candidate requires `draft: false` on a non-main branch.
- The repository may not have an explicit pull-request preview deployment. Inspect live workflows and Cloudflare state; never invent a preview URL.
- A deploy workflow may ignore Markdown-only changes. Confirm that a merged article actually triggers deployment. If it does not, report the pipeline gap and request authorization for a separate fix rather than making an unrelated infrastructure change.
- The custom domain or production DNS may differ from the documented intended state. Verify the actual live URL.
