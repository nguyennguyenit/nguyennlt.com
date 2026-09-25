# Evidence-based editorial audit method

Use this checklist selectively but report every material finding. A checked box
is not evidence; cite the artifact, line, rendered behavior, source, command, or
comparison that supports the conclusion.

## 1. Inputs and independence

- Obtain the candidate, brief, user-confirmed audience, user-confirmed Voice
  card, user-confirmed funnel stage (TOFU / MOFU / BOFU), running-example
  decision when the article is terminology-heavy (`yes` with the scene, `no`,
  or `not asked` on ordinary easy SEO), first-hand decision (`no`, or `yes`
  with the author’s supplied experience), user-confirmed draft model when
  recorded, research packet,
  source map, and prior/live version when available. Load the site identity
  file named in `blog-write/references/project-contract.md`. If that file is
  missing, **or required fields are missing**, **stop** and ask the user to
  declare the missing identity; do not reconstruct another site’s biography
  from this skill. Do not assume `mình`–`bạn` or a non-tech audience. A reconstructed default from
  `project-contract.md` or the public author record is
  not a substitute for user confirmation. On a new draft or requested rewrite,
  missing user confirmation of audience, voice, or funnel is MAJOR. On a live
  page or an unsolicited audit of an existing article, do not MAJOR that
  absence; compare against the site default and report drift.
- Reconstruct missing recoverable context from the repository before asking.
- Read repository instructions, content schema, templates, and owning render
  code before evaluating technical compliance.
- Do not accept PR prose such as “easier to read,” “verified,” or “SEO improved”
  without reproducing the evidence.
- Do not prime an independent reviewer with suspected defects or desired
  verdicts. Supply raw artifacts and the accepted brief.

## 2. Severity model

Use `BLOCKER` for materially false or unsafe claims, fabricated experience or
evidence, deceptive authorship, unsupported high-impact advice, source conflict,
privacy/legal exposure, broken publication artifact, or a Trust failure that
cannot responsibly ship.

Use `MAJOR` for a missed primary intent, material omission, logical
contradiction, misleading generalization, source-scope mismatch, substantial
readability or hierarchy regression, inaccessible essential content, or a
technical/discovery failure that defeats an accepted requirement.

Use `MINOR` for localized wording, consistency, polish, or non-material metadata
issues. Do not downgrade repeated minor defects when their cumulative impact is
material.

## 3. Brief and reader outcome

- Does the opening satisfy the primary intent quickly?
- If the brief confirmed a running example, does that one scene travel
  through **Trả lời nhanh, body, and captions** so the reader keeps the
  same picture? Fail a hop to a new unrelated story each H2 (`MAJOR` on a
  new draft or rewrite). Fail dumping the through-line as sapo sentence 1;
  a labeled preview after a visualize sentence is fine. A labeled minh họa
  is fine; presenting it as first-hand is a Trust finding. If the brief
  said `no` or `not asked`, do not require a through-line and do not fail
  an ordinary easy SEO page for lacking one.
- Is the first body element after frontmatter a `> **Trả lời nhanh:**`
  Markdown blockquote, before any paragraph, italic disclosure, H2, image, or
  video? It must render as the site’s left-accent quote, not as a heading or a
  separate framed box.
- Do 2 or 3 sapo paragraphs follow before the first H2? Apply the Sapo
  section and Complete thoughts in `blog-write/references/editorial-method.md`.
  Audit sapo as **prose that does three jobs** (hình dung, giá của sự
  nhầm, hợp đồng đi tiếp) through the door named in the packet, not as a
  3-beat stem-lock. Do not require `khi mình`, `Cùng mình tìm hiểu nhé`,
  or a default ẩn dụ. `Trong bài viết này, mình sẽ…` is a pass when it
  continues the chosen door. Fail restating **Trả lời nhanh**; announcing
  the audience or the skip (`Mình viết cho người không làm kỹ thuật`,
  `bạn không cần biết cấu hình`); H2 dump (`Phần dưới sẽ…`, `rồi lần
  lượt…`, `trong bài này bạn sẽ`); example before picture or unlabeled
  hypothetical; dumping the running example as sapo sentence 1; epoch /
  cliché stakes; paragraphs that could swap order; greeting or profile
  intro; invented office scenes (`Sếp hỏi giữa buổi họp`, `công ty mình`).
  Close must use the identity speaker and move the reader into the
  piece. Do **not** raise MAJOR solely for missing the exact phrase
  `Cùng mình tìm hiểu nhé`. Fail a brand invite only when the speaker is
  **not** the recorded identity speaker (personal blog writer `mình` +
  `Cùng [brand]…` is a fail; branded site whose identity speaker *is*
  the brand may use that brand). If the writer pronoun is missing, stop
  and ask; do not assume `mình`. A specialist term in the sapo that the
  intended reader may not know must be glossed there. Trust italic is
  optional; if the brief says no first-hand, do not require a public-docs
  disclaimer. An italic Trust note and the first figure after the sapo
  are allowed.
- Was the lead written as an H2/H3 instead (`## Câu trả lời ngắn`, `## Tóm
  tắt`, `## Trả lời nhanh`, `## TL;DR`)? That is MAJOR on a new draft or
  rewrite: it is not a section heading and must not appear in the table of
  contents.
- Does that callout answer the primary intent in 2–4 sentences, keep the bold
  label on the same line as the first sentence, and avoid greeting, profile
  intro, a joke that replaces the answer, or an outline dump as “trong bài
  này bạn sẽ”?
- Is the same summary repeated later as a second **Trả lời nhanh**? That
  duplication is a finding.
- Does the article deliver the title and description promise? A punchline-only
  title that hides the topic is a finding.
- Is the user-confirmed audience (role, level, context) the one in the brief,
  not a silently inferred or skip-locked substitute? MAJOR on a new draft when
  the page teaches a different person than the user named, or when audience
  was never confirmed.
- Is the audience level, vocabulary, depth, and assumed context correct for
  that confirmed audience?
- Does the prose follow the **user-confirmed** Voice card: pronouns, stance,
  register, and situation world they accepted? If no confirmation exists,
  that is MAJOR on a new draft. Do not treat a reconstructed default as
  approval. When the confirmed card is the site default, flag a cold
  corporate register, a missing writer/reader pronoun pair from the identity
  file, or jargon-only passages aimed at
  engineers. Do not assume `mình`–`bạn`. A second author persona or in-house theater (`Sếp hỏi giữa buổi
  họp`, `công ty mình`, `đội nền tảng của công ty`) is MAJOR unless the
  confirmed Voice card or identity file explicitly allows it.
- Does the article match the user-confirmed funnel stage? TOFU should teach
  recognition, not close a sale. MOFU should compare with criteria, not dump
  a buy CTA. BOFU should help a decision; a hard pitch is a finding unless
  they confirmed a commercial goal. MAJOR on a new draft when the page is a
  different stage than the user named, or when funnel was never confirmed.
- Is the desired reader outcome observable: know, decide, execute, troubleshoot,
  navigate, or transact?
- Does every major section help that outcome or a necessary secondary intent?
- Are non-goals preserved instead of expanded into generic coverage?
- Would the intended reader still find the page useful without search traffic?

For a revision, distinguish easier to understand, easier to scan, shorter, and
faster to read. Never treat these as synonyms.

## 4. Factual and source audit

Inventory every material:

- fact, number, date, quote, attribution, definition, and product capability;
- version-sensitive technical statement;
- causal claim, comparison premise, recommendation premise, and consensus claim;
- command, configuration, code sample, calculation, unit, and threshold;
- first-hand experience, test, benchmark, screenshot, or outcome.

For each item:

1. Open the cited source and confirm exact subject, wording, scope, conditions,
   date, and version.
2. Prefer official documentation, standards, original research, and original
   datasets. Use competitor pages for intent, not borrowed authority.
3. Confirm a secondary source has not strengthened or distorted the original.
4. Distinguish verified fact, author analysis, estimate, recommendation, and
   unresolved human evidence.
5. Recalculate arithmetic and safely run technical instructions when practical.
6. Correct, qualify, remove, or block unsupported material; never fill the gap
   with plausible generated detail.

Use a claim ledger with `verified`, `corrected`, `removed`, or
`needs human evidence`. A relevant-looking URL alone is not `verified`.

## 5. Logic and completeness

- Do definitions remain stable throughout the article?
- Does each conclusion follow from the stated evidence?
- Does each later H2 follow as the next question from the previous answer, or
  is it a new glossary that could swap order with its neighbors? If a joints
  map exists in the brief or outline, the draft must follow it. A heading
  list that was accepted as an outline without that map is a finding on a
  new draft.
- When an H2 has H3s, does a grouping criterion hold the children together,
  or does an H3 restate the parent / wander into a second topic?
- Are necessary conditions presented as sufficient conditions?
- Are correlation, recommendation, and causal effect separated?
- Do examples preserve the same actors, constraints, and failure conditions?
- Do framework, checklist, FAQ, and close agree with the body? FAQ answers
  must not restate **Trả lời nhanh**.
- Does the **last H2** close the confirmed funnel job (TOFU takeaway, MOFU
  criterion, BOFU decision), or is the next action buried in a prior H2 such
  as “Khi nào chưa cần…”?
- Are arbitrary thresholds or absolutes presented as universal rules?
- Are meaningful alternatives, exceptions, limitations, and trade-offs present?
- Does the article advocate minimal scope while silently calling every layer
  mandatory, or contain similar internal tension?

## 6. Editorial quality and originality

- Lead with the answer or practical payoff when the intent supports it.
- Keep one main idea per paragraph and explain necessary transitions.
- Define specialist terms on first use. Keep one working term per concept.
  Look up decided terms with `node scripts/terminology.mjs search`, `packet`,
  or `check`. Do not grow word lists in this file. If the lexicon already has
  the term, that bucket wins. If it does not, follow the blog-write
  `vietnamese-terminology.md` decision questions, then add the term to
  `data/editorial-terminology.json`.
- Treat these as findings: translating a keep-English term throughout; putting a
  false friend in parentheses; mixing forms in one article; repeating the same
  gloss after first use; wrapping a first-use term in ngoặc kép; stuffing both
  forms into the title. Missing a first-use Vietnamese gloss for a beginner
  audience is usually `MINOR`. Missing the English expansion of a lexicon
  abbreviation (`SaaS` without `SaaS (Software as a Service)` once) is usually
  `MINOR`. A repeated false-friend translation or mixed labels that would
  confuse the concept is `MAJOR`. Keeping a keep-English term untranslated is
  not a finding. Repeating an abbreviation expansion after first use is `MINOR`.
  Use analyzer and `terminology.mjs check` counts as evidence, not as a verdict.
  One first-use gloss or expansion is not a finding.
- Remove duplicated claims, generic summaries, inflated adjectives, AI clichés,
  fake certainty, and padded conclusions.
- Apply Complete thoughts in `blog-write/references/editorial-method.md` to the
  whole article, at the confirmed audience’s depth. Fail subject jumps,
  ambiguous `nó`, cut causes, invites with no object, fake completion (term-drop
  or checklist stem that restates the callout), one-line H3 dumps that name
  a step then stop, and example hop when a running example was confirmed. Do not fail a reader-facing sapo for missing `khi mình` when
  the thought is complete. Do not treat `Cùng mình tìm hiểu nhé` as a
  required last line or as a defect when another close in the identity
  speaker’s voice already moves the reader into the piece. Still fail an
  invite that uses a brand **not** recorded as the speaker, and reuse of
  any sapo invitation as an H2→H3 bridge. Completeness that
  mismatches audience (SDK dump for non-tech, pep talk for practitioners) is
  the same class of defect. On a new draft or requested rewrite this is
  `MAJOR` when the sapo or a section that carries the primary intent is cụt;
  a local hanging clause elsewhere is usually `MINOR` unless it repeats.
- Punctuate for Vietnamese, not English-blog rhythm. Treat the em dash (`—`) in
  original Vietnamese title, description, headings, body, captions, or alt text
  as a voice defect. Treat a single dash used as a dramatic pause, fake colon, or
  comma substitute the same way, whether the glyph is `—`, `–`, or a spaced `-`.
  Prefer a rewrite into a new sentence, dấu phẩy, dấu hai chấm, dấu chấm phẩy, or
  dấu ngoặc đơn. Do not accept a glyph swap that leaves the English cadence.
- Keep dấu gạch ngang (`–`, spaces on both sides) only for linked names, number
  or time ranges, or a rare enclosed aside bound to a preceding phrase. Keep dấu
  gạch nối (`-`, no spaces) for loanword transcription, compact dates such as
  `20-11-2017`, and Markdown list markers. Do not flag those licensed uses.
- Use analyzer dash counts as evidence, not as a verdict. One stray em dash is
  usually `MINOR`. A repeated dash-pause pattern that makes the page sound
  translated or generated is `MAJOR`. Zero em dashes is the expected default.
- Licensed uses that are not findings: `Hà Nội – Đà Nẵng`; `1945 – 1975`;
  `Ê-đi-xơn`; `20-11-2017`; Markdown `- item`; a rare pair `X – chú thích – Y`
  bound to a preceding phrase. Unlicensed: `mệnh đề — giải thích`, `X - Y` with
  a spaced hyphen, or converting `—` to `–` while keeping the English pause.
- Use dấu ngoặc kép only as a matching pair. Licensed: verbatim speech or sourced
  wording (usually after dấu hai chấm), a work title, a rare distanced/ironic
  term. Unlicensed: quotes as emphasis, quotes around product names, keywords,
  first-use specialist terms, paraphrases, or a run of short labels such as
  `"platform"` / `"open source"`. Nested quotes need dấu nháy đơn inside ngoặc
  kép. Do not mix `" "` and `“ ”` in one article.
- Use analyzer quote counts as evidence, not as a verdict. An unpaired quote is
  at least `MINOR`. A pattern of short quoted labels that makes the page sound
  generated is `MAJOR`. A few attributed verbatim strings are not findings.
- Write gạch đầu dòng as Markdown `- ` plus one space. Capitalize the first
  letter of every item: `- Xin chào` is correct, `- xin chào` is a finding.
  Flag `–` / `—` / `*` / `+` / `•` as list markers, mixed markers in one article,
  and `- **Nhãn** — giải thích`. Licensed: parallel fragments with no end-mark, or
  complete sentences that end with `.`; both start with a capital. Unlicensed:
  mixing those types; administrative `;` on every item unless quoting an official
  document; a one-item list; a list that replaces an explanation; a pasted `•`
  list. Numbered `1. ` is for order or steps only.
- Use dấu gạch chéo `/` for short alternatives (`nam/nữ`), combination
  (`cha/mẹ`, `và/hoặc`), compact dates (`25/12/2026`), fractions (`3/4`), joined
  verse lines with a space on both sides, and technical paths or set initialisms
  such as `CI/CD`. Flag spaced slashes in ordinary prose (`SEO / GEO`) and a long
  slash-stack of topics. Keep one date style per article. Do not flag `và/hoặc`
  or unspaced pairs such as `đúng/sai`.
- Use dấu chấm phẩy between parallel independent clauses or complex
  comma-bearing items. Do not capitalize after `;` unless the next word is a
  proper name. Do not treat `;` as a period or as this site's default list
  end-mark.
- Use dấu hỏi only on a genuine question, including a real FAQ heading. Flag
  stacked `??`, mixed `?!`, and a run of rhetorical `Bạn đã bao giờ…?` hooks.
- Keep dấu cảm rare in original prose. Flag hype `!` in title, meta, headings, or
  body, and stacked `!!`. A quoted exclamation is not a finding.
- Use dấu lửng as exactly three dots for unfinished enumeration or omitted
  quoted matter. Flag `..`, `......`, a sentence that trails off with `…` instead
  of a period, and `…` used as a dramatic pause.
- Do not stack a pause mark with `thì` or `và`. Flag `, thì`, `, và`, and a
  sentence that starts with `Và` after `.` / `?` / `!`. Pick the mark or the
  word, not both. Licensed: `Khi X thì Y`; list form `A, B và C` with no comma
  immediately before `và`. One stacked joint is usually `MINOR`. A repeated
  pattern that makes the page sound translated or generated is `MAJOR`. Use
  analyzer conjunction-stack counts as evidence, not as a verdict.
- Flag unsupported absolutes such as “always,” “never,” “best,” or “worst.”
- Preserve a coherent example only while it adds understanding.
- Confirm the sequence is original and reader-led, not copied from a competitor.
- Confirm the user-confirmed Voice card holds through body, captions, and alt
  text, not only the sapo. Flag a register switch (slogan, hype `!`, brand CTA,
  employee theater, cold corporate tone) as a voice defect unless the confirmed
  card allows it. Completeness must match that same audience: a non-tech
  section finished with an SDK dump, or a practitioner section finished with a
  pep talk, is a voice/depth defect. When the confirmed audience is non-tech,
  unexplained specialist terms after first use, or passages that assume an
  engineering background, are findings.
- Use analyzer **voice proxies** as evidence, not a humor score and not an
  automatic verdict: writer/reader pronoun counts from the identity file,
  in-house theater phrases, brand CTA,
  keep-English initialisms without a first-use `(` gloss. Humor is qualitative.
  Fail a joke that replaces **Trả lời nhanh**, a punchline-only title, or a
  joke about unverified claims or the reader’s competence. Do not fail a
  useful page for “not funny enough.”
- When the confirmed audience is non-tech, an unglossed-initialism analyzer
  warning is usually at least `MINOR`; repeated unexplained initialisms that
  assume an engineering background are `MAJOR`. For a confirmed practitioner
  audience, the same warning is usually not a finding.
- Attribute every first-hand statement to real evidence from the site author.
- Compare target length with actual length and explain material deviation. Google
  does not prescribe a preferred word count; length is an editorial decision.

## 7. Structure and scanability

- On a new draft or a requested rewrite, a missing lead callout, a
  **Trả lời nhanh** that is not the first body element, or a sapo that is not
  2 or 3 paragraphs before the first H2, is MAJOR. The same class
  of defect: a sapo that restates the callout, announces the audience or
  the skip, is only stakes or scene, invents in-house company theater
  (`Sếp hỏi giữa buổi họp`, `công ty mình`), dumps the H2 outline (`Phần
  dưới`, `rồi lần lượt`, `trong bài này bạn sẽ`), puts example before
  picture or leaves a hypothetical unlabeled, uses epoch/cliché stakes,
  skips the three jobs or the chosen door, does not flow as one thought,
  fails Complete thoughts, or closes without the identity speaker and a
  forward move into the piece. Do **not** raise MAJOR solely for missing
  the exact phrase `Cùng mình tìm hiểu nhé`. Writing the
  lead as an H2/H3 (`Câu trả lời ngắn`, `Tóm tắt`, `Trả lời nhanh`) is the same
  class of defect: it is not a section and must not enter the table of contents.
  Do not fail a live page solely for lacking the callout unless this audit is
  bringing that page up to the current opening format.
- Use one H1 and a logical H2/H3 hierarchy without skipped levels.
- Use semantic headings instead of bold-only pseudo-headings.
- Keep each heading distinct and descriptive.
- Review a flat structure with many H2 and no H3; require justification rather
  than applying a universal numeric limit.
- Ensure tables compare repeated fields and remain readable on mobile.
- Use lists for genuinely parallel items, not as a substitute for explanation.
  Check marker, parallelism, capitalization, and end-marks against the gạch đầu
  dòng rules in section 6.
- An H2 that contains H3s still needs a 2–3 sentence bridge under the H2 before
  the first H3. Jumping H2 → H3 with no prose is a finding on a new draft or
  rewrite. On a new draft or rewrite, an H3 or H2 opening that names a step then
  stops (cụt ý) is the same class of defect as a missing bridge when it blocks
  the section’s job.
- The last H2 must close the funnel job. Its title is not locked to `Kết luận`;
  live patterns include `Kết luận: …`, `Việc nên làm tiếp theo`, and `Quyết
  định thế nào`. A FAQ H2 (`Câu hỏi thường gặp`) as the last H2 is MAJOR on a
  new draft or rewrite: the close is missing. Analyzer “last H2 is a FAQ” is
  evidence, not an automatic verdict.
- On a new draft or rewrite, H2 joints must already have been checked at
  outline: each later H2 is the next question from the previous answer, and
  each H2 with H3s has a grouping criterion. A draft whose H2s could swap, or
  that dumped a glossary H2, is MAJOR even if the headings look complete.
- On a new draft or rewrite of a “là gì” / terminology / TOFU explainer, missing
  `## Câu hỏi thường gặp` when leftover genuine questions remain is MAJOR.
  Analyzer “là gì title/slug with no FAQ H2” is evidence, not a verdict. Do not
  require FAQ on every genre, a question quota, or FAQPage schema.
- Inspect the rendered table of contents for length, nesting, and useful labels.
- Check long paragraphs, repeated headings, and dash/quote/list/conjunction-
  punctuation warnings reported by the analysis script.

## 8. SEO baseline

- Match primary and necessary secondary search intent without keyword stuffing.
- Verify title, description, canonical URL, slug stability, publish/update dates,
  author, language, and indexability.
- Validate contextual internal links and authoritative external sources. On a
  new live article in a topic cluster, related older live posts must link back
  in a contextual sentence. One-way outbound links that leave the new page as
  an inbound orphan are a finding. There is no mandatory link count; do not
  fail an unrelated live post for omitting the new URL.
- Ensure important information is present as text, not only in images.
- Verify structured data is valid and matches visible content.
- Confirm robots, CDN/WAF, canonical, sitemap, and snippet controls support the
  accepted publication goal.
- Do not add content or change dates solely to create an appearance of freshness.

## 9. AEO audit

Classify applicability as `HIGH`, `MEDIUM`, `LOW`, or `NOT_APPLICABLE` and give
the intent-based reason. AEO is usually high for definitions, explanations,
comparisons, instructions, troubleshooting, and genuine FAQs; it may be low for
narrative, portfolio, announcement, or opinion content.

When applicable, verify:

- each material reader question has one owning section;
- a direct and qualified answer or decision rule appears near that section's
  start, followed by evidence and nuance;
- extracted answers retain subject, scope, conditions, date, and version;
- entities and specialist terms are unambiguous;
- steps, lists, and tables reflect the natural information structure;
- the article remains coherent rather than becoming disconnected snippet bait;
- FAQ content exists for leftover genuine reader questions, not to repeat
  keywords or restate **Trả lời nhanh**;
- `nosnippet`, `data-nosnippet`, and `max-snippet` do not contradict the accepted
  answer-surface goal.

Do not require a special answer schema. Google chooses featured snippets
algorithmically, and ordinary publishers should not expect FAQ rich results.
Do not require FAQPage schema. Do not fail a useful non-explainer solely for
lacking a FAQ.

## 10. GEO audit

Classify applicability independently from AEO. GEO is usually high for
evidence-led informational or decision content likely to be retrieved and cited;
it may be low for personal, transactional, navigational, or intentionally
non-indexed pages.

Audit the pipeline as separate stages:

### Discovery and indexing

- Is the canonical page public, indexable, internally linked, and represented in
  the sitemap with truthful freshness metadata?
- Do `robots.txt`, CDN, and WAF controls allow the selected search crawlers?
- If ChatGPT Search is a goal, verify `OAI-SearchBot`; do not confuse it with the
  separate `GPTBot` training control.
- If Perplexity is a goal, verify `PerplexityBot` and current official IP ranges
  when WAF allowlisting is required.
- Do not require `llms.txt`, an AI text file, or special AI schema for Google AI
  features; Google explicitly says none is required.

### Retrieval relevance

- Does the page have clear topic focus, consistent entities, natural terminology,
  and coverage of material query subtopics?
- Is important content textually available and connected through useful internal
  links?
- Are dates and versions current without artificial freshness?

### Use, citation, and fidelity

- Are consequential claims precise enough to cite without losing essential
  qualifiers?
- Are primary or authoritative sources placed near supported claims?
- Are fact, analysis, estimate, and recommendation visibly distinct?
- Are quotations, statistics, and citations present because they help the
  reader, not because an experiment or vendor claimed they improve visibility?
- Are author identity, first-hand evidence, limitations, and uncertainty clear?
- Would extraction materially misrepresent the author or recommendation?

### Measurement and outcome

- Separate discovery, retrieval, citation, accurate representation, click, and
  conversion. Do not collapse them into “AI visibility.”
- For manual tests, record platform, date, locale, query set, paraphrases,
  repetitions, account/personalization state, and observed source links.
- Use Search Console/analytics, ChatGPT referral UTMs, and Bing AI Performance
  only within their documented coverage.
- Treat citation counts as citations, not ranking, authority, placement, traffic,
  or business value.
- Do not infer causality from a single prompt or before/after observation.

Evidence boundary: Google says its AI Search features need no special
optimization beyond existing foundations. The KDD 2024 GEO experiments found
domain-dependent effects in a controlled setting. A July 2026 preprint survey
reports that already-retrieved content can affect citation/use, but no reviewed
method shows a stable longitudinal cross-platform effect on organic discovery or
downstream behavior. Report these scopes whenever recommending a GEO tactic.

## 11. E-E-A-T and Trust

- **Experience:** verify real first-hand artifacts; reject generated anecdotes,
  tests, screenshots, results, or implied product use. If the brief said
  first-hand `yes`, check that only the supplied experience was woven in, at
  a claim it actually supports, and that minh họa is not labeled as lived.
  If the brief said `no` or the author never gave usable detail, first-hand
  prose is a Trust failure. Missing the first-hand ask on a new draft is
  not itself MAJOR; inventing experience is.
- **Expertise:** check technical depth, correctness, alternatives, and caveats
  against the audience promise.
- **Authoritativeness:** verify byline, author/About information, and source
  suitability without overstating credentials or consensus. Audit recorded
  roles against the current site’s identity file named in the project
  contract. If that file is missing, stop and ask rather than importing
  another site’s biography. Missing a required disclosure, upgrading a
  recorded role, or importing another site’s biography is a finding.
- **Trustworthiness:** verify material claims, dates, disclosures, limitations,
  corrections, privacy, safety, and higher-risk advice. Trust controls verdict.
  Using insider insight recorded in the site identity file while sounding
  unaffiliated is a Trust failure. Attributing one recorded product’s
  features or security claims to another product in that file, or inventing
  capabilities the file forbids inventing, is a finding.
- **Who/How/Why:** identify who is responsible, how evidence was produced when
  material, and why the page exists for the reader.

Do not score the four dimensions or require all of them equally.

## 12. Links, media, and accessibility

- Validate every destination and reject links to draft, deleted, redirected, or
  irrelevant pages unless the redirect is intentional.
- When visuals exist, require the private `VisualAssetManifest` and reproduce its validator result. Trace each initial brief to one completed asset, justified `no-visual` decision, or truthful unresolved `blocked` decision. A blocked decision stops publication readiness; never relabel it merely to make validation pass. Then trace each completed asset path to the actual file and rendered placement. Images generated or placed without a `blog-visuals` call are at least `REVISE`.
- Verify images orient, explain, compare, demonstrate, or summarize; remove decorative quota filler. Require a **minimum** of one image per 500–600 chữ (`min = round(words / 600)`; `target = max(min, round(words / 550))`; illustrated articles below 500 words still need the representative image). Extra explainers for hard passages are allowed and expected. Fail a long illustrated article that drops below the minimum without a recorded reason. Fail decoration added only to look busy. Do not fail a count above the minimum when each extra image has a reader job.
- Fail an image in `Trả lời nhanh` or before the sapo. The first image after the sapo, before the first H2, must be the article representative (`summarize` or `orient`). Fail a decorative hero, a later-H2 detail, or a second image in that slot. Further images belong after the H2 lead-in before its first H3, after an H3 opening answer, or after an H2 opening answer when that H2 has no H3. Fail an image immediately after an H2/H3 with no intro prose. When the confirmed audience is non-tech, fail an architecture dump in the representative slot. Caption and alt must follow the Voice card and Complete thoughts: finish the claim in the confirmed audience’s register, not a fragment that still needs the image to be understood.
- For terminology/system explainers, require the sketchnote drawing language, one article-wide hand-drawn `styleVariant` (`whiteboard-doodle`, `colorful-learning-poster`, or `conceptual-metaphor-sketch`), a catalog layout that fits the information, and the `imagegen` route after an Opus 5 prompt pass. Reject mixed variants in one article. A writing run that generated without listing the three variants, analyzing the article, and recommending one id is at least `MINOR` process drift; mixed looks remain `MAJOR`. Reject paper-cut, clay, liquid glass, isometric diorama, cinematic, and identical ribbon-banner composition across a set of explainers. Reject a hand-authored SVG of rounded boxes and labels as the explainer, including a `deterministic-svg` fallback used because Opus 5 or imagegen was missing; that is at least `MAJOR` and is `BLOCK` when it is the article representative.
- Check factual accuracy, provenance, mobile readability, contrast, file size,
  dimensions, path, caption, and informative alt text.
- Reject fabricated UI, people, logos, quotes, metrics, screenshots, or measured
  outcomes.
- Require verified source/data evidence for charts, source/ownership and capture date for screenshots, and deterministic topology/labels for technical diagrams. Generated raster cannot serve as verified evidence.
- Verify complex diagrams/charts have equivalent long-form text, not only short alt. Use empty alt only when a thumbnail is decorative or redundant with adjacent text.
- Verify homepage/social suitability separately: aspect, focal point, safe area, crop at 320/768/1280, light/dark context, declared dimensions, loading, and fallback when `ogImage` is absent.
- Compare the full private manifest with the sanitized review summary. Reject leaked prompts, secrets, private references, unpublished data, or absolute local paths in public artifacts.
- Check keyboard navigation, landmarks, heading semantics, tables, code blocks,
  and link text in the rendered page where relevant.

## 13. Technical and publication validation

- Validate frontmatter and content schema.
- Run the narrow content check, then type, lint, test, build, and focused browser
  checks when public or shared contracts changed.
- Verify route generation, canonical, metadata, Open Graph, article schema,
  sitemap, RSS, images, links, desktop/mobile, light/dark, and table of contents.
- Verify live content corresponds to the reviewed commit or branch.
- Do not equate a passing build, merge, or deployment with editorial approval.

## 14. Revision regression audit

Compare before and after:

- word count, paragraph length, headings, hierarchy, tables, lists, images,
  links, dash-punctuation counts, quote-punctuation counts, list-punctuation
  counts, sentence-punctuation counts, and terminology-gloss counts;
- sections, claims, sources, examples, and reader actions added or removed;
- useful nuance or caveats lost;
- unsupported claims strengthened;
- title/meta promise and intent alignment;
- scanability, narrative coherence, and time-to-answer;
- whether the added value justifies added reading and maintenance cost.

Do not assume newer, longer, more illustrated, or generated by a stronger model
means better.

## 15. Output ledger

Start with one verdict. List blockers and majors before strengths or minor
polish. Include:

```markdown
Verdict: PASS | REVISE | BLOCK

## Decision summary
## Brief and applicability
## Structural metrics and before/after delta
## Findings ordered by severity
## Claim audit ledger
## AEO/GEO and discovery audit
## Validation evidence
## Human evidence required
## Unresolved questions
```

Use `None` when the final three sections have no unresolved item.

## Source basis checked 2026-08-12

- Google AI features and website:
  https://developers.google.com/search/docs/appearance/ai-features
- Google featured snippets:
  https://developers.google.com/search/docs/appearance/featured-snippets
- Google people-first content:
  https://developers.google.com/search/docs/fundamentals/creating-helpful-content
- Google structured data:
  https://developers.google.com/search/docs/appearance/structured-data/intro-structured-data
- Google FAQ and HowTo changes:
  https://developers.google.com/search/blog/2023/08/howto-faq-changes
- OpenAI publisher guidance:
  https://help.openai.com/en/articles/12627856-publishers-and-developers-faq
- Perplexity crawler guidance:
  https://docs.perplexity.ai/docs/resources/perplexity-crawlers
- Bing AI Performance:
  https://blogs.bing.com/webmaster/February-2026/Introducing-AI-Performance-in-Bing-Webmaster-Tools-Public-Preview
- Bing sitemap and freshness guidance:
  https://blogs.bing.com/webmaster/July-2025/Keeping-Content-Discoverable-with-Sitemaps-in-AI-Powered-Search
- Aggarwal et al., GEO, KDD 2024:
  https://doi.org/10.1145/3637528.3671900
- *Ngữ pháp tiếng Việt*, Trung tâm KHXH&NV Quốc gia, Nxb Khoa học Xã hội, 2002,
  dấu chấm / hỏi / cảm / lửng / phẩy / chấm phẩy / hai chấm / ngang / ngoặc đơn /
  ngoặc kép:
  https://ngonngu.net/cv_daucau_khxh_02/91
  https://ngonngu.net/cv_daucau_khxh_03/92
  https://ngonngu.net/cv_daucau_khxh_04/93
- Từ điển tiếng Việt (Viện Ngôn ngữ học) distinction of dấu gạch ngang vs dấu
  gạch nối, as summarized in Tạp chí Giáo dục TP.HCM:
  https://giaoduc.edu.vn/phan-biet-dau-gach-ngang-va-gach-noi/
- Quyết định 1989/QĐ-BGDĐT (2018), compact dates with dấu gạch nối or dấu gạch
  xiên (`20-11-2017` or `20/11/2017`), one style per article.
- Nghị định 30/2020/NĐ-CP, Phụ lục II: viết hoa đầu câu hoàn chỉnh khi xuống
  dòng; official recipient lists use `-` with `;` then a final `.`. That
  end-mark pattern is not the default for this site's articles.
