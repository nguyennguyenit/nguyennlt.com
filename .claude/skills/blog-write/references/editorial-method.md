# Editorial and SERP method

Read [answer-generative-discovery.md](answer-generative-discovery.md) when the
article may serve answer surfaces or generative search. Apply its evidence
boundary and applicability decision before adding AEO or GEO actions.

## Search-intent model

Classify intent along several dimensions instead of choosing one label:

- **Goal:** learn, compare, choose, execute, troubleshoot, navigate, or transact.
- **Expected content:** guide, definition, list, comparison, tool, template, case study, news, or product page.
- **Audience state:** beginner, practitioner, decision-maker; awareness, consideration, or action.
  Map the site’s recorded `defaultAudience` unless the user confirmed a
  departure.
  Map funnel: TOFU ≈ awareness, MOFU ≈ consideration, BOFU ≈ action.
- **Freshness:** evergreen, periodically updated, or time-sensitive.
- **Success condition:** what the reader should know, decide, or complete after reading.

Name one primary intent and only the secondary intents that materially affect the article.

Also record AEO and GEO applicability with a reason. These are discovery
targets, not scores or mandatory formats. Protect the human success condition
when an extraction-oriented format would make the article worse.

## Ten-result matrix

Use a compact table with these columns:

| # | Page | Intent/format | Coverage and evidence | Useful strength | Gap/opportunity |
|---|------|---------------|-----------------------|-----------------|-----------------|

Add the query and access date above the table. If personalization, localization, blocked pages, paywalls, or result mixing affect the sample, say so. Do not call the sample an objective universal ranking.

Inspect each page sufficiently to support the entry. Search snippets alone are weak evidence. For inaccessible results, replace them with the next relevant organic page and note the replacement.

After the matrix, compare each page’s likely audience with the user-confirmed
audience. A SERP full of specialist engineering posts is not permission to
write a specialist article when the user confirmed a non-technical
audience. Flag that mismatch before the outline.

## Evidence hierarchy

Prefer sources in this order when appropriate:

1. official documentation, standards, laws, specifications, or first-party announcements;
2. original research, datasets, and peer-reviewed papers;
3. reputable expert analysis with disclosed methods;
4. high-quality secondary explanations;
5. competitor/editorial pages for intent and structure only.

Use current sources for volatile topics. Cross-check consequential claims. Avoid statistics whose original methodology cannot be found.

## Site identity source

Skills in this package are portable. Author biography, recorded roles,
product relationships, manner, xưng hô, default audience, and article-voice
constraints are **site identity**. They do not belong in the skill.

The project contract names this website’s identity file. Load that file
before the audience/voice/funnel handoff, research, outline, draft, or
audit.

- If the file exists, use the fields it has. Do not copy its facts into a
  skill file. Do not reuse another site’s identity.
- If the file is missing, **stop**. Ask the user in Vietnamese to declare
  identity, then write the answers into that site’s identity source.
- If the file exists but some fields below are missing, **stop** and ask
  only for the missing fields, then write them into the same file. Do not
  fill gaps from this skill or from another site.
- Do not proceed on skip, and do not draft until the required fields exist.

Ask for, then record, any item that is missing:

1. Author name / byline / handle
2. Current role
3. Bio that may appear on the site vs copy that must not be pasted into
   an article lede
4. Recorded product or org relationships: exact role wording, when to
   disclose, forbidden upgrades. Explicit “none” is allowed.
5. Related products that must not be conflated, with canonical URLs.
   Explicit “none” is allowed.
6. Manner / giọng điệu. **Propose** a Voice card from the recorded manner
   if present; if manner is missing, propose one from the article and the
   site, then ask. Do not reuse another site’s giọng.
7. Xưng hô: writer pronoun and reader pronoun. If missing, **ask**. Do not
   assume `mình`–`bạn`.
8. Default audience seed for this site (who, level). If missing, **propose**
   from the article content, then ask. Do not assume non-tech.
9. Humor, ending CTA, and the path to save the file on that site

This website’s path is in `project-contract.md`. Other sites must name
and create their own file.

## Audience, voice, and funnel

Audience, voice, and funnel stage are **user-owned**. The agent proposes; the
user decides. Do not lock any of them on skip, silence, or “proceed unless
they override.” Propose all three in **one** Vietnamese handoff, then stop.
Do not start this handoff until the site identity file exists and the
required fields above are recorded.

### Audience

**Propose** the default audience recorded in the site identity file
(`defaultAudience`). That seed is per site; do not assume non-tech.

Then check **the article’s own content** and say whether you are keeping
that site default or departing from it:

- existing draft or live article: who the prose currently teaches, the
  assumed level, and the situation world in the examples;
- new brief: seed topic, working title, category, outline, and the job the
  piece would help someone finish.

If the identity file has no `defaultAudience`, propose one from the
article content and ask. If the content clearly teaches a different person
than the recorded default, propose that as a **departure** and say why.
Do not silently swap audience because the keyword is technical. Give a
short reason (one or two sentences).

If the user already named the audience in the request, treat that as their
decision and do not re-ask. Otherwise include the audience line in the one
handoff below and **stop**.

Record only after they confirm or edit:

- **Who:** role and context (start from the site identity `defaultAudience`);
- **Level:** beginner, practitioner, or decision-maker;
- **Job-to-be-done:** what they should know, decide, or complete.

Do not proceed on skip. Do not interview them for a blank persona if a
proposal is ready.

### Funnel / article purpose

Propose one stage, with the Vietnamese meaning in the same line. Do not
ask the user to invent a funnel from scratch.

| Stage | Meaning | Typical article |
|---|---|---|
| **TOFU** | Đầu phễu: mới biết vấn đề | “Là gì”, giải thích, nhận diện |
| **MOFU** | Giữa phễu: đang cân nhắc | So sánh, khác nhau chỗ nào, checklist |
| **BOFU** | Đáy phễu: sắp quyết định | Nên chọn gì, có dùng không, bước tiếp |

Read the topic, title, and existing draft. Default from content:

- definition / explainer → **TOFU**;
- comparison / trade-off / “khác nhau” → **MOFU**;
- pick a tool, buy, sign up, or “nên dùng” → **BOFU**.

This is still a personal blog. Even BOFU means **help the reader decide**,
not a lead-gen CTA, unless the user confirms a commercial goal (campaign,
affiliate, newsletter push). Do not silently turn the article into a pitch.

If the request already named the stage or a commercial goal, treat that as
their decision. Otherwise include the funnel line in the same handoff.

### Voice card

**Propose** a Voice card from the current site’s identity file (`manner`,
xưng hô, humor). Giọng điệu is per site: **propose** it, then stop for
confirmation. Do not invent a voice from this skill, and do not reuse
another site’s identity. If xưng hô is missing, **ask**; do not assume
`mình`–`bạn` and do not fill a pronoun pair from this skill. If manner is
missing, **propose** a giọng from the article and the site, then ask.
Record answers in the identity file before drafting. Include the card in
the same handoff as audience and funnel.

The author stance does not change when the reader works in-house: keep
the working identity recorded in the site identity file. Do not put the
author in a job that file does not record.

Voice card fields (portable schema; **values** come from the site identity
file, and the user may change any field):

- **Stance:** working identity and first-person pronoun from the identity
  file. If the writer pronoun is missing, ask.
- **Address:** reader pronoun from the identity file. If missing, ask. Do
  not assume `mình`–`bạn`.
- **Register:** manner from the identity file. If missing, propose and
  ask. Spoken Vietnamese. Explain like a friend, not a whitepaper. Humor
  is welcome when it makes the point stick; do not force a joke in every
  paragraph. No slogans, no hype `!`. The invitation speaker is whoever
  `voice.writer` records: `mình` on a personal blog; the brand name only
  when that file says the speaker *is* the brand.
- **Depth:** follow the confirmed audience. The site’s recorded default
  audience is the starting depth; do not assume non-tech. Gloss specialist
  terms on first use unless the confirmed audience already knows them.
  Prefer a concrete situation over a stack diagram unless the user
  confirmed a technical audience. Practitioner (if confirmed): keep
  working terms, gloss only the unfamiliar. Decision-maker (if confirmed):
  criteria and trade-offs before mechanism. Completeness follows that
  same depth: finish the thought the confirmed reader needs, in their
  register. Do not pad a practitioner section with a beginner pep talk,
  and do not finish a non-tech section with an SDK dump, a term-drop, or
  a configuration walkthrough they did not ask for.
- **Situation world:** examples live in the reader’s everyday work. Do not
  invent an office, boss, or company for the author (`Sếp hỏi giữa buổi
  họp`, `công ty mình`, `đội nền tảng của công ty`) unless the identity
  file records that employment.
- **Forbidden:** invented experience, jargon-only passages, cold corporate
  register, client-volume claims, inspirational filler, a second author
  persona, upgrading a recorded role, omitting a required disclosure.

YMYL or high-impact topics: keep the identity-file manner; quiet the humor;
add qualification. Do not switch to a cold corporate voice.

Write the callout, sapo, body, captions, and alt text in the
**user-confirmed** Voice card. A later user edit replaces it; do not
silently revert to the proposal.

### Handoff (one stop)

Show this **before** the 10-result matrix, outline, or draft, then stop:

> Đề xuất độc giả: [defaultAudience trong identity file] / [lệch default: …].
> Lý do từ nội dung: […].
> Đề xuất giọng: [manner từ identity file, hoặc đề xuất nếu thiếu] /
> [lệch default: …].
> Xưng hô: [writer/reader từ identity file] / [hỏi nếu thiếu; không mặc
> định mình–bạn].
> Đề xuất mục đích bài: TOFU — đầu phễu, mới biết / MOFU — giữa phễu, đang
> cân nhắc / BOFU — đáy phễu, sắp quyết định. Lý do từ nội dung: […].
> BOFU ở đây là giúp bạn quyết, không phải bài bán, trừ khi bạn chốt
> mục tiêu thương mại.
> [Chỉ khi bài kỹ thuật / thuật ngữ nhiều:] Đề xuất ví dụ xuyên suốt:
> [một cảnh cụ thể]. Một ví dụ đi suốt bài cho dễ hình dung. Bạn muốn
> dùng ví dụ này, đổi ví dụ, hay không cần?
> Trải nghiệm thật: bạn có muốn thêm trải nghiệm của mình vào bài không?
> Nếu có, hãy nói rõ mình đã làm, thấy, hoặc đo gì, trong hoàn cảnh nào,
> giới hạn tới đâu. Mình sẽ lồng vào cho đúng, tăng phần chuyên gia. Không
> có thì bài viết từ nguồn, không bịa.
> Model viết bài: GPT 5.6 Sol, GPT 5.6 Terra, GPT 5.5, Opus 5, Opus 4.8,
> Sonnet 5, Fable 5, Grok 4.6, hoặc model khác bạn đặt tên. Đang chạy
> Cursor thì dùng model đó trong Cursor. Đang chạy Codex mà chọn Opus
> hoặc Sonnet thì gọi Claude CLI.
> Bạn chốt giúp: giữ, sửa độc giả, sửa giọng, sửa tầng phễu, [ví dụ
> xuyên suốt nếu có đề xuất], trải nghiệm thật (có + kể rõ / không),
> model viết bài, hay đổi hướng?

Do not proceed until the user confirms or edits all three. When a running
example was proposed, wait for that choice too. Wait for the first-hand
choice: no, or yes plus enough detail to weave in. Wait for the draft-model
choice. A later user edit of funnel, audience, voice, the running example,
first-hand material, or the draft model replaces the proposal.

### Running example

Ask only when the article is **technical or terminology-heavy**: a “là gì”
of a system, architecture, mechanism, or a topic whose working terms the
confirmed audience may not live with yet. Propose one concrete situation
that can travel through **Trả lời nhanh, body, captions, and visuals**
so the reader keeps the same picture. Then **stop** for yes / a
different example / no. Do **not** dump that through-line as sapo
sentence 1. Sapo may preview the same scene **after** a picture, labeled
`ví dụ` / `minh họa`. See [Sapo](#sapo).

Do **not** ask, and do not invent a through-line, when the piece is an
ordinary easy SEO or marketing article: a concrete how-to, a short
definition the reader already meets in daily work, news, or a list whose
items do not share one scene. Say nothing extra in that handoff.

A running example is user-owned. Do not lock one on skip. Do not swap
examples every H2 once they said yes. Label a hypothetical as minh họa;
do not present it as the author’s first-hand case. Keep it in the
confirmed audience’s world (Situation world above). If they decline, write
without a through-line; do not smuggle one in.

If checkpoint 1 skipped the question because the brief looked like easy
SEO, and the outline later shows a terminology explainer, ask then,
before the writing packet.

### First-hand experience

Ask in the same Vietnamese handoff whether the site author wants to add
**their real experience** to this article, to support genuine expertise
(Experience in E-E-A-T), not a fake expert tone.

- If **no**, or they skip: write from sources and analysis. Do not invent
  a lived scene, test, screenshot, client outcome, or implied product use.
  Where a claim would need first-hand evidence, keep the project-contract
  missing-evidence marker instead of simulating it.
- If **yes**: **stop** until they state the experience clearly enough to
  weave in: what they did, saw, or measured; in what situation; with what
  limits. Vague “mình từng làm” is not enough. Do not draft first-hand
  from the public bio, homepage asides, or another article.
- Weave only what they supplied, in the Voice card, at the point in the
  article where it earns the claim. Do not paste a profile block as the
  sapo. Do not upgrade a recorded role. Do not treat a confirmed running
  example as first-hand; minh họa stays labeled minh họa.

Do not lock yes on skip. A later “here is what I actually did” replaces
the no.

### Draft model

The model that writes the article draft is **user-owned**. Ask in the same
handoff. Named options include GPT 5.6 Sol, GPT 5.6 Terra, GPT 5.5, Opus 5,
Opus 4.8, Sonnet 5, Fable 5, and Grok 4.6. Another model they name is valid
when the current host can run it. If they already named a model in the
request, treat that as decided. Do not lock Opus 5 on skip. Propose one
(Opus 5 is a fine default proposal), then **stop**. If they skip, ask
again before the writing packet.

Route by host:

- **Cursor:** draft with that model **inside Cursor**. If the running
  agent already is the chosen model, it writes the draft from the packet.
  If not, invoke the matching Cursor model. Never call Claude CLI from
  Cursor for the article draft.
- **Codex:** if they chose Opus (Opus 5, Opus 4.8, or “Opus”) or Sonnet
  (Sonnet 5 or “Sonnet”), call Claude CLI for that draft with the matching
  alias (`opus` or `sonnet`). If they chose a non-Claude model Codex can
  run, use that Codex model. Do not call Claude CLI for GPT, Grok, Fable,
  or other non-Claude choices. Fable 5 is a Cursor model; if Codex cannot
  run it, stop and ask.
- If the named model is not available on this host, **stop**, list what
  is available, and ask. Do not silently swap.

Keep research, outline, and the final audit with the primary agent. The
draft model only writes from the packet. It must not browse for new
facts. Record the chosen model in the packet and the PR.

## Originality

- Write for the user-confirmed audience in the user-confirmed Voice card, in plain, direct Vietnamese.
- Lead with the answer or practical payoff.
- Prefer specific examples and decision criteria over generic motivation.
- Do not mimic a competitor’s sequence merely because it ranks.
- Do not manufacture the author’s opinions or lived experience. Request the missing input or keep the passage neutral and evidence-based.
- Do not joke about unverified claims, the reader’s competence, or a limitation. Do not use humor in **Trả lời nhanh**. Homepage asides in the public author record are not a second article voice unless the user confirmed that register.
- Remove AI clichés, repetitive summaries, inflated adjectives, fake certainty, and keyword stuffing.
- Punctuate in Vietnamese. Do not use the English em dash (`—`) or a single dash as a dramatic pause, fake colon, or comma substitute. Prefer a new sentence, dấu phẩy, dấu hai chấm, dấu chấm phẩy, or dấu ngoặc đơn. Keep dấu gạch ngang (`–`) for linked names, ranges, or a rare enclosed aside; keep dấu gạch nối (`-`) unspaced in loanwords, compact dates, and Markdown lists. Use dấu ngoặc kép only for verbatim speech or sourced wording, a work title, or a rare distanced term; do not quote ordinary terms for emphasis. Write gạch đầu dòng as Markdown `- `, never `•`; capitalize the first letter of every item (`- Xin chào`, not `- xin chào`); keep list items parallel and punctuate fragments and sentences as two separate list types. Use `;` for parallel clauses, `?` for real questions, `!` rarely, and `…` only for unfinished enumeration or omitted quoted matter. Use `/` for short alternatives, combination, compact dates, fractions, verse-line breaks, and technical paths. Do not stack dấu phẩy with `thì` or `và`, or dấu chấm with `Và`; pick the mark or the word. Follow [vietnamese-punctuation.md](vietnamese-punctuation.md).
- Keep one working term per concept. Look up decided terms with `node scripts/terminology.mjs search` or `packet`; do not grow word lists in this file. Classify unmatched terms with [vietnamese-terminology.md](vietnamese-terminology.md), then add them to `data/editorial-terminology.json`. Abbreviations expand their English meaning once (`SaaS (Software as a Service)`), then stay short.
- Make limitations and uncertainty visible where they affect a decision.
- Finish every thought. Follow the Complete thoughts section for sapo,
  body, FAQ, close, captions, and alt. Do not leave a subject, cause, or
  invitation hanging, and do not fake completion with a checklist stem.

## Complete thoughts

Apply this to the **whole article**: sapo, H2/H3 prose, H2→H3 bridges,
tables, lists, FAQ, the close, captions, and alt text. It is a
readability fail-test, not a new outline template and not a locked
stem.

Write in the user-confirmed Voice card at the depth of the confirmed
audience. A passage is complete when that reader can say who or what
the subject is, what the claim is, and why it matters for the job of
that section. Read it aloud. Prefer connecting tissue (a clear subject,
`nhưng`, `thì`, a colon that explains) over a new formula.

Fail cụt ý:

- **Subject jump:** the noun changes without a link (`xem sản phẩm` then
  `phần lớn bài` without saying that product’s intro copy).
- **Ambiguous pointer:** `Mở ra thì nó` when “it” could be the article or
  the product.
- **Cut cause:** `dễ tưởng model chưa đủ` without saying enough at what,
  or missing at what.
- **Invite cliffhanger:** `Cùng mình tìm hiểu nhé` (or any invite) when
  the previous sentence has not named what will be explained. The same
  close is fine when that sentence already stated the job, for example
  skip complex configuration and look at how an agent actually runs.
- **Fake completion:** stuffing a specialist term, a vendor heading, or
  `Hãy để mình tách…` only to satisfy a checklist, especially when it
  restates **Trả lời nhanh**.
- **One-line dump:** an H3 or short paragraph that names a step then
  stops before the reader sees what happens, what they would notice, or
  why the step exists. Lists and tables may be short; the lead-in around
  them must still finish the point.
- **Example hop:** the user confirmed a running example, then a later
  section switches to a new unrelated scene without a reason.

Do not lock `Khi mình…`, `Vì vậy`, or a mandatory term-drop. Do not
“complete” a non-tech thought with coding-agent configuration, and do
not “complete” a practitioner thought with a pep talk. A sapo invite
that uses a brand **not** recorded as the speaker stays rejected. `Cùng
mình tìm hiểu nhé` is **one** sapo close, not a required last line; do
not reuse any sapo invitation as an H2→H3 bridge.

## Sapo

Sapo is **orientation**, not a table of contents and not a second
inverted pyramid.

`Trả lời nhanh` already does answer-first / nut-graf. Sapo must **not**
redo that job in softer words. Its job is to put a picture in the
reader’s head, show the cost of getting the picture wrong, and name what
this page will settle — then invite them in.

Those are **three jobs**, not three locked sentence stems, and not a
3-beat template (`tình huống → topic focus → Cùng mình tìm hiểu nhé`).

It sits after `Trả lời nhanh` and before the first H2. Write 2 or 3
paragraphs, each 2–4 sentences, in the **user-confirmed** Voice card.
Prefer spoken Vietnamese. Humor is welcome when it makes the distinction
stick; do not force a joke, a greeting, or the stems `Bạn đang thắc
mắc…` and `Bài này nói về…, tập trung vào…`. Keep **Trả lời nhanh** as a
straight answer; humor belongs in the sapo and body, not in the callout.
If the sapo uses a specialist term the intended reader may not know,
gloss it there. Do not wait for the first H2. Do not invent an employer,
boss, or office for the author unless the identity file records that
job. Fail `Sếp hỏi giữa buổi họp`, `bên kỹ thuật gật đầu`, `công ty
mình`, or `đội nền tảng của công ty` when they contradict recorded
identity.

### The three jobs

1. **Hình dung** — one picture the reader can hold. Not necessarily a
   metaphor: a contrast, a concrete scene, a visible failure, or a
   question you actually asked while reading the docs.
2. **Giá của sự nhầm** — what breaks if they keep the wrong picture. If
   this beat is hypothetical, **label it** (`ví dụ`, `minh họa`) and put
   a visualize sentence **before** the scene. Do not hop into an
   unlabeled anecdote as paragraph 1.
3. **Hợp đồng đi tiếp** — what the piece will settle, in the **same
   voice** as the opening picture. `Trong bài viết này, mình sẽ giải
   thích vì sao mặt bàn không phải là cái tủ…` is a pass when it
   continues the picture. `Phần dưới sẽ…` / `rồi lần lượt…` / `trong bài
   này bạn sẽ` is an H2 dump — fail.

Close in the writer’s voice and move the reader into the piece. `Cùng
mình tìm hiểu nhé` is **one** close, not a required last line. `Cùng
[brand]…` is valid **only** when `author-identity.yaml` records that
brand as the speaker. On a personal blog whose writer is `mình`, a brand
CTA in sapo is a fail. Do not bake “never use a brand invite” into a
portable skill. If the writer pronoun is missing, stop and ask.

Trust italic under sapo is **optional**. If the brief says no first-hand,
do **not** add a public-docs disclaimer by default.

Do not pair `Bài này` with `Bài viết dưới đây`. Do not add a fourth sapo
paragraph. Evidence, definitions, and IBM-style citations belong in the
first H2, not in the sapo.

### Choose a door — do not default to ẩn dụ

Analogy is **one door**, not the default, not “best.” Pick the door from
the **job of the piece**, then write. State the door in the outline
packet so audit can check it.

| When the article must… | Open through… | Example shape (not a paste template) |
|---|---|---|
| Untangle two things that share a name | Contrast / analogy | Desk vs filing cabinet when the page splits context window vs memory |
| Name a thing the reader has not pictured | Concrete scene, then the term | Show the re-ask, then name memory — what-before-why |
| Correct a wrong cause | Belief flip | “Không phải vì cửa sổ token hẹp” |
| Stay inside docs/product without inflating | Writer’s question while reading | Only if the brief allows that stance |
| Make the break visible first | Failure the reader can see | Double API call, Wednesday re-ask of Monday’s order |

**Do not force ẩn dụ** when:

- it adds no new relation beyond `Trả lời nhanh`
- the metaphor needs more explanation than the concept
- the article already has a running case — open on the scene or the
  consequence, not a fake cabinet

Voice card still allows *one* metaphor or contrast *somewhere* in the
article when it earns its keep. That is not a sapo mandate.

Author-viewpoint stems (`khi mình đọc`) and reader-facing stems (`Nếu
từng xem…`, `Khi bạn…`) are both valid when they match the Voice card
and finish the thought. Do not fail a sapo for missing `khi mình`.

### Fail-tests (any one is enough)

- Restating `Trả lời nhanh`.
- Announcing the audience or the skip (`Mình viết cho người không làm
  kỹ thuật`, `bạn không cần biết cấu hình`, `không cần đọc code`). Easy
  language is enough.
- H2 dump (`phần dưới sẽ`, `rồi lần lượt`, `trong bài này bạn sẽ`).
- Example before picture, or unlabeled hypothetical.
- Dumping the brief’s running example as sapo sentence 1 (preview it
  after the picture, labeled).
- Three paragraphs that could swap order without anyone noticing.
- Epoch / cliché stakes (`Trong kỷ nguyên số`, `tốc độ và sự chính xác`).
- Invite that uses a brand **not** recorded as the speaker.
- Greeting, profile intro, or invented in-house company scenes.
- A sapo that fails Complete thoughts.

Do not paste this section into the article. Write sapo as prose that does
the three jobs through the chosen door.

## Outline quality gate

Accept an outline only when:

- the first body element is `> **Trả lời nhanh:**` followed by 2–4 sentences
  that satisfy the primary intent;
- 2 or 3 sapo paragraphs follow, then the first H2, and those paragraphs
  pass the Sapo section and Complete thoughts above;
- that lead is the site’s left-accent blockquote, never an H2/H3 (`## Câu trả
  lời ngắn`, `## Tóm tắt`, `## Trả lời nhanh`, `## TL;DR`) and never a TOC
  entry;
- that callout is not duplicated later with the same text;
- each H2 answers a distinct reader question, and each later H2 is the next
  question that follows from the previous answer (see H2 joints below);
  H2/H3 prose, bridges, FAQ, and the close must also pass Complete thoughts;
- the outline handoff includes a joints map: one previous-answer → next-question
  line for every later H2, plus one grouping-criterion sentence for every H2
  that has H3s. A heading list without that map is not an outline;
- when an H2 has H3 children, one 2–3 sentence bridge sits under the H2
  before the first H3 (orientation, not a brand CTA and not a jump to H3).
  At outline, that bridge is the grouping-criterion sentence; each H3 is a
  part of that group, not a restatement of the parent and not its own
  unrelated H2;
- the article representative image sits after the sapo and before the
  first H2; further explainers sit after that H2 lead-in or after an H3
  opening answer; one image per 500–600 chữ is the minimum, with extras
  when a passage is hard to understand;
- prerequisites precede advanced steps;
- comparisons use explicit criteria;
- evidence is mapped to claims;
- the differentiator is visible in the structure;
- no section exists solely to repeat the keyword;
- the **last H2** closes the job at the confirmed funnel stage (see Close
  and FAQ below). FAQ, if present, sits before that close, never as the last
  H2;
- a “là gì” / terminology / TOFU explainer includes `## Câu hỏi thường gặp`
  when leftover genuine reader questions remain after the body;
- the title and meta description state the topic promise in plain
  Vietnamese; humor is allowed only if a scanning reader still knows the
  job.

When AEO is applicable, map each material question to one owning section and
place a direct, qualified answer near its start. When GEO is applicable, map
discovery, retrieval, claim-level evidence, fidelity, and the desired downstream
reader outcome. Do not add FAQ, citations, statistics, or repeated entities only
to imitate answer-engine or generative-engine signals.

## H2 joints

Run this check when building the outline, before the writing packet. Do not
defer it to the draft.

Each later H2 is the next question the previous answer raises. The reader
should not feel a channel change into a new glossary.

- After an H2 answers, ask what the reader would naturally ask next. That
  question is the next H2. Record it as one line: previous answer → this
  question.
- One consequence sentence is enough to make the joint, either under the
  previous answer or at the start of the next H2. Do not lock a stem such as
  `Vì vậy`, `Từ đó`, or `Vậy thì`.
- Fail two adjacent H2s that could swap order without changing the argument.
- Fail an H2 that only dumps a vendor page, Wikipedia definition, or second
  glossary after a working definition already exists.
- Fail an H2 opening, H3, or bridge that is cụt ý under Complete thoughts
  (names a step, then stops). Completeness is still audience-appropriate:
  do not pad a practitioner section with a beginner pep talk, and do not
  finish a non-tech section with an SDK dump.
- A named loop, capability list, or vendor two-layer model belongs only
  when it continues the prior claim. Do not paste it as a new encyclopedia.

H2 → H3 is part of the same outline check:

- If an H2 will have H3s, name the grouping criterion in one sentence before
  listing the H3s. That sentence becomes the 2–3 sentence bridge in the draft.
- Each H3 is a part of that group. Fail an H3 that restates the parent H2 or
  that could stand as its own unrelated H2.
- Do not require H3s to form a next-question chain the way H2s do. They are
  siblings under one criterion.
- If the H2 has no H3s, skip the bridge.

## Close and FAQ

### Close

The **last H2** finishes the job the funnel promised. It is not a restatement
of **Trả lời nhanh**, not a brand CTA, and not a next-step paragraph buried
inside a prior H2. It must pass Complete thoughts: the reader leaves knowing
what to take away, which criterion to use, or what to decide, without an
invite that still has no object.

- Title follows the confirmed funnel. It is **not locked** to `Kết luận`.
  Live patterns on this site: `Kết luận: chọn theo việc hệ thống được phép
  làm`, `Việc nên làm tiếp theo`, `Quyết định thế nào`. Another heading is
  fine when it names the takeaway.
- **TOFU:** what to take away or look at next.
- **MOFU:** which criterion to use.
- **BOFU:** a decision the reader can make. A buy/sign-up close needs a
  confirmed commercial goal.
- Do not end a prior H2 such as “Khi nào chưa cần…” with “đọc tiếp bài X”
  and then stop. The close H2 owns the takeaway and the next internal links.
- If a FAQ section exists, it comes **before** the close. A FAQ H2 must not
  be last.

### FAQ

Add `## Câu hỏi thường gặp` on a “là gì” / terminology / TOFU explainer
**when leftover genuine questions remain** after the body: disambiguation
(product name vs practice), “is a stronger model already an agent?”, “does
attaching tools already make an agent?”, “does this replace prompt
engineering?”.

- H3s are the questions. The H2 still needs a 2–3 sentence bridge before
  the first H3.
- Do not repeat **Trả lời nhanh**. Do not add FAQPage or other FAQ schema.
- There is no FAQ quota and no required question count.
- Skip FAQ on a narrative, announcement, or a piece whose leftover
  questions are already answered in the body. Do not add FAQ to every genre.

## Linking quality gate

For each link, ask:

- Does the destination substantiate a claim or help the reader continue?
- Is it the most authoritative practical source available?
- Does the anchor describe the destination without manipulation?
- Is the destination live, canonical, and suitable for the intended audience?
- Is the claim still accurate as of the final review?

Keep research-source records in the PR body even when not every analyzed competitor becomes a public link.

There is no mandatory link count. Report when the site lacks a genuinely
relevant internal destination rather than forcing one.

### Topic cluster

Inventory live related posts **and** plan reverse links in the same
publishing job. Outbound-only inventory is not enough.

A new article that belongs to a topic cluster must:

1. link out to the older related **live** posts where they answer the
   reader’s next question;
2. edit those older live posts so they link **back**, in a contextual
   sentence, when the new page is the natural next or sibling question.

Do not leave the new page as an inbound orphan. Reverse links sit in the
sibling’s natural section (the paragraph that now has a more specific
page), not a dumped “Xem thêm” list unless that page already uses one.

Do not force a reverse link from an unrelated live post. Put sibling edits
in the same article PR when those files are live and otherwise untouched.
If a sibling is itself in an open rewrite, record the owed reverse link
rather than mixing unrelated drafts.

## Image quality gate

Every image must have a job: orient, explain, compare, demonstrate, or summarize. The initial outline owns the reader need, section, evidence, and prohibited fabrications; `blog-visuals` owns necessity, route, style, production, inspection, accessibility, provenance, and the completed manifest. Require:

- image count meets a **minimum** of one image per 500–600 chữ
  (`min = round(words / 600)`; `target = max(min, round(words / 550))`);
  add more when a passage is hard to understand; never in `Trả lời
  nhanh`; never a second image between sapo and the first H2;
- the first image is the article representative after the sapo and
  before the first H2 (`summarize` or `orient`): an overview of the
  information the piece covers, not a decorative hero and not a
  later-H2 detail; when the confirmed audience is non-tech, that
  overview is a simple map of ideas, not an architecture dump;
- further explainers sit after an H2 lead-in (before the first H3),
  after an H3 opening answer, or after an H2 opening answer when that
  H2 has no H3;
- captions and alt text follow the user-confirmed Voice card and pass
  Complete thoughts: the caption finishes the claim the image is there
  to make, in the confirmed audience’s register, not a label fragment
  that still needs the image to be understood;
- readable content at article width and on mobile;
- for terminology/system explainers: `explainer-sketchnote` plus one article-wide hand-drawn `styleVariant` (`whiteboard-doodle`, `colorful-learning-poster`, `conceptual-metaphor-sketch`) and a layout from the visual skill catalog that matches the information type (compare, steps, two-band, taxonomy, …); list the three variants, analyze the article, and recommend one before generating; do not mix variants in one article; do not clone one ribbon-banner template across every image;
- no paper-cut, clay, liquid glass, isometric diorama, or cinematic treatment when the image must explain terms;
- accurate Vietnamese text, or no embedded text when generation quality is uncertain; short factual labels are allowed on sketchnote explainers;
- sufficient contrast in light and dark page contexts;
- no trademark confusion or false implication of endorsement;
- no fabricated UI, evidence, performance data, pie-as-score, or personal scene;
- concise alt text describing information, not visual decoration.

Hit at least the 500–600-chữ minimum; extras for hard passages are expected, not a defect. Do not add a style-count quota. If one extra candidate adds no editorial value, record `no visual needed` for that slot and state why. Do not drop below the minimum on a long illustrated article, and do not skip the representative sapo image. Do not invent decoration to pad the count. When writing reaches image work, **immediately** read and follow `blog-visuals`; do not write prompts, generate rasters, or place images before that call. Pass the initial `VisualBrief` collection through that skill once, then pass its completed private manifest to the independent editorial audit.
