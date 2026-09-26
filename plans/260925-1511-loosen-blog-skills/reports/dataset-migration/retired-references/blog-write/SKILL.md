---
name: blog-write
description: Research, write, review, and publish SEO/AEO/GEO-aware blog articles from a keyword or topic. Use for search-intent planning, analysis of the strongest organic results, evidence-backed outlines and drafts, contextual linking, editorial images via blog-visuals, independent audit via blog-audit, validation, Draft PR previews, human approval, and post-publication verification. Site-specific brand, paths, and author rules live in references/project-contract.md.
---

# Blog write

Produce an article an adult-beginner Vietnamese reader reads easily, can picture, and can retell, with the SEO structure needed to compete on Google. The human named in the project contract owns editorial approval and merge.

Canonical copy: `.agents/skills/blog-write/` (Codex). After editing any of the three skills (`blog-write`, `blog-audit`, `blog-visuals`), sync all of them across `.agents/skills/`, `.claude/skills/`, and `.cursor/skills/`:

```bash
bash scripts/sync-agent-skills.sh
```

The primary agent owns the brief, research, source verification, outline, links, and the final audit. The **user-chosen draft model** writes the article from the primary agent's packet. Read before starting:

- [references/project-contract.md](references/project-contract.md) — repository, paths, identity file, frontmatter, validation gates.
- [references/editorial-method.md](references/editorial-method.md) — identity, brief card, clarity tests, structure, evidence, links, images, draft model.
- [references/vietnamese-punctuation.md](references/vietnamese-punctuation.md) and [references/vietnamese-terminology.md](references/vietnamese-terminology.md) — the lint rules for Vietnamese prose.
- [references/answer-generative-discovery.md](references/answer-generative-discovery.md) — when AEO, GEO, or answer surfaces are in scope.
- [references/search-publication.md](references/search-publication.md) — Google Search publication checks, monitoring, and what Google ignores.
- [references/learning-loop.md](references/learning-loop.md) — what each article logs and how lessons reach the skill.

## Hard rules

Never compromise these. A break is a BLOCKER or MAJOR finding in `blog-audit`.

- Load [site identity](references/editorial-method.md#site-identity) from the file named in [project-contract.md](references/project-contract.md). A missing file or missing required field is a **stop**. Never import another site's identity; never assume `mình`–`bạn`.
- Every material fact, number, date, quote, and recommendation is verified against a source and reopened before final review. Never invent experience, quotes, tests, screenshots, outcomes, or data.
- Trust controls; qualify YMYL or otherwise high-impact claims. Apply E-E-A-T as evidence, never as a numeric score.
- Identity, roles, relationships, and disclosures are represented exactly as recorded. Never upgrade, omit, or invent one.
- The first body element is `> **Trả lời nhanh:**`: 2–4 sentences, a straight answer, no humor, never an H1/H2/H3.
- One H1. Title and meta description name the topic plainly.
- The last H2 closes the funnel job (TOFU takeaway / MOFU criterion / BOFU decision). A FAQ section, when used, comes before that close.
- Keep `draft: true` until `blog-audit` returns PASS and the visuals have been shown to the owner.
- The owner approves and merges. Never merge a PR or deploy production.
- After merge, verify the live URL and report the publication status.

## Defaults

Deviate with a stated reason; the reader must not get lost. A stated deviation is not a finding.

- **Sapo:** 2–3 paragraphs after the callout and before the first H2, doing three jobs — hình dung, giá của sự nhầm, hợp đồng đi tiếp ([Opening](references/editorial-method.md#opening)).
- **H2 → H3 bridge:** one short paragraph under an H2 that has H3s, naming the grouping criterion.
- **FAQ:** `## Câu hỏi thường gặp` before the close, on a “là gì” / TOFU explainer, when genuine leftover questions remain.
- **Representative image** after the sapo; about one image per ~600 words, plus one per hard concept, mechanism, or comparison ([Images](references/editorial-method.md#images)).
- **One running example** on a terminology-heavy article.
- **Lint:** punctuation, list markers, and terminology glosses come from the tools in step 5; fix mechanical warnings before audit. Punctuation alone is never a BLOCK.

## Workflow

A narrower request (research-only, outline-only, draft-only) stops at its checkpoint but still starts with step 1.

### 1. Brief card

Load identity, then propose the **Brief card**: ONE Vietnamese handoff with độc giả, giọng + xưng hô, tầng phễu with its meaning, rủi ro chủ đề (thường / YMYL), vì sao bài này (the reader who needs it and the site's own angle), ví dụ xuyên suốt (only on a terminology-heavy article), trải nghiệm thật (default `không`), and model viết bài (default: the model already running; list none by name). Pre-filled from the identity file; the user replies `ok` or edits a line; skipping accepts the defaults, except a `YMYL` line, which needs an explicit reply. Template and fields: [Brief card](references/editorial-method.md#brief-card).

Before proposing it, read the learning log named in the project contract and apply entries with status `accepted` ([Use while writing](references/learning-loop.md#use-while-writing)).

Hard stops only: missing identity file or required field, a SERP audience that conflicts with the confirmed audience, first-hand `có` without usable detail, a `YMYL` line awaiting the owner's reply, and an unqualifiable YMYL topic ([Topic risk](references/editorial-method.md#topic-risk)). Record AEO/GEO applicability with a reason.

### 2. Research and SERP — shown, not blocking

Verify every fact against primary or authoritative sources and record the date, query, locale, and access limits. Sample up to 10 distinct relevant organic pages for the target intent: exclude ads and duplicates, inspect the pages themselves because snippets are weak evidence, and note any substitution. Synthesize primary and secondary intent, dominant format, expected depth, recurring questions and entities, freshness risk, the gap this site can fill, and the AEO/GEO scope.

Show the synthesis and the compact matrix, then continue. If the SERP's likely audience conflicts with the confirmed audience, stop and show that conflict. Method: [Research and evidence](references/editorial-method.md#research-and-evidence).

### 3. Outline and joints map — shown, not blocking

One H1, then an H2/H3 hierarchy that answers the primary intent early. Add a proposed title, slug, meta description, category, tags, target internal links, reverse-link targets on related live posts, evidence needed, and initial `VisualBrief` objects for candidate visuals.

Show the joints map: each later H2 as previous answer → next question, plus one grouping-criterion sentence for every H2 that has H3s. Revise the hierarchy here while a joint fails. Rules: [Structure](references/editorial-method.md#structure).

### 4. Draft

Build a self-contained writing packet for the confirmed model: audience, Voice card, funnel stage and commercial-goal flag, running-example decision, first-hand decision and detail, approved metadata, target length, outline, joints map, verified research synthesis, claim→source map, the terminology map from `node scripts/terminology.mjs packet <term> ...`, allowed internal links and owed reverse links, visual placements, the live frontmatter shape, the opening order, the E-E-A-T evidence map with Who/How/Why, and every factual or first-hand constraint. The draft model writes from the packet and does not browse. Routing: [Draft model](references/editorial-method.md#draft-model).

Save the returned article to the path in the project contract with `draft: true`, using the live schema. If the chosen model is unavailable, stop and report the blocker; never silently swap models.

Ask for the complete Markdown article only: valid frontmatter, source links beside supported claims, and the project-contract missing-evidence marker wherever first-hand material is missing. Opening order (the sapo length is a default):

```md
> **Trả lời nhanh:** <câu trả lời thẳng, 2–4 câu>

<2 hoặc 3 đoạn sapo: hình dung, giá của sự nhầm, hợp đồng đi tiếp>

## <câu hỏi thật của mục đầu tiên>
```

### 5. Lint and fix

```bash
node .agents/skills/blog-audit/scripts/analyze-article.mjs <file>
node scripts/terminology.mjs check <file>
```

Fix the mechanical warnings (punctuation, list markers, glossary form, heading order, paragraph length) before audit. Rules: [vietnamese-punctuation.md](references/vietnamese-punctuation.md), [vietnamese-terminology.md](references/vietnamese-terminology.md).

### 6. Links

Inventory the current live posts and durable pages first, then validate every route. Add contextual internal links only where they continue the reader's next question, reverse links to related live posts in the same cluster, and external links only to the proper source for a claim. There is no mandatory link count; report a missing destination instead of forcing one. Rules: [Linking](references/editorial-method.md#linking).

### 7. Visuals

As soon as the draft is saved, read and follow the installed `blog-visuals` skill (`blog-visuals/SKILL.md`) in this same run, before audit. Do not write prompts, choose styles, generate rasters, or place images first. Pass the article, the `VisualBrief` objects, the confirmed audience and Voice card, the evidence map, and the word count. Accept only a completed `VisualAssetManifest` that passed its deterministic validator, keep an unsupported required visual `blocked`, and require every accepted production image to be shown to the owner in chat as an image before audit. Claude Opus writes the final AI-raster prompt, and that rule lives only in `blog-visuals`.

### 8. Audit

Invoke the installed `blog-audit` skill as the publication gate with the raw candidate, the brief, the packet, the source map, and the manifest. Do not prime it with earlier results or claimed improvements. Fix mechanical lint first, keep `draft: true` until it returns PASS, and treat `BLOCK` as a stop until the blocking evidence is resolved. The write → lint → audit → revise loop runs at most **two** revise rounds; after that, report the remaining findings to the owner instead of looping. Severity model: `blog-audit/references/audit-method.md`.

### 9. Draft PR and owner approval

Create a `post/<slug>` branch and a Draft PR when GitHub access is available. PR body: keyword, intent, audience, Voice card, funnel stage, draft model, differentiator; research summary and source list; unresolved claims; E-E-A-T and Who/How/Why summary; AEO/GEO decisions; link summary with reverse links or an owed-link note; image provenance and alt text; commands run and results; preview URL or an explicit statement that no remote preview exists; the expected production URL.

Set `draft: false` only for the publication candidate, then run the project's checks and inspect the rendered page (desktop and mobile, light and dark, callout first, table of contents, images, OG output, links). Stop for the owner's explicit approve/revise decision; approval does not authorize merging.

### 10. Publication verification

After the owner merges, monitor the production workflow and verify the live URL against [Publication checks](references/search-publication.md#publication-checks): HTTP 200 over HTTPS, indexability, one consistent canonical, title signals, visible dates matching the article schema, crawlable images, sitemap and RSS, internal links, and the deployment result. When Search Console access exists, record URL Inspection and Sitemaps status as observed evidence. Report `LIVE AND VERIFIED`, `MERGED, DEPLOYMENT PENDING`, or `BLOCKED`, with evidence. Never hide a CI, deployment, DNS, indexing, or route failure, and never promise indexing or a ranking. Later performance reviews and traffic-drop diagnosis follow [Monitoring](references/search-publication.md#monitoring).

### 11. Learn

After audit, after the owner's review, and after publication, append lessons to the learning log: causes behind `BLOCKER`/`MAJOR` findings, repeated `MINOR`s, and every owner correction with its reason. Never edit a skill during the article run; lessons reach the skill only through a separate owner-approved skill PR. Rules: [learning-loop.md](references/learning-loop.md).

## Output checkpoints

1. **Brief card** — the one Vietnamese handoff proposed from identity; stop for `ok` or edits.
2. **SERP** — intent synthesis and the compact 10-page matrix (shown).
3. **Outline** — hierarchy, joints map, metadata, links, visual briefs (shown).
4. **Visuals** — `blog-visuals` called as soon as the draft is saved; production images shown in chat, or an explicit `no-visual` / `blocked` statement.
5. **Review candidate** — changed files, checks, preview, approval checklist.
6. **Publication** — merge, deployment, and live-verification status, plus the lessons appended to the learning log.

Keep each handoff compact. Honor a narrower request and stop at its checkpoint; the Brief card still comes first.
