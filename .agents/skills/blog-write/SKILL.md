---
name: blog-write
description: Research, write, review, and publish SEO/AEO/GEO-aware blog articles from a keyword or topic. Use for search-intent planning, analysis of the strongest organic results, evidence-backed outlines and drafts, contextual linking, editorial images via blog-visuals, independent audit via blog-audit, validation, Draft PR previews, human approval, and post-publication verification. Site-specific brand, paths, and author rules live in references/project-contract.md.
---

# Blog write

Canonical copy: `.agents/skills/blog-write/` (Codex). Editing this skill still requires syncing **all three** skills (`blog-write`, `blog-audit`, `blog-visuals`) across `.agents/skills/`, `.claude/skills/`, and `.cursor/skills/`:

```bash
bash scripts/sync-agent-skills.sh
```

Produce a useful, original article whose structure follows reader intent rather than keyword density. The human named in the project contract is responsible for final editorial approval and merge.

Split responsibilities strictly: the primary agent owns the brief, web research, source verification, outline, repository context, and final audit; the **user-chosen draft model** writes the complete article from the primary agent’s research packet.

Read [references/project-contract.md](references/project-contract.md) before modifying the repository. Author biography, recorded roles, product relationships, and site-local manner are **site identity**, not this skill. Follow the Site identity source section in [references/editorial-method.md](references/editorial-method.md): load the identity file named in the project contract; if that file is missing **or required fields are missing**, **stop**, ask the user to declare the missing identity, and record it in that site’s identity source before research or drafting. Do not reuse another site’s identity. Read [references/editorial-method.md](references/editorial-method.md) before SERP research or drafting. Read [references/vietnamese-punctuation.md](references/vietnamese-punctuation.md) and [references/vietnamese-terminology.md](references/vietnamese-terminology.md) before instructing the draft model or writing Vietnamese article prose. Read [references/answer-generative-discovery.md](references/answer-generative-discovery.md) whenever AEO, GEO, AI search, answer surfaces, or generative citations are in scope. When a writing run reaches image work, **immediately** read and follow the installed `blog-visuals` skill (`blog-visuals/SKILL.md`). That call is the first action of the image step: do not write prompts, pick layouts, generate rasters, or place images yourself first. Use the same skill for a later visual revision.

## Operating rules

- Work in the current repository checkout. Use the author’s usual path from the project contract when they supply no other checkout.
- Browse the current web for every SERP, factual, product, statistic, or recommendation claim. Record the research date, query, locale, and any result-access limitations.
- Treat “top 10” as 10 distinct, relevant organic pages surfaced for the target intent, not as a permanent ranking claim. Exclude ads and obvious duplicates. Explain substitutions.
- Use competitor pages to understand intent, coverage, and gaps. Never copy their language, examples, tables, or outline mechanically.
- Verify important claims with primary or authoritative sources. Never invent personal experience, client outcomes, quotes, tests, screenshots, or performance data.
- Apply E-E-A-T as an evidence-based quality framework, not as a score, keyword tactic, or standalone ranking factor. Prioritize Trust, scale scrutiny for YMYL or otherwise high-impact topics, and never fabricate experience, credentials, reputation, or authority.
- Keep research with the primary agent. Do not ask the draft model to replace SERP analysis, browse for sources, or establish unverified facts.
- Preserve unrelated user changes. Do not commit secrets or modify site infrastructure unless separately authorized.
- Keep the article `draft: true` during research and drafting. Change it to `draft: false` only when it is ready for a human preview.
- Before drafting the article, use the user-chosen draft model. On Cursor, use that model inside Cursor; never call Claude CLI from Cursor for the article draft. On Codex, if they chose Opus or Sonnet, call Claude CLI outside the sandbox; if they chose a non-Claude model Codex can run, use that Codex model. Do not silently swap models or have a different model write the initial full draft.
- Before generating an AI raster editorial image, use Claude CLI outside the sandbox with Opus 5 to produce the final image-generation prompt, then invoke the host imagegen tool with that prompt. Deterministic SVG/HTML/diagram, verified chart, and verified screenshot routes bypass this prompt pass. Explainer sketchnote does not bypass it and must not fall back to box-and-label SVG.
- Never merge a PR or deploy production. The human named in the project contract approves and merges. After merge, verify deployment and the live URL.

## Workflow

### 1. Establish the brief

Capture or infer:

- seed keyword or topic;
- language, category, and desired depth;
- known first-hand evidence the site author can legitimately add;
- topic risk, including whether it is YMYL or could materially affect health, finances, safety, or well-being;
- relevant author expertise, experience, disclosures, and existing author/About pages that can be verified in the repository, including the site identity file named in the project contract. If that file is missing **or required fields are missing**, stop here and follow the Site identity source section in [references/editorial-method.md](references/editorial-method.md). Do not draft from this skill’s memory or from another site.
- AEO and GEO applicability (`HIGH`, `MEDIUM`, `LOW`, or `NOT_APPLICABLE`) with a reason and the intended human outcome after discovery.

**Audience, voice, and funnel are user-owned.** Follow [references/editorial-method.md](references/editorial-method.md). Do not start the handoff until the site identity file exists and required fields are recorded. In one Vietnamese handoff, propose (1) audience, from the site identity `defaultAudience` or a proposal from the article if that field is missing; (2) Voice card, proposed from the site identity file (ask xưng hô if missing; propose giọng if manner is missing); (3) funnel stage with its meaning: **TOFU** đầu phễu / mới biết, **MOFU** giữa phễu / đang cân nhắc, **BOFU** đáy phễu / sắp quyết định, inferred from the article content. If the article is technical or terminology-heavy, also propose (4) one running example that can travel through the piece, then ask yes / đổi ví dụ / không cần. If it is an ordinary easy SEO or marketing article, skip that fourth line. Always ask (5) whether they want to add **real first-hand experience**; if yes, ask them to state what they did, saw, or measured, in what situation, and with what limits, so it can be woven in for genuine expertise. Always propose (6) a draft model (examples: GPT 5.6 Sol, GPT 5.6 Terra, GPT 5.5, Opus 5, Opus 4.8, Sonnet 5, Fable 5, Grok 4.6) and stop for their choice. **Stop** until the user confirms or edits audience, voice, and funnel, the running-example choice when it was proposed, the first-hand choice (no, or yes plus usable detail), and the draft model. If the request already named one of them, treat that item as decided and still propose the others. Do not lock on skip. Do not swap audience just because the keyword is technical. BOFU on a personal blog still means help the reader decide, not a sales CTA, unless they confirm a commercial goal.

Ask only when a missing answer other than unconfirmed audience, voice, funnel, a proposed running example on a terminology-heavy article, an unanswered first-hand ask, an unconfirmed draft model, or missing site identity fields materially changes the article. A missing identity file or missing required identity field is always a stop. Otherwise state assumptions and proceed. Derive a primary keyword, supporting queries, entities, and reader questions without promising search volume unless reliable data is available.

### 2. Discover search intent and analyze 10 results

Do not start this step until audience, voice, and funnel stage are user-confirmed, the first-hand choice is settled (no, or yes plus usable detail), and the draft model is confirmed. If a running example was proposed, that choice too.

Search from a Vietnamese-user perspective and inspect the pages themselves, not only snippets. Use query variants when one SERP does not yield 10 comparable pages.

For each page record: title, URL, page type, likely audience, intent served, major sections, distinctive evidence or utility, freshness, trust signals, and an actionable weakness or gap. Separate observations from inference.

Synthesize:

- primary and secondary intent;
- dominant content type and format;
- reader job-to-be-done and expected answer depth;
- recurring questions, entities, examples, and decision criteria;
- freshness requirements and risks;
- gaps the current site can fill with clearer Vietnamese context, original reasoning, practical steps, or better evidence.
- material answer questions, likely query fan-out subtopics, and discovery/citation opportunities when AEO or GEO is applicable; treat these as intent evidence, not a fixed engine recipe.

Show the synthesis and compact 10-page matrix to the user. After the matrix, compare the competitors’ likely audience with the **user-confirmed** audience. If the SERP is written for specialists and the user confirmed a non-technical audience (or the reverse), stop and show that conflict. Do not copy competitor depth, outline, or jargon into the outline. Continue to the outline only when intent and audience depth agree, or after the user picks a side.

### 3. Build the outline

Create one H1 and a logical H2/H3 hierarchy that answers the primary intent early. After frontmatter, the opening is only: (1) `> **Trả lời nhanh:**`, (2) 2 or 3 sapo paragraphs that pass the Sapo section in [references/editorial-method.md](references/editorial-method.md), then the first H2. Nothing else precedes the callout. Do not write that answer as an H2 such as `Câu trả lời ngắn`. Include only sections that help the reader complete the job. The last H2 closes the confirmed funnel job (title is not locked to `Kết luận`). If a FAQ is needed, it sits before that close. For a “là gì” / terminology / TOFU explainer, include `## Câu hỏi thường gặp` when leftover genuine questions remain. Add a proposed title, slug, meta description, category, tags, target internal links, the related live posts that must link back, and evidence needed.

**Joints check before the outline is accepted.** Follow H2 joints and the H2→H3 bridge rule in that file. Do this in step 3, not for the first time in the draft. A heading list without joints is not an outline.

For every later H2, write one line: previous answer → the question this H2 asks. Fail two H2s that could swap order, or an H2 that is a new glossary. For every H2 that has H3s, write one sentence naming the grouping criterion (what the H3s cover, how they differ, or which criterion to read them by). Each H3 must be a part of that group, not a restatement of the parent and not its own unrelated H2. H2s with no H3s skip the bridge line.

Show that joints map in the outline handoff. If a joint fails, revise the hierarchy here. If checkpoint 1 skipped a running example because the brief looked like easy SEO, and this outline is a terminology explainer, ask then. Do not build the writing packet or draft until the map passes, and until a proposed running example has a yes / other example / no.

For each candidate visual, create an initial `VisualBrief` with a unique ID, article path/slug, owning section, reader need, role (`orient`, `explain`, `compare`, `demonstrate`, or `summarize`), ground-truth relationships, claim/source evidence, prohibited fabrications, placement, and optional format/style preference. One image per 500–600 chữ is the **minimum** (`min = round(words / 600)`; `target = max(min, round(words / 550))`; illustrated articles below 500 words still get the representative image). Add more than the minimum when a passage is hard to understand. The first brief is the article representative (`ảnh đại diện`): after the sapo and before the first H2; role `summarize` or `orient`; a map of the article’s main information, not a decorative hero and not a later H2 detail. Further explainers sit after the H2 lead-in and before its first H3, after an H3’s opening answer, or after an H2’s opening answer when that H2 has no H3. Do not place an image in `Trả lời nhanh` or stack a second image between sapo and the first H2. For terminology, architecture, scorecard, checklist, or comparison explainers, set `styleFamily` to `explainer-sketchnote`, pick one article-wide `styleVariant` (`whiteboard-doodle`, `colorful-learning-poster`, or `conceptual-metaphor-sketch`), and name a layout pattern from the visual skill's layout catalog that matches the information type. In the outline (or at the start of `blog-visuals` if the outline skipped it), list all three variants, analyze this article against each, recommend one id, and stop for yes / đổi. If they named a look or attached a reference, still list the three, say which id that locks, and confirm. Do not pick a variant silently. Do not prefer paper-cut, clay, liquid glass, isometric, or cinematic. A complete illustrated-article request requires hitting that minimum; `no visual needed` is valid for one extra candidate when justified, not a way to skip the floor or the representative image.

Assign specialist concepts to keep-English, gloss-once, or Vietnamese-working before drafting. Follow [references/vietnamese-terminology.md](references/vietnamese-terminology.md). Look up decided terms; do not copy a word list into the skill or the packet:

```bash
node scripts/terminology.mjs packet <term> [<term> ...]
```

Prepare a self-contained writing packet for the draft model containing the user-confirmed audience, the user-confirmed Voice card, the user-confirmed funnel stage (TOFU / MOFU / BOFU) and whether a commercial goal was confirmed, the running-example decision (`yes` with the scene, `no`, or `not asked` because the article is ordinary easy SEO), the first-hand decision (`no`, or `yes` with the author’s supplied experience and limits), the user-confirmed draft model and host route (`Cursor in-app`, `Codex Claude CLI` when the choice is Opus or Sonnet, or `Codex native` for a non-Claude model Codex can run), intent, differentiator, approved metadata, target length, full outline, the joints map from this step (H2 previous-answer → next-question lines, and one grouping-criterion sentence per H2 that has H3s), the required opening `> **Trả lời nhanh:**` callout, the chosen sapo door and why (contrast/analogy, concrete scene, belief flip, writer’s question, or visible failure — not a default ẩn dụ), 2 or 3 sapo paragraphs that follow the Sapo section in `references/editorial-method.md` (three jobs, not a 3-beat template), verified research synthesis, claim-to-source URL mapping, allowed internal links plus owed reverse-link targets on related live posts, candidate visual placements, live frontmatter requirements, Vietnamese editorial style, the punctuation rules from `references/vietnamese-punctuation.md`, the terminology map from `node scripts/terminology.mjs packet` (keep-English / gloss-once / Vietnamese-working, plus unmatched terms), and every factual or first-hand constraint. Do not draft until audience, voice, and funnel are confirmed, and until a proposed running example has a yes / other example / no, and until first-hand is `no` or `yes` with usable detail, and until the draft model is confirmed. Include the AEO/GEO applicability decision, the questions that need direct answers, the claims that must retain subject/scope/date/version when quoted out of context, and the intended reader outcome after discovery. Do not pass unsupported competitor claims as facts.

Add an E-E-A-T evidence map to the packet:

- **Experience:** identify only genuine first-hand observations, artifacts, tests, or examples supplied by the site author in this brief; mark missing experience rather than simulating it. If they said no, or yes without usable detail, do not fill from the public bio. Biography and recorded relationships come from the current site’s identity file, never from another site’s copy or from this skill.
- **Expertise:** map the concepts, methods, caveats, and current authoritative sources needed to explain the topic accurately at the promised depth.
- **Authoritativeness:** use accurate bylines, existing author/About information, appropriate primary citations, and relevant reputation evidence without making unsupported authority claims. Represent recorded roles exactly as the site identity file states them; do not upgrade or omit a required disclosure.
- **Trustworthiness:** make sourcing, dates, limitations, uncertainty, conflicts of interest, affiliate or commercial relationships, and correction-sensitive claims transparent. Treat Trust as the controlling requirement. Writing as an unaffiliated reviewer while using insider insight recorded in the site identity file is a Trust failure.

Define the content’s **Who, How, and Why**: who created or reviewed it, how its evidence or first-hand material was produced when that context helps readers, and why the page exists for the reader. Use only repository-verified identity and biography details. Do not invent credentials or add process disclosures unsupported by the actual workflow.

Make the differentiator explicit. Flag any section that needs the author’s real experience with the missing-evidence marker in the project contract; do not simulate it.

### 4. Draft the article

Use the user-confirmed draft model. Follow Draft model in [references/editorial-method.md](references/editorial-method.md).

- **Cursor:** draft with that model inside Cursor. If the running agent already is the chosen model, it writes the article from the packet. If not, invoke the matching Cursor model with the packet. Never call Claude CLI from Cursor for this draft.
- **Codex + Opus or Sonnet** (Opus 5, Opus 4.8, “Opus”, Sonnet 5, or “Sonnet”): invoke Claude CLI from an unsandboxed execution context with `claude -p --model opus --effort high --tools "" --no-session-persistence` or `--model sonnet` (use the CLI alias that matches the chosen version when it exists), passing the complete writing packet through stdin.
- **Codex + a non-Claude model:** use that model in Codex when the host can run it. Do not call Claude CLI for GPT, Grok, Fable, or other non-Claude choices.
- If the named model is unavailable, stop, list what this host can run, and ask. Do not silently swap.

Ask the draft model to return only the complete publication-format Markdown article, including valid frontmatter with `draft: true`, source links beside supported claims, and explicit missing-evidence markers from the project contract wherever first-hand evidence is missing.

Save the returned draft under `src/content/blog/<category>/YYYY-MM-DD-<slug>.md` using the live schema. Do not silently replace it with a draft from a different model than the one they confirmed. If the chosen route cannot run (Cursor model missing, Codex Claude CLI/auth unavailable when they chose Opus or Sonnet, or Fable unavailable on Codex), stop drafting and report the blocker instead of falling back to another model.

Instruct the draft model to write to the user-confirmed audience and follow the user-confirmed Voice card. When that card is the site default, fill it from the site identity file: manner, xưng hô, and working identity. If xưng hô is missing, do not draft: ask. Gloss specialist terms unless the confirmed audience already knows them. Do not fall back to a different persona. Match the user-confirmed funnel: TOFU explains; MOFU compares and gives criteria; BOFU helps the reader decide. Do not add a sales CTA unless they confirmed a commercial goal. Keep **Trả lời nhanh** as a straight answer (no joke, no greeting). Put humor in the sapo and body, not in the callout. Title and meta description must name the topic in plain Vietnamese; humor is allowed only if a scanning reader still knows the promise. Do not joke about unverified claims, the reader’s competence, or a limitation. Use concise paragraphs, concrete examples, descriptive headings, and direct answers. Finish every thought in sapo, body, FAQ, close, captions, and alt: the confirmed reader should know the subject, the claim, and why it matters, without a hanging `nó`, a cut cause, or an invite with no object. Completeness follows audience depth in [references/editorial-method.md](references/editorial-method.md) Complete thoughts; do not fake it with a term-drop, an SDK dump, or a pep talk. If the packet has a confirmed running example, reuse that one scene through **Trả lời nhanh, body, and captions**; do not dump it as sapo sentence 1. Sapo may preview the same scene after a picture, labeled minh họa. Do not swap in a new story each H2. If the packet says `no` or `not asked`, do not invent a through-line. If the packet has first-hand material, weave only that supplied experience where it earns a claim; do not paste a profile, upgrade a role, or treat minh họa as lived. If first-hand is `no` or empty, do not invent it; keep the missing-evidence marker where a claim would need it. Use the keyword only where natural. Add tables, steps, or checklists only when they improve comprehension. Add a FAQ on a “là gì” / terminology / TOFU explainer when leftover genuine questions remain; do not add FAQ to every genre or to chase schema.

Instruct the draft model to open the body, immediately after frontmatter, in this order and nothing fuller:

```md
> **Trả lời nhanh:** <2–4 sentences that answer the primary intent>

<2 hoặc 3 đoạn sapo: làm ba việc (hình dung, giá của sự nhầm, hợp đồng đi tiếp) qua cửa đã chọn trong packet; không khóa 3 nhịp. Câu mời dùng speaker trong file identity. Ý phải trọn; xem Sapo và Complete thoughts trong editorial-method.md.>

## <first real section question>
```

The callout renders as the site’s left-accent quote (italic body, bold label), not as a heading and not as a separate framed box. Keep the bold label on the same line as the first sentence. Write the callout, sapo, body, captions, and alt text in the user-confirmed Voice card.

Follow the Sapo section and Complete thoughts in [references/editorial-method.md](references/editorial-method.md). Write the sapo in the user-confirmed Voice card, filled from the site identity file. Do the three jobs through the door named in the packet: hình dung, giá của sự nhầm, hợp đồng đi tiếp. Do not lock a 3-beat template (`tình huống → topic focus → Cùng mình tìm hiểu nhé`). Do not default to ẩn dụ; pick the door from the job of the piece. Do not restate **Trả lời nhanh**. Do not announce the audience or the skip (`Mình viết cho người không làm kỹ thuật`, `bạn không cần biết cấu hình`). If a beat is hypothetical, label it (`ví dụ` / `minh họa`) and put a visualize sentence before the scene. Do not fail a sapo for missing `khi mình` when the scene is complete. Use 2 or 3 paragraphs; each may be 2–4 sentences. Prefer spoken Vietnamese and specific detail. Humor is welcome when it makes the distinction stick; do not force a joke. Do not invent an employer, boss, or office for the author unless the identity file records that job. Do not invent `Sếp hỏi giữa buổi họp`, `bên kỹ thuật`, or `công ty mình`. If the sapo uses a specialist term the intended reader may not know, gloss it there. Do not require the specialist term if plain language already settles the topic. Do not require `Bạn đang thắc mắc…` or `Bài này nói về…, tập trung vào…`. Do not preview H2s with `Phần dưới sẽ…` or `rồi lần lượt`. Close in the identity speaker’s voice and move the reader into the piece. `Cùng mình tìm hiểu nhé` is one close, not a required last line. `Trong bài viết này, mình sẽ…` is a pass when it continues the chosen door. If a paragraph already has `Bài này`, do not open the next sentence with `Bài viết dưới đây`.

Do not greet, paste a profile intro, dump the outline as “trong bài này bạn sẽ”, or invent client-volume claims. A brand invite (`Cùng [brand]…`) is valid only when the identity file records that brand as the speaker; on a personal blog whose writer is `mình`, brand CTA in sapo is a fail. Trust italic under sapo is optional: if the brief says no first-hand, do not add a public-docs disclaimer by default. The article representative image (`ảnh đại diện`) sits after the sapo and before the first H2. That first image, if present, is an article overview of the information the piece covers. Do not add a second image in that slot. Do not add a fourth sapo paragraph. Evidence, definitions, and IBM-style citations belong in the first H2, not in the sapo.

It is not a heading: do not write `## Trả lời nhanh`, `## Tóm tắt`, `## Câu trả lời ngắn`, `## TL;DR`, or any other H2/H3 for the lead. A heading would enter the table of contents; the callout must not. The first H2 is the first real section question. Do not invent a second visual component for this lead. Do not repeat the same text later as a second callout.

When an H2 has H3 children, put one short bridge paragraph (2–3 sentences) immediately under the H2, then the first H3:

```md
## Các nhóm công cụ theo việc cần làm

Thị trường có nhiều tool, nhưng chúng không thay thế nhau. Chọn theo việc bạn đang đo, đang sửa, hay đang xuất bản; ba H3 dưới đây tách đúng ba việc đó.

![Hai việc khác nhau: trả lời một tin nhắn, so với làm một chuỗi bước.](/images/blog/example/overview.webp)

### Google Analytics
```

The bridge orients the group: what the H3s cover, how they differ, or which criterion to read them by. It must not jump H2 → H3 with only an image, list, or heading. It must not answer the first H3 in full, preview with “trong mục này bạn sẽ”, close with a sapo-style invitation, or reuse the sapo invitation (`Cùng mình tìm hiểu nhé` or `Cùng [brand]…`). A brand invite belongs in sapo only when identity records that brand as the speaker; never reuse it as an H2→H3 close. After the representative image in the sapo slot, further explainers may follow this bridge before the first H3, or follow an H3’s opening answer paragraph, especially when the passage is hard to understand. If the H2 has no H3, skip this bridge, open the section with a direct answer, and place an explainer after that opening paragraph when the minimum density or a hard passage needs it.

Instruct the draft model to follow the joints map from the outline packet. Join H2s as next questions, not as a glossary dump. After each H2 answers, the next H2 is what the reader would ask next. One consequence sentence is enough to make the joint; do not lock a stem. Finish the thought in that section at the confirmed audience’s depth before moving on: do not leave a one-line H3 that names a step and stops. Do not insert a vendor or Wikipedia H2 that could swap order with its neighbors, and do not invent a new H2 sequence. Under each H2 that has H3s, write the planned 2–3 sentence bridge that names the grouping criterion, then the H3s as parts of that group.

Instruct the draft model to make the **last H2** close the funnel job: TOFU what to take away, MOFU which criterion, BOFU what to decide. The heading is not locked to `Kết luận`; live patterns include `Kết luận: …`, `Việc nên làm tiếp theo`, and `Quyết định thế nào`. Do not bury the next action inside a prior H2 such as “Khi nào chưa cần…”. If leftover genuine questions remain on a “là gì” / terminology / TOFU explainer, add `## Câu hỏi thường gặp` with H3 questions and an H2-to-H3 bridge **before** the close. Do not repeat **Trả lời nhanh**. Do not add FAQ schema.

Instruct the draft model to treat English specialist terms as a terminology decision, not a translation default. Use only the terminology map in this packet, looked up from `data/editorial-terminology.json`. Do not invent a fourth translation for a mapped term. For unmatched terms, follow the bucket rules in `references/vietnamese-terminology.md`. On first mention of an abbreviation, expand the English meaning once in parentheses (`SaaS (Software as a Service)`), then use only the short form. Do not wrap terms in ngoặc kép, do not repeat a gloss, do not mix forms, and do not translate product names, code, or UI strings.

Instruct the draft model to punctuate for Vietnamese, not English-blog rhythm. Forbid the em dash (`—`) in original Vietnamese title, description, headings, body, captions, and alt text. Do not use a single dash as a dramatic pause, fake colon, or comma substitute. Prefer a new sentence, dấu phẩy, dấu hai chấm, dấu chấm phẩy, or dấu ngoặc đơn. Keep dấu gạch ngang (`–`) only for linked names, number/time ranges, or a rare enclosed aside with spaces on both sides. Keep dấu gạch nối (`-`) unspaced in loanword transcription, compact dates, and Markdown list markers. If a dash feels necessary, rewrite the sentence rather than swapping glyph. Do not stack a pause mark with a conjunction: no `, thì`, no `, và`, no `. Và` (same after `?` or `!`). Pick the mark or the word, not both. Write `Khi X thì Y` and `A, B và C`; do not start a sentence with `Và`.

Instruct the draft model to use dấu ngoặc kép only as a pair, for verbatim speech or sourced wording (usually after dấu hai chấm), a work title, or a rare distanced term. Do not quote product names, keywords, first-use specialist terms, or ordinary analysis. Define those in prose, a parenthetical gloss, one italic mention, or backticks for identifiers. Keep one quote style per article. Nested quotes use dấu nháy đơn inside ngoặc kép.

Instruct the draft model to write unordered lists as Markdown `- ` plus one space, never `–`, `—`, `*`, `+`, or `•`. Capitalize the first letter of every item: `- Xin chào` is correct, `- xin chào` is not. Keep items in one list parallel: either fragments with no end-mark, or complete sentences that end with dấu chấm. Do not mix those types, and do not use the administrative `;` / `.` list pattern. A bold label in a list takes dấu hai chấm, not an em dash. Number steps with `1. ` only when order matters.

Instruct the draft model to use dấu chấm phẩy between parallel independent clauses or complex items that already contain commas, with no capital after `;` unless the next word is a proper name. Use dấu hỏi only on genuine questions. Keep dấu cảm rare; no hype `!` in title, meta, or body. Use dấu lửng as exactly three dots for unfinished enumeration or omitted quoted matter, not as a trailing-off pause. Do not stack `??`, `!!`, `?!`, or `......`.

Instruct the draft model to use dấu gạch chéo `/` for short alternatives (`nam/nữ`), combination (`cha/mẹ`, `và/hoặc`), compact dates (`25/12/2026`), fractions (`3/4`), joined verse lines with a space on both sides, and technical paths or set initialisms such as `CI/CD`. Do not space `/` in ordinary prose (`SEO / GEO`), and do not stack a long topic path. Never paste `•` as a list marker or inline separator.

Require the draft model to link claims close to their evidence, paraphrase sources, respect copyright, and distinguish sourced facts from analysis. Do not pad word count. The last H2 must close the funnel job; do not add a generic restatement of the article or a brand CTA.

Require the draft model to follow the E-E-A-T evidence map, represent the site author’s role and experience exactly as recorded in the current site’s identity file, expose meaningful limitations or uncertainty, and optimize for reader usefulness rather than signals that merely imitate authority.

When AEO applies, require a direct qualified answer near the start of each owning section without turning the draft into disconnected snippet bait. When GEO applies, require consistent entities, important information in text, precise claim-sized passages, and authoritative sources beside consequential claims. Never add FAQ, schema, citations, quotations, statistics, or repetitive entities solely to manipulate answer or generative engines.

### 5. Add links deliberately

Inventory the current non-draft blog posts, pillar pages, and durable site pages before inserting internal links. Validate every route in the live repository. Follow the Topic cluster section in [references/editorial-method.md](references/editorial-method.md).

- Add contextual internal links only where they advance the reader’s next question.
- Prefer specific, natural anchors; avoid repeated exact-match anchors.
- Do not link to draft, fixture, deleted, redirected, or nonexistent pages.
- Link externally to primary sources, official documentation, original research, or clearly authoritative references.
- Do not add a competitor link merely because it ranked. Link it only when it is the proper source for a claim.
- Reopen time-sensitive sources immediately before final review.

A new article in a topic cluster must link **out** to related live posts **and** edit those older live posts to link **back** in a contextual sentence. Outbound-only inventory leaves the new page as an inbound orphan. Put sibling edits in the same article PR when those files are live and otherwise untouched; if a sibling is in an open rewrite, record the owed reverse link.

There is no mandatory link count. Report when the site lacks a genuinely relevant internal destination rather than forcing one. Do not force a reverse link from an unrelated live post.

### 6. Create editorial images

As soon as the draft is saved, **call `blog-visuals` now**. Read `blog-visuals/SKILL.md` and follow that skill in this same writing run. Do not start prompts, layout choice, image generation, or Markdown placement before that call. Do not defer the call to a later message, a different agent, or the audit. Draft-only requests stop before this step; every other complete writing run takes it.

Invoke `blog-visuals` exactly once with the article, initial `VisualBrief` objects, the user-confirmed audience and Voice card, evidence map, and repository design contract. Pass the body word count and the **minimum** image count (one per 500–600 chữ, plus extras for hard passages). Let that skill confirm the representative sapo image, further H2/H3 explainers, whether each visual is needed, the hand-drawn `styleVariant`, and the accurate route before style or prompt work. That skill lists the three catalog variants, analyzes this article, recommends one id, and stops for yes / đổi before generating. If a look is already named or attached, it still lists the three and confirms the lock. The first image is the article representative after the sapo, readable for that confirmed audience: a non-technical overview is a simple map of ideas, not an architecture dump. Explainer images must use one sketchnote variant and a layout matched to the information type; titles and page structure may vary. Do not ask that skill for paper-cut, clay, liquid glass, isometric diorama, or cinematic families when the job is to explain terms.

Accept only a completed `VisualAssetManifest` whose assets have passed its deterministic validator. A required visual with missing evidence remains a truthful `blocked` decision and stops preview readiness; never relabel it `no-visual` to pass. Integrate accepted assets and placements into the article; set `ogImage` only for an asset marked homepage/social suitable. Preserve the site fallback otherwise. That skill must also put each accepted production image into the user-facing chat for the site owner to review (visible image, not a path list) before audit. Do not continue as if visuals were reviewed when only filenames or a PR were reported.

Do not bypass the visual skill by sending every brief directly to image generation. Opus 5 is mandatory for the final prompt of an AI raster route. Deterministic SVG/HTML/diagram, verified chart, and verified screenshot routes bypass that prompt pass **only** when the job is exact selectable topology, a table, or owned evidence — never as a fake `explainer-sketchnote`. If Opus 5 is unavailable, block every explainer/imagegen visual (`status: blocked`); do not ship a hand-authored SVG of boxes and labels. Never substitute fabricated evidence or decorative quota filler.

### 7. Audit and prepare the preview

Return control to the primary agent after the draft model finishes the draft **and after step 6 has called `blog-visuals`**. Do not jump from the saved draft to audit. The primary agent must perform the final audit independently and must not delegate it back to the draft model or treat the draft’s citations as proof by themselves.

Invoke the installed `blog-audit` skill as the publication quality gate. Give it the raw candidate, brief, user-confirmed audience, user-confirmed Voice card, user-confirmed funnel stage, research packet, source map, completed private `VisualAssetManifest` and assets when visuals exist, and prior/live version when revising an existing article. Do not prime it with the PR's claimed improvements or prior pass result. Keep `draft: true` until the audit returns `PASS`; apply `REVISE` findings and rerun the affected writing or visual layers, and stop on `BLOCK` until the blocking evidence is resolved.

Audit content correctness before editorial or SEO polish:

- Inventory every material factual claim, number, date, quote, attribution, product capability, version-sensitive statement, recommendation premise, and causal claim.
- Reopen the cited source and confirm it supports the exact wording, scope, subject, conditions, and timeframe used in the article. Prefer primary or authoritative evidence; a relevant-looking URL is not sufficient.
- Compare the draft with the original research notes and claim-to-source mapping. Detect contradictions, overgeneralization, missing qualifiers, obsolete information, mistranslation, invented examples, and facts introduced by the draft model that were absent from the research packet.
- Recalculate arithmetic, percentages, units, and comparisons. For technical instructions, commands, configuration, or code, verify against current official documentation and run a safe focused check when practical.
- Distinguish verified fact from analysis, opinion, estimate, and recommendation. Rewrite or label each category clearly so inference is not presented as sourced fact.
- Correct claims when authoritative evidence supports a precise correction. Remove or qualify unsupported claims. Preserve or add the project-contract missing-evidence marker when validity depends on the author’s first-hand evidence.

Record a compact audit ledger with the claim or section, source, status (`verified`, `corrected`, `removed`, or `needs human evidence`), and action taken. Keep `draft: true` while any material claim remains unresolved.

After correctness passes, confirm the draft satisfies search intent and the approved outline. Check title/meta length, heading hierarchy, slug, frontmatter, Vietnamese clarity, Vietnamese punctuation (no em-dash voice; dashes, ngoặc kép, and gạch đầu dòng used only for licensed jobs; no stacked `, thì`, `, và`, or `. Và`), Vietnamese/English terminology against `node scripts/terminology.mjs check <article>` (one working term per concept; first-use gloss only when the lexicon says so; no false-friend translations), link destinations including reverse cluster links on related live posts, last-H2 close (FAQ is not last), FAQ on a “là gì” explainer when leftover questions remain, H2 joints against the outline map (and H2→H3 grouping criteria), visual purpose and accessibility, dates, and accidental competitor imitation.

Confirm the AEO/GEO applicability decisions still fit the finished article. Audit the applicable actions from `references/answer-generative-discovery.md`, crawler and preview controls, structured-data fidelity, and measurement plan. Do not fail a useful page merely because an engine did not select it, and do not claim compliance with a universal AEO/GEO standard.

Audit E-E-A-T with evidence rather than assigning a numeric score:

- **Experience:** confirm every first-hand statement is attributable to real material from the site author and that no generated anecdote, test, screenshot, outcome, or implied product use remains.
- **Expertise:** confirm the reasoning is technically correct, sufficiently deep for the audience, current, scoped, and explicit about important limitations or alternatives.
- **Authoritativeness:** confirm byline and author/About links use real repository data, citations are appropriate to the topic, and neither the article nor metadata overstates credentials, recognition, or consensus.
- **Trustworthiness:** confirm each material claim is verifiable, sources are visible and accurately represented, dates and disclosures are clear, advice cannot reasonably mislead the reader, and higher-risk or YMYL claims receive stronger authoritative support. Trust overrides the other dimensions.
- **Who, How, Why:** confirm readers can understand who is responsible, how evidence or experience was obtained when material, and that the article’s primary purpose is to help the intended audience rather than manipulate rankings.

Do not force all four dimensions equally when the topic does not require them. Keep `draft: true` for any material Trust failure, fabricated or unverifiable experience, misleading authorship, missing high-risk qualification, or unresolved YMYL claim.

Change `draft` to `false` only when the article is a publication candidate. Run the narrow content checks, then the repository’s current type, test, build, and relevant browser checks. Inspect the rendered article on desktop and mobile, including light/dark themes, the Trả lời nhanh blockquote as the first body element, table of contents, images, OG output, and broken links.

Create a focused `post/<slug>` branch and Draft PR when GitHub access is available. The PR body must contain:

- keyword, intent, user-confirmed audience, Voice card, funnel stage (TOFU/MOFU/BOFU), draft model, and differentiator;
- concise research summary and source list;
- content-correctness audit summary and every unresolved claim;
- E-E-A-T evidence summary, including Who/How/Why and any unresolved Trust or YMYL issue;
- AEO/GEO applicability, actions taken, crawler/preview-control findings, and measurement limits;
- factual or first-hand items needing human attention;
- internal/external link summary, including reverse links added to related live posts or an explicit owed-link note;
- image provenance and alt text;
- commands run and results;
- preview URL or an explicit statement that no remote preview exists;
- production URL expected after merge.

Do not claim that Cloudflare created a preview unless a live check succeeds. If the repository lacks a PR-preview workflow, provide verified local preview evidence or ask for explicit authorization before creating any temporary remote deployment.

### 8. Request human approval

Stop before merge. Give the site owner named in the project contract the Draft PR/preview and a short checklist covering facts, user-confirmed audience, Voice card, funnel stage, search intent, links, visuals, and title/meta. Request an explicit approve/revise decision.

Apply requested revisions, rerun affected checks, and return the updated preview. Approval does not authorize the agent to merge: ask that human to merge the PR.

### 9. Verify publication

After the user confirms the merge, monitor the repository’s production workflow. Verify the final URL returns successfully and check canonical URL, title, description, indexability, article schema, image loading, sitemap/RSS inclusion, internal links, and the latest deployment/smoke result.

Report one of: `LIVE AND VERIFIED`, `MERGED, DEPLOYMENT PENDING`, or `BLOCKED`, with evidence. Never hide a CI, deployment, DNS, indexing, or route failure. Search-engine indexing is asynchronous; do not promise a ranking or indexing time.

## Output checkpoints

Keep each handoff compact:

1. **Identity, then audience, voice, and funnel:** load the site identity file; stop and ask for any missing fields. Propose audience from that file (or from the article if `defaultAudience` is missing), propose the Voice card, propose TOFU/MOFU/BOFU from content; on a terminology-heavy article also propose one running example; always ask whether to add real first-hand experience and, if yes, for usable detail; always propose a draft model and stop for the choice; stop until the user confirms or edits those items. Skip the example question on an ordinary easy SEO or marketing piece.
2. **Research:** user-confirmed audience, Voice card, and funnel stage, intent synthesis, 10-page matrix, SERP-vs-audience conflict if any, content gap.
3. **Outline:** user-confirmed audience, Voice card, funnel stage, running-example decision when it applied, first-hand decision (`no` or `yes` with supplied detail), draft model, proposed metadata, hierarchy, joints map (each later H2 as previous answer → next question; grouping criterion for each H2 that has H3s), last-H2 close, FAQ if needed, evidence, outbound and reverse-cluster links, image brief and a style handoff (three variants, analysis, one recommendation) when visuals apply. Do not send a heading list without that map.
4. **Visuals:** as soon as the draft is saved, read and follow `blog-visuals` immediately. List the three hand-drawn variants, analyze this article, recommend one, and confirm before generating. Do not generate or place images before that call. Show production images in chat, or an explicit `no-visual` / `blocked` statement.
5. **Review candidate:** changed files, validation results, production images already shown in chat when visuals exist, preview, approval checklist. Do not open this checkpoint until step 6 has called `blog-visuals`.
6. **Publication:** merge/deployment/live verification status.

Honor a narrower user request such as research-only, outline-only, or draft-only and stop at that checkpoint. Identity, then audience, voice, and funnel confirmation still comes first: do not skip checkpoint 1 to start SERP or an outline. A running-example ask, when the article is terminology-heavy, belongs in that same stop or at outline before the packet. The first-hand ask belongs in that same stop; do not draft lived scenes without usable author detail. The draft-model ask belongs in that same stop; Cursor uses the chosen model in Cursor, Codex uses Claude CLI only when they chose Opus or Sonnet. A complete writing run does not skip the visuals call: when image work starts, call `blog-visuals` immediately.
