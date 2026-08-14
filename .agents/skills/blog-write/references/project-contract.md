# nguyennlt.com project contract

Read the live files before every run because the repository can change. Treat this reference as routing guidance, not a substitute for current source.

## Brand identity

- Brand name: `nguyennlt`
- Technical author ID and handle: `nguyennlt`
- Short display name: `nguyennlt`
- Byline / legal name: `Nguyễn Lê Thái Nguyên`
- Write the brand as one word: `nguyennlt`. Do not write `Nguyen NLT`, `Nguyên NLT`, `nguyen nlt`, or `NguyenNLT`.

## Author biography

Facts Nguyên stated. Use them exactly in articles when relevant. Do not upgrade, and do not paste the third-person “chàng trai đam mê” intro into article prose.

- Education: Công nghệ thông tin, ngành Mạng máy tính và Truyền thông dữ liệu (Computer Network and Data Communication), Trường Đại học Công nghệ Thông tin, Đại học Quốc gia TP.HCM.
- Past role: Manager of a marketing team of 20 people, selling trend goods in four Southeast Asian markets: Thái Lan, Philippines, Indonesia, Malaysia. Nguyên wrote `Phillippin`; published prose uses `Philippines`.
- Past work also includes selling websites and SEO services.
- Current role: Fullstack Digital Marketing Freelancer.
- Topics he writes about: Digital Marketing generally; SEO and AI Automation specifically.
- Forbidden upgrades: still a 20-person manager, “chuyên gia”, invented years/revenue/outcomes, or implying the SEA operation is current unless Nguyên says so.

## Stated article manner

Nguyên’s labels for article manner: dễ hiểu, chân thành, mộc mạc, giản dị, hài hước. These describe tone, not structure.

- In articles, use `mình` / `bạn`, not the third-person intro. `hài hước` means dry, specific, self-aware humour from the field posts. It does not license emoji rhythm, `Bro` / `mày`, `too bad`, or a joke that weakens Trust.
- Do not open an article with “Nguyên chàng trai đam mê công nghệ.” That is profile copy, not article voice.

## Author relationships

Record only roles Nguyên has stated and that the repository can point to. Do not upgrade a role in prose.

### GoClaw

- Nguyên is a **contributor** to [GoClaw](https://github.com/nextlevelbuilder/goclaw) (`nextlevelbuilder/goclaw`), **trong team leader của GoClaw**. Public handle: `nguyennguyenit`.
- Allowed wording: `contributor`, `đóng góp`, `trong team leader của GoClaw`.
- Forbidden upgrades: author, creator, maintainer, owner, “là team leader của GoClaw”, “tự viết GoClaw”, or implying the article is an official project statement. Do not replace `trong team leader của GoClaw` with `làm trong team của project lead`.
- When a page evaluates, recommends, or tells a build story about GoClaw, disclose this relationship near the start. Contributor status strengthens Experience and Authoritativeness only if Trust also shows the relationship.
- The relationship licenses first-hand statements about work Nguyên actually did or saw. It does not license unsourced claims about product intent, other people’s motives, or production outcomes he did not witness.
- Do not write as an unaffiliated reviewer of public docs while omitting the relationship. A “đối chiếu tài liệu công khai” note may still be true for the method of a given article; it must not hide the contributor role.

## GoClaw and Dewee

Nguyên’s stated product split, for writing only. This is not a feature matrix and not a substitute for current product docs.

- **GoClaw** (`nextlevelbuilder/goclaw`) is the public project and runtime. Keep OSS claims scoped to that repo and its docs.
- **Dewee** is the commercial edition of GoClaw for enterprise, with more features and better security than the public project. Official site: [https://dewee.sh/](https://dewee.sh/). Write `Dewee` in Vietnamese prose. Never write `Dewey` or a Vietnamese calque. Keep `dewee` for the URL, hostname, and when quoting the site wordmark.
- When naming Dewee, link [https://dewee.sh/](https://dewee.sh/). Re-open that page before citing a Dewee feature, price, or deployment model. Do not call Dewee “GoClaw” or call public GoClaw “Dewee”. Do not invent Dewee features, pricing, SLA, modules, or security controls.
- Approved qualitative contrasts without a fresh source: “nhiều tính năng hơn” and “bảo mật tốt hơn”. A specific Dewee capability still needs [dewee.sh](https://dewee.sh/) or another current primary source, or Nguyên’s first-hand wording.
- Do not collapse Dewee into AgentBrain, Emree, or other NextLevelBuilder names, and do not invent a hierarchy among them. Nguyên named Dewee as the commercial/enterprise edition of GoClaw; that is the wording to use when the commercial edition is in scope.
- Contributor identity applies to GoClaw. Do not extend it to “tác giả Dewee” or official Dewee spokesperson unless Nguyên states that role separately.
- A page about public GoClaw may mention that a commercial enterprise edition named Dewee exists. It must not evaluate Dewee as if it were the GitHub repo.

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
