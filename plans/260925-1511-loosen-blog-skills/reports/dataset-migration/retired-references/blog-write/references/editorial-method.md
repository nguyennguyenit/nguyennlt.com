# Editorial method

Read [answer-generative-discovery.md](answer-generative-discovery.md) when the article may serve answer surfaces or generative search. AEO and GEO are applicability decisions, never a recipe; the human success condition outranks an extraction-friendly format.

## Site identity

Author biography, recorded roles, product relationships, manner, xưng hô, default audience, and voice constraints are **site identity**, not skill content. The identity file is named in [project-contract.md](project-contract.md). Load it before the brief, research, outline, draft, or audit.

- File missing, or a required field missing: **stop**, ask in Vietnamese only for what is missing, then record the answers in that site's identity file. Never reuse another site's identity and never draft from this skill's memory.
- Never assume `mình`–`bạn`; ask for xưng hô. Propose giọng and `defaultAudience`, then ask.

Fields to have recorded (ask only for gaps): author name/byline, current role, bio allowed on the site versus copy that must not appear in a lede, recorded product or org relationships (exact wording, when to disclose, forbidden upgrades — `none` is valid), related products that must not be conflated with canonical URLs, manner/giọng điệu, xưng hô (writer and reader pronoun), default audience seed (who, level), humor, opening CTA, and the path to save the file.

## Brief card

ONE Vietnamese handoff, pre-filled from the identity file and shown before research. The user replies `ok` or edits lines; skipping accepts the defaults, except a `YMYL` risk line, which needs an explicit reply. Ask about a line only when the answer materially changes the article.

```text
Độc giả: [defaultAudience] / [lệch default: …] — lý do: […]
Giọng + xưng hô: [manner] / [writer–reader]
Tầng phễu: TOFU — mới biết / MOFU — đang cân nhắc / BOFU — sắp quyết định — lý do: […]
Rủi ro chủ đề: thường / YMYL (tiền, sức khỏe, an toàn, pháp lý) — lý do: […]
Vì sao bài này: [độc giả nào cần, góc riêng site mang được] — lý do: […]
Ví dụ xuyên suốt: […] / không cần — chỉ khi bài nhiều thuật ngữ
Trải nghiệm thật: không / có — [đã làm gì, ở đâu, giới hạn tới đâu]
Model viết bài: [model đang chạy] / model khác bạn chọn
Bạn chốt giúp: ok, hoặc sửa từng dòng.
```

Hard stops remain only: missing identity file or required field, a SERP audience that conflicts with the confirmed audience, first-hand `có` without usable detail, and YMYL in either form below. A weak `Vì sao bài này` line is a flag for the owner, not a stop.

### Topic risk

Mark the topic `YMYL` when a wrong answer could materially affect the reader's money, health, safety, or legal position. A `YMYL` line is never accepted by skip: wait for the owner's explicit reply.

- **Qualifiable YMYL** (for example the cost of running an AI agent, or security practices for agents): continue once confirmed, with primary or authoritative sources beside every consequential claim, visible conditions and limits, quieter humor, and no promise of outcomes.
- **Unqualifiable YMYL** — the article's value depends on advice the site has no source or credential to back, such as medication dosing, legal or tax advice for the reader's own case, or a specific investment pick: **stop** and propose a safer angle (explain the concept, point to the qualified professional or official source) or drop the topic.

### Why this article

Google's people-first test asks why the page exists. Fill `Vì sao bài này` with the reader who would want it even arriving directly, and the angle this site can add. Flag it on the Brief card, and let the owner decide, when the honest answer is only search volume, a trend, a topic outside the site's focus with no real expertise to bring, or one more page for a query variation an existing article already serves. Google treats pages made mainly for search traffic, including a page per query or fan-out variant, as search-engine-first and, at scale, as scaled content abuse, however they were produced.

### Funnel

| Stage | Meaning | Typical article |
|---|---|---|
| **TOFU** | Đầu phễu: mới biết vấn đề | “Là gì”, giải thích, nhận diện |
| **MOFU** | Giữa phễu: đang cân nhắc | So sánh, khác nhau chỗ nào, checklist |
| **BOFU** | Đáy phễu: sắp quyết định | Nên chọn gì, có dùng không, bước tiếp |

Infer the stage from the content: definition or explainer → TOFU; comparison or trade-off → MOFU; pick, buy, or “nên dùng” → BOFU. On this personal blog BOFU still means helping the reader decide, not a lead-gen CTA, unless the user confirms a commercial goal.

### Voice card

Values come from the identity file; the user may change any field.

- **Stance:** working identity and writer pronoun.
- **Address:** reader pronoun. Either pronoun missing: ask.
- **Register:** the recorded manner, spoken Vietnamese, explain like a friend. Humor is welcome when it makes the point stick; no slogans, no hype. The invitation speaker is whoever `voice.writer` records.
- **Depth:** the confirmed audience. Beginner: gloss specialist terms on first use, prefer a concrete situation. Practitioner: keep working terms, gloss only the unfamiliar. Decision-maker: criteria and trade-offs before mechanism. Finish the thought at that depth in their register.
- **Situation world:** examples live in the reader's everyday work. Never invent an employer, boss, or company for the author unless the identity file records that employment.
- **Forbidden:** invented experience, jargon-only passages, cold corporate register, client-volume claims, inspirational filler, a second persona, an upgraded role, an omitted disclosure.

YMYL or high-impact topics keep the recorded manner, quiet the humor, and add qualification; do not switch to a corporate voice.

## Clarity tests

Four tests for the finished article. A failure on the main thread is an audit finding; test 1 is written down.

### Retell

The reader can retell the main causal chain in 3–5 steps. The audit writes those steps; when they cannot be written, the article drifts.

### Picture

Every hard concept gets one concrete scene or comparison. Literal meaning comes before any analogy, and an analogy never replaces the truth. Write for adult dignity: no childish voice, no baby-talk metaphor, no cartoon substitute for the mechanism.

### No drift

Each later H2 answers the question the previous answer raised. Two H2s that could swap order without changing the argument fail.

### No dangling thought

Every passage makes clear what, how, and why it matters, at the confirmed audience depth. An ambiguous `nó`, a cut cause (`chưa đủ` without saying enough at what), or an invitation with no object fails. Applies to the callout, sapo, H2/H3 prose, bridges, tables, lists, FAQ, close, captions, and alt text.

## Opening

After frontmatter the body opens with exactly two things: the callout, then the sapo. Nothing else.

### Trả lời nhanh

`> **Trả lời nhanh:**` is the first body element: 2–4 sentences, a straight answer to the primary intent, no humor, no greeting, never an H1/H2/H3 (a heading would enter the table of contents), and never repeated later as a second callout.

### Sapo

Orientation, not a table of contents and not a second summary of the callout. Default 2–3 paragraphs doing three jobs:

1. **Hình dung** — one picture the reader can hold: a contrast, a concrete scene, a visible failure, or a question you actually asked while reading the docs. Not necessarily a metaphor.
2. **Giá của sự nhầm** — what breaks if the reader keeps the wrong picture. A hypothetical beat is labeled (`ví dụ`, `minh họa`) with a visualize sentence before the scene.
3. **Hợp đồng đi tiếp** — what the piece will settle, in the same voice as the picture.

Doors, chosen from the job of the piece: contrast or analogy when two things share a name; a concrete scene then the term when the reader has never pictured it; a belief flip when correcting a wrong cause; the writer's own question when that stance fits; a visible failure when the break must show first. Do not default to ẩn dụ, and do not force one that adds nothing beyond the callout.

Write the sapo in the confirmed Voice card, spoken Vietnamese, by default 2–3 paragraphs. It stays a picture, its stakes, and the contract to continue: an answer restated from the callout, an announcement of the audience or the skip, or a preview of the heading list belongs in neither the sapo nor the article. Label a hypothetical `minh họa` so it reads as illustration, not as lived experience. A brand invite is valid only when the identity file records that brand as the speaker. Trust italic under the sapo is optional; with no first-hand material, do not add a public-docs disclaimer. Gloss a specialist term the intended reader may not know right there. The representative image follows the sapo (see [Images](#images)). Marks are lint, not taste: [vietnamese-punctuation.md](vietnamese-punctuation.md).

## Structure

One H1. The first H2 is the first real section question. Sections exist only to help the reader finish the job. Title and meta description name the topic plainly in Vietnamese; humor is allowed only if a scanning reader still knows the promise. The title is descriptive, specific to this page, and neither exaggerated nor shocking; no boilerplate, no keyword repetition, no promise the body does not keep. The `<title>`, visible H1, and `og:title` state the same promise. The description is a unique, factual summary of this article, not a keyword list. Google writes its own title link and query-dependent snippet from several page sources, mostly body text, so the article text itself must carry an accurate summary; never promise the supplied title or description will show. Title at most 120 characters and description at most 160 are project caps, not Google limits: treat 120 as a ceiling, prefer a shorter title that still reads when truncated.

### Originality

Lead with the answer or the practical payoff, prefer specific examples and decision criteria over generic motivation, and do not mimic a competitor's sequence because it ranks. Remove AI clichés, repetitive summaries, inflated adjectives, fake certainty, and keyword stuffing. Make limitations and uncertainty visible where they affect a decision, and never manufacture the author's opinions or lived experience.

Aim for non-commodity content: analysis, criteria, examples, or experience that go beyond what any summary of the top results or a generic model answer would say. A page that only rewrites other sources fails even when every claim is sourced. Finish the job so the reader does not need to search again for the core answer. Never promise an answer that does not exist yet (an unconfirmed release date, price, feature, or policy): say it is unconfirmed and what is known. Do not pad to a word count or chop the article into small chunks for AI systems; Google names neither as a requirement.

### H2 joints

Each later H2 is the next question the previous answer raises. Record it as one line: previous answer → this question. One consequence sentence is enough; no locked stem (`Vì vậy`, `Từ đó`). Two adjacent H2s that could swap order fail. Do not append a vendor page, a Wikipedia definition, or a second glossary after a working definition already exists.

### H2 to H3 bridge

By default, an H2 with H3s opens with a 2–3 sentence bridge naming the grouping criterion, then the first H3; each H3 is part of that group, not a restatement of the parent. The bridge orients the group and does not answer the first H3, preview with `trong mục này bạn sẽ`, or reuse the sapo invitation. Skip it with a stated reason when the heading already makes the grouping obvious. An H2 without H3s opens with a direct answer.

### Outline check

Accept an outline when: the first body element is the callout with no heading before or after it; each H2 answers a distinct reader question and each later one is the next question the previous answer raises; every H2 with H3s has its grouping sentence or a stated reason to skip it; prerequisites precede advanced steps; comparisons use explicit criteria; evidence is mapped to claims; the differentiator is visible in the structure; no section exists only to repeat the keyword; the last H2 closes the funnel job with a FAQ, if any, before it; and the title and meta description state the promise plainly. Show the joints map with the outline.

### Close and FAQ

The **last H2** closes the funnel job: TOFU what to take away, MOFU which criterion, BOFU what to decide. The heading is free (`Kết luận: …`, `Việc nên làm tiếp theo`, `Quyết định thế nào`). Do not bury the next action inside an earlier section, do not restate the callout, and do not end on a brand CTA without a confirmed commercial goal.

`## Câu hỏi thường gặp` is the default on a “là gì” / terminology / TOFU explainer when leftover genuine questions remain. H3s are the questions, the H2 still needs its bridge, and the section sits **before** the close. No FAQ quota, no FAQ schema, and no FAQ on a narrative, announcement, or already-answered piece.

When AEO is applicable, map each material question to one owning section and put a direct qualified answer near its start. When GEO is applicable, keep entities consistent, important information in text, and precise claim-sized passages with authoritative sources beside consequential claims. Never add FAQ, schema, citations, statistics, or repeated entities only to imitate an engine.

## Running example

On an article that explains a system, mechanism, architecture, or terms the confirmed audience may not live with yet, the Brief card proposes one concrete scene that can travel through the callout, body, captions, and visuals. Use the Brief card's answer (accepted, changed, or declined) without asking again. Do not propose one on an ordinary how-to, a short definition the reader meets daily, news, or a list whose items share no scene.

Once confirmed, keep that one scene and label a hypothetical `minh họa`; never present it as the author's first-hand case. If declined, write without a through-line. Do not swap stories between H2s.

## First-hand experience

Default is `không`: write from sources and analysis, and keep the project-contract missing-evidence marker wherever a claim would need first-hand material.

If `có`, stop until the author states what they did, saw, or measured, in what situation, and with what limits. Weave only that material, at the point where it earns the claim, in the confirmed Voice card. Never draft it from the public bio or another article, never paste a profile block, never upgrade a recorded role, and never treat a confirmed running example as lived experience.

## Research and evidence

### Intent model

Name one primary intent and only the secondary intents that matter: goal (learn, compare, choose, execute, troubleshoot, navigate, transact), expected content (guide, definition, list, comparison, tool, template, case study, news, product page), audience state, freshness, and the success condition — what the reader should know, decide, or complete afterward. Record AEO and GEO applicability (`HIGH`, `MEDIUM`, `LOW`, `NOT_APPLICABLE`) with a reason; neither is a score or a mandatory format.

### SERP sample

Up to 10 distinct, relevant organic pages for the target intent, with the query and access date. Exclude ads and obvious duplicates; if personalization, localization, paywalls, or blocked pages affect the sample, say so and note any substitution with the next relevant page. Snippets are weak evidence: inspect each page enough to fill the matrix.

| # | Page | Intent/format | Coverage and evidence | Useful strength | Gap/opportunity |
|---|------|---------------|-----------------------|-----------------|-----------------|

After the matrix, compare the pages' likely audience with the confirmed audience. A SERP of specialist posts is not permission to write above a confirmed non-technical reader: stop and show the conflict.

When a result is shown as a featured snippet, Google does not repeat that URL in the organic list on the same page: record it once. For seasonal or fast-moving topics, Google Trends (with the target locale and date range) shows relative, sampled interest and related or rising queries; it is not search volume and never a reason on its own to write the topic.

### Evidence hierarchy

1. Official documentation, standards, laws, specifications, first-party announcements.
2. Original research, datasets, peer-reviewed papers.
3. Reputable expert analysis with disclosed methods.
4. High-quality secondary explanations.
5. Competitor pages, for intent and structure only.

Use current sources for volatile topics, cross-check consequential claims, and avoid statistics whose original methodology cannot be found. Distinguish sourced fact from analysis, opinion, and estimate, and preserve subject, scope, conditions, date, and version when a claim is quoted out of context.

### E-E-A-T as evidence

Map Experience (only genuine material the author supplied; mark the gap otherwise), Expertise (concepts, methods, caveats, and current sources needed at the promised depth), Authoritativeness (accurate byline, primary citations, no unsupported authority claims), and Trust (sourcing, dates, limitations, uncertainty, conflicts, disclosures) — Trust controls. Define Who/How/Why: who is responsible, how the evidence or experience was produced when it matters, and why the page exists for the reader.

- **Who:** the byline is the responsible human from the identity file. Never list an AI model as author.
- **How (AI):** this pipeline drafts with a model. The site explains that process once on the AI-process page named in the project contract. Link that page from the article when a reader would reasonably ask how the piece was made, for example when the article discusses AI-assisted writing or reviews the tools that draft it. Do not add a boilerplate AI label to every post, and never imply the model supplied first-hand experience.
- **Reviews:** an article that recommends or ranks products, tools, or services states the decision criteria, trade-offs, and how the evidence was gathered. A "best" or tested claim needs the author's genuine first-hand evidence (measurements, comparisons, what changed between versions); a desk-researched comparison says so and never implies testing.

## Linking

For each link: does it substantiate a claim or continue the reader's next question, is it the most authoritative practical source, does the anchor describe the destination, and is it live and canonical at final review?

Internal links come from a live inventory; never link to a draft, fixture, deleted, redirected, or nonexistent page, and avoid repeated exact-match anchors. External links go to primary sources, official documentation, or original research — never to a competitor merely because it ranked. Reopen time-sensitive sources immediately before final review.

Ordinary editorial links carry no `rel` qualifier; do not blanket-add `nofollow`. A paid, sponsored, or affiliate link gets `rel="sponsored"` (`nofollow` is acceptable), a user-generated link gets `rel="ugc"`, and the reader-facing disclosure sits near the top of the article, per the site's disclosure page. Never trade links, goods, or services for a followed link.

### Topic cluster

A new article in a cluster links **out** to related live posts and edits those older live posts to link **back** in a contextual sentence; outbound-only inventory leaves the new page an inbound orphan. Put sibling edits in the same PR when those files are live and otherwise untouched, and record an owed reverse link when a sibling is in an open rewrite. Never force a reverse link from an unrelated post. There is no mandatory link count; report when the site has no genuinely relevant internal destination rather than forcing one.

## Images

Every image has a job: orient, explain, compare, demonstrate, or summarize. Accepted production images are shown to the owner in chat as images before audit; a path list is not a review.

- Default: about one image per ~600 words, plus one for each hard concept, mechanism, or comparison.
- The representative image sits after the sapo and before the first H2 and maps the article's main information; no second image in that slot and no image inside the callout.
- Captions and alt text follow the Voice card and pass [No dangling thought](#no-dangling-thought).

Necessity, route, style, `styleVariant`, production, inspection, provenance, the `VisualAssetManifest`, and its deterministic validator all live in the installed `blog-visuals` skill; `blog-write` links to it and does not restate it. A required visual without evidence stays `blocked`; never relabel it to pass. Claude Opus writes the final AI-raster prompt, and that rule lives only in `blog-visuals`.

## Draft model

The draft model is user-owned and asked for in the [Brief card](#brief-card). Default: the model already running. The user may name any model. If the named model is unavailable on this host, **stop**, say what the host can run, and ask; never silently swap.

Host routing:

- **Cursor:** draft with the chosen model inside Cursor; never call Claude CLI from Cursor for the article draft.
- **Codex + a Claude model:** `claude -p --model <alias> --tools "" --no-session-persistence` with the writing packet on stdin.
- **Codex + a model it can run natively:** use that model in Codex.

The draft model writes from the packet only and does not browse for facts. Keep research, outline, and the final audit with the primary agent, and record the chosen model in the packet and the PR.
