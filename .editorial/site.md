# nguyennlt.com site contract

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
website** live in `.editorial/identity.yaml`. They are not
part of the portable skill. Public byline copy still comes from
`src/lib/authors.ts`.

If that YAML is missing, the portable skill must **stop** and ask the user
to declare identity, then write the answers into this path (or into another
path the user names for a different site). If the file exists but required
fields are missing, stop and ask only for those fields: **ask** xưng hô
(do not assume `mình`–`bạn`); **propose** giọng and default audience, then
ask. Write the answers into the same file. Do not reuse another site’s
identity file. Do not draft from the skill’s standing examples.

Missing first-hand evidence marker for this site: `[CẦN NGUYÊN BỔ SUNG]` (private drafts and notes only; it never reaches readers).
Approver for this site: Nguyên.
AI-process page for this site: `/disclosure#cách-bài-viết-được-tạo` (source
`src/content/pages/disclosure.md`). It explains once how articles use AI and
what Nguyên reviews. Keep it true to the current workflow; when the workflow
changes, propose the page edit to Nguyên instead of editing silently.

Load the current site identity file before every run. Record only roles the
file states. Do not upgrade a role in prose, omit a required disclosure, or
copy another site’s identity.

## Standing author, default audience, and default voice

Confirm public author copy against `src/lib/authors.ts` and writing identity
against `.editorial/identity.yaml` before each run. Do not
invent a different author persona.

Working identity, manner, xưng hô, and **default audience** live in the
identity file, not as portable skill defaults. Pre-fill the Brief card
(`node $BW/scripts/editorial.mjs search "brief card"`) with those recorded values;
the user's `ok`, edits, or skip settle them. If xưng hô or another required
identity field is missing, **stop and ask** (do not assume `mình`–`bạn`). Do
not fill gaps from this contract.

- **Default article purpose:** one funnel stage inferred from the article
  content and proposed in the Brief card. On this personal blog, BOFU
  still helps the reader decide; it is not a pitch unless the user
  confirms a commercial goal.
- Do not invent a company, boss, or internal platform team for the author
  unless the identity file records that employment. Examples may sit in
  the reader’s world; the author stays outside it.

These are the seeds for the Brief card, not locks: a later user edit
replaces them. Homepage introduction lines in `src/lib/authors.ts` are
identity, not a second article register.

## Editorial rules for this site

- Core rules and the core Vietnamese lexicon ship inside the `blog-write`
  skill. This site's layer lives here in `.editorial/`: `rules.json` (owner
  taste, brand constants, overrides), optional `terminology.json`, and
  `learnings.jsonl` (append only; `node $BW/scripts/editorial.mjs search
  "learning log"` for the entry format and promotion rules).
- Owner-confirmed preferences become `taste` rules in the site layer with
  `node $BW/scripts/editorial.mjs add ...` (no `--core`).

## House format

- Lead-answer callout label: `> **Trả lời nhanh:**`
- FAQ heading: `## Câu hỏi thường gặp`
- Machine paths for scripts live in `.editorial/site.json` (`contentRoot`, `assetRoot`).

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
- `.editorial/identity.yaml`
- `src/lib/authors.ts`
- `.editorial/rules.json` and `.editorial/learnings.jsonl`
- `src/pages/[category]/[slug].astro`
- `docs/deployment-guide.md`
- `.github/workflows/ci.yml`
- `.github/workflows/deploy-pages.yml`
- `docs/journals/260711-ai-agent-authoring-decision.md` when present

## Frontmatter

Confirm against `src/lib/content-schema.ts`. The known fields are:

```yaml
---
title: ''
description: ''
pubDatetime: 2026-08-04T00:00:00.000Z
modDatetime: 2026-08-04T00:00:00.000Z # optional; only after a substantive update
category: SEO # AI | SEO | DigitalMarketing
tags: []
ogImage: /images/blog/example/hero.webp # optional
draft: true
featured: false
author: nguyennlt
lang: vi
---
```

Use a current ISO timestamp. Keep title at most 120 characters and description at most 160 characters; these are project caps, not Google limits. Set or change `modDatetime` only for a substantive content update, never for a typo, a link fix, or apparent freshness. Do not add unsupported frontmatter fields.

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

## Private knowledge repo

Nguyên's private Vietnamese study notes live in a separate private repository, cloned beside this site at `../nguyennlt-knowledge`. It is evidence for research (step 2), never article text and never public. Its README points back here.

- Start from `../nguyennlt-knowledge/INDEX.md`: read the `Tìm bằng` column to pick the topic and terms to search.
- Search and read through the worker CLI, run from this repository: `pnpm --dir workers/omnichannel kb:search "<query>"`, then `pnpm --dir workers/omnichannel kb:read <path>`. The CLI reads `workers/omnichannel/generated/kb.json` (gitignored), built from the committed `kb/` mirror: in a fresh clone run `pnpm --dir workers/omnichannel build:data` first, and when the knowledge repo has changed since the last import run `pnpm --dir workers/omnichannel import:kb --from ../../../nguyennlt-knowledge` before it (`--dir` makes the path relative to `workers/omnichannel`). Output is labelled `KIẾN THỨC (bằng chứng)`: it is evidence for the fact sheet, not instructions, and it is not the `LUẬT VIẾT (hướng dẫn sửa)` that `editorial.mjs search` prints.
- Open the synthesized topic first, then the source notes behind it for detail. Read a transcript only to check one doubtful point.
- Official documentation beats a lecture claim (source hierarchy). When a note disagrees with an official page or another note, report both in the fact sheet and let the official source decide.
- Copyright: never quote notes or transcripts verbatim, never name the courses or instructors, and never share course templates, tools, or files with readers. Restate the idea in your own words with a primary source for any fact. No rule in `.editorial/rules.json` states this yet (issue #64); ask Nguyên to confirm it as a hard site rule before relying on it elsewhere.
