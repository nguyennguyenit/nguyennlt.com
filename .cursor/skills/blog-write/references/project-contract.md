# nguyennlt.com project contract

Read the live files before every run because the repository can change. Treat this reference as routing guidance, not a substitute for current source.

## Brand identity

- Brand name: `nguyennlt`
- Technical author ID and handle: `nguyennlt`
- Short display name: `nguyennlt`
- Byline / legal name: `Nguyễn Lê Thái Nguyên`
- Write the brand as one word: `nguyennlt`. Do not write `Nguyen NLT`, `Nguyên NLT`, `nguyen nlt`, or `NguyenNLT`.

## Site identity source

Author biography, recorded roles, product relationships, stated manner,
xưng hô, default audience, and article-voice constraints for **this
website** live in `src/content/pages/author-identity.yaml`. They are not
part of the portable skill. Public byline copy still comes from
`src/lib/authors.ts`.

If that YAML is missing, the portable skill must **stop** and ask the user
to declare identity, then write the answers into this path (or into another
path the user names for a different site). If the file exists but required
fields are missing, stop and ask only for those fields: **ask** xưng hô
(do not assume `mình`–`bạn`); **propose** giọng and default audience, then
ask. Write the answers into the same file. Do not reuse another site’s
identity file. Do not draft from the skill’s standing examples.

Missing first-hand evidence marker for this site: `[CẦN NGUYÊN BỔ SUNG]`.
Approver for this site: Nguyên.

Load the current site identity file before every run. Record only roles the
file states. Do not upgrade a role in prose, omit a required disclosure, or
copy another site’s identity.

## Standing author, default audience, and default voice

Confirm public author copy against `src/lib/authors.ts` and writing identity
against `src/content/pages/author-identity.yaml` before each run. Do not
invent a different author persona.

Working identity, manner, xưng hô, and **default audience** live in the
identity file, not as portable skill defaults. Propose those recorded
values, then stop for confirmation. If xưng hô is missing, **ask** (do
not assume `mình`–`bạn`). If giọng or default audience is missing,
**propose** then ask. Do not fill gaps from this contract.

- **Default article purpose (proposal):** one funnel stage inferred from
  the article content, then user-confirmed. TOFU = đầu phễu, mới biết
  (“là gì”). MOFU = giữa phễu, đang cân nhắc (so sánh). BOFU = đáy phễu,
  sắp quyết định (nên chọn gì). Personal blog: BOFU still helps the reader
  decide; it is not a pitch unless the user confirms a commercial goal.
- Do not invent a company, boss, or internal platform team for the author
  unless the identity file records that employment. Examples may sit in
  the reader’s world; the author stays outside it.

These are the seeds for the audience, Voice card, and funnel **proposals**
in `editorial-method.md`. They are not locks. Audience, voice, and funnel
ship only after the user confirms or edits them. Homepage introduction
lines in `src/lib/authors.ts` are identity, not a second article register.

## Repository and content

- Repository: current checkout. The author’s usual path is
  `/Users/plateau/Project/nguyennlt.com`.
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
- `src/content/pages/author-identity.yaml`
- `src/lib/authors.ts`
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
4. Open a GitHub Draft PR. Quote the changed passages in chat; do not use computer use, screenshots, or screen recordings as preview proof.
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
