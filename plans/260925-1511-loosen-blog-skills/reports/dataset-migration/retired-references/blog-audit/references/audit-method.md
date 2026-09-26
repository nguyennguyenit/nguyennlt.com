# Evidence-based editorial audit method

Use this checklist selectively but report every material finding. A checked box is not evidence; cite the artifact, line, rendered behavior, source, command, or comparison that supports the conclusion.

## 1. Inputs and independence

Obtain the candidate (or live URL), the brief card as recorded (audience, voice + xưng hô, funnel stage, why this article, running-example decision, first-hand decision, draft model), primary intent, promised outcome, non-goals, research packet and claim-to-source map, private `VisualAssetManifest` and assets when visuals exist, prior/live version when reviewing a revision, repository content schema and validation commands, topic risk, and AEO/GEO applicability.

- Load the site identity file named in `blog-write/references/project-contract.md`. If it is missing, or required fields are missing, **stop** and ask the user to declare them. Never reconstruct another site’s biography, and never assume `mình`–`bạn`.
- A skipped brief card leaves its pre-filled defaults as the accepted baseline. Take audience, voice, and funnel from that card, or from the site identity file and the article itself, and report drift; do not raise the missing confirmation itself. The exception is topic risk: a `YMYL` topic published without the owner's explicit reply to the risk line, or an unqualifiable YMYL topic (see `blog-write/references/editorial-method.md#topic-risk`), is a `BLOCKER`.
- Reconstruct recoverable context from the repository (instructions, content schema, templates, render code) before asking anything.
- Treat the brief, artifacts, repository contracts, and rendered page as evidence. Treat PR prose such as “easier to read,” “verified,” or “SEO improved” as a claim to reproduce.
- Do not prime an independent reviewer with suspected defects or a desired verdict. Supply raw artifacts and the accepted brief.

## 2. Severity model

Judge by **reader impact**, not by rule category.

- `BLOCKER`: materially false or unsafe claim, fabricated experience or evidence, deceptive authorship, unresolved YMYL or Trust failure.
- `MAJOR`: a hard-rule break; the reader is misled or lost on the primary intent (a clarity test fails on the main thread); a repeated lint pattern that makes the prose sound translated or generated.
- `MINOR`: a default deviation that still reads fine without a stated reason, an isolated lint leftover, local polish.

A default deviation with a stated reason is not a finding. Punctuation alone never `BLOCK`s. Repeated minor defects whose cumulative effect is material are not automatically minor.

## 3. Brief and reader outcome

Hard rules:

- The first body element after frontmatter is a `> **Trả lời nhanh:**` blockquote, before any paragraph, italic disclosure, H2, image, or video. It renders as the site’s left-accent quote, not a heading or a separate framed box, keeps the bold label on the same line as the first sentence, and answers the primary intent in 2–4 straight sentences: no humor replacing the answer, no greeting or profile intro, no outline dump. A missing or misplaced callout is `MAJOR` on a new draft or requested rewrite; on an existing live page, report it as the site’s current opening format rather than failing the page for it alone.
- Writing that lead as an H2/H3 (`## Trả lời nhanh`, `## Tóm tắt`, `## TL;DR`) is `MAJOR`: it is not a section and must not enter the table of contents. A second repeated summary later is a duplication finding.
- Title and description name the topic plainly; a punchline-only title that hides the topic is `MAJOR`. An exaggerated or shocking title, or one promising more than the body delivers, is `MAJOR`. The rendered `<title>`, visible H1, and `og:title` state the same promise; the description is unique to this page and a factual summary, not a keyword list. The 120/160-character caps are project limits, not Google's: do not cite them as a Google rule.
- The article delivers the title/description promise and the confirmed reader outcome (know, decide, execute, troubleshoot, navigate, transact). Every major section serves that outcome or a necessary secondary intent, and non-goals stay unexpanded. The reader would still find the page useful without search traffic.
- The **last H2** closes the confirmed funnel job: TOFU takeaway, MOFU criterion, BOFU decision. A FAQ H2 in that slot is `MAJOR` (the close is missing), and a next action buried in a prior H2 counts the same.
- Audience, voice, and funnel are the ones recorded: role, level, and context; pronoun pair, stance, register, and situation world; stage. Drift that teaches a different person, changes the stage the page serves, or switches to a second persona is `MAJOR`. Register problems (cold corporate tone, jargon-only passages for a non-tech audience, hard pitch on a TOFU page, employee theater) are findings at the severity of their reader impact. Do not assume `mình`–`bạn`.

Defaults (deviate with a stated reason):

- A sapo of 2–3 paragraphs after the callout and before the first H2 does three jobs: make the situation visible (hình dung), show the price of getting it wrong, and offer the contract to continue. See `blog-write/references/editorial-method.md#opening`. Judge it by reader effect: restating the callout, an H2 outline dump, an unlabeled hypothetical, example before picture, paragraphs that could swap order, or a close that leaves the reader nowhere to go is a finding. Do not fail a sapo for missing a particular phrase or a default ẩn dụ.
- On a terminology-heavy article where the brief card confirmed a running example, one scene travels through the callout, body, and captions so the reader keeps the same picture. See `blog-write/references/editorial-method.md#running-example`. A hop to a new unrelated story each H2 reads as a new article; a labeled minh họa is fine, and presenting it as first-hand is a Trust finding.
- Trust italics and a first figure after the sapo are allowed. If the brief card said first-hand `không`, do not require a public-docs disclaimer.

For a revision, distinguish easier to understand, easier to scan, shorter, and faster to read. Never treat them as synonyms.

## 4. Factual and source audit

Inventory every material:

- fact, number, date, quote, attribution, definition, and product capability;
- version-sensitive technical statement;
- causal claim, comparison premise, recommendation premise, and consensus claim;
- command, configuration, code sample, calculation, unit, and threshold;
- first-hand experience, test, benchmark, screenshot, or outcome.

For each item:

1. Open the cited source and confirm exact subject, wording, scope, conditions, date, and version.
2. Prefer official documentation, standards, original research, and original datasets. Use competitor pages for intent, not borrowed authority.
3. Confirm a secondary source has not strengthened or distorted the original.
4. Distinguish verified fact, author analysis, estimate, recommendation, and unresolved human evidence.
5. Recalculate arithmetic and safely run technical instructions when practical.
6. Correct, qualify, remove, or block unsupported material; never fill the gap with plausible generated detail.

Use a claim ledger with `verified`, `corrected`, `removed`, or `needs human evidence`. A relevant-looking URL alone is not `verified`.

A claim that answers a question with no confirmed answer yet (an unannounced release date, price, feature, or policy) is a Trust finding unless the article says it is unconfirmed and gives only what is known.

## 5. Clarity and logic

Run the four clarity tests from `blog-write/references/editorial-method.md#clarity-tests` and record their evidence:

1. **Retell.** Write the 3–5 step causal chain the reader should be able to retell. If it cannot be written from the article alone, name the paragraph where the chain breaks.
2. **Picture.** List each hard concept with the concrete scene or comparison that carries it, literal meaning before analogy. Name every concept with no picture and every analogy that replaces the truth instead of illustrating it; a childish voice that costs adult dignity is a finding.
3. **No drift.** Each later H2 answers the question the previous answer raised. Two H2s that read fine when swapped fail.
4. **No dangling thought.** Each passage makes clear what, how, and why it matters at the confirmed audience depth. Ambiguous `nó`, a cut cause, and an invite with no object fail.

Logic and completeness:

- Do definitions stay stable throughout the article, and does every conclusion follow from the stated evidence?
- Is each later H2 the next question from the previous answer? A draft whose H2s could swap fails the No drift test whatever the outline said, and a glossary H2 dropped between two questions is the same failure.
- When an H2 has H3s, does a grouping criterion hold the children together, or does an H3 restate its parent or wander into a second topic?
- Are necessary conditions presented as sufficient conditions? Are correlation, recommendation, and causal effect kept apart?
- Are absolutes and arbitrary thresholds presented as universal rules when they should be scoped?
- Are meaningful alternatives, exceptions, limitations, and trade-offs present? Does the article advocate minimal scope while silently making every layer mandatory?
- Do examples preserve the same actors, constraints, and failure conditions?
- Do the framework, checklist, FAQ, and close agree with the body, without the FAQ restating `Trả lời nhanh`?

## 6. Editorial quality and originality

- Voice, register, and depth fit the recorded audience through the body, captions, and alt text, not only the opening. A non-tech section finished with an SDK dump, or a practitioner section finished with a pep talk, is a voice/depth defect.
- Lead with the answer or practical payoff when the intent supports it. Keep one main idea per paragraph and explain necessary transitions.
- The sequence is original and reader-led, not copied from a competitor. Remove duplicated claims, generic summaries, inflated adjectives, AI clichés, fake certainty, and padded conclusions.
- The article adds value beyond its sources: analysis, criteria, examples, or experience that a summary of the top results or a generic model answer would not give. A page that mainly rewrites its sources is `MAJOR` even when every claim is cited. Ask whether the reader would need to search again for the core answer, and whether they would bookmark or send it to someone.
- `Vì sao bài này` holds: the page serves a reader who would want it arriving directly, not only a keyword, trend, or query variant. A page that duplicates the intent of a live article, or one in a series of near-identical query-variant pages, is at least `MAJOR`; a pattern of low-value pages made mainly for search traffic is scaled content abuse under Google's spam policies and is a `BLOCKER`.
- Define specialist terms on first use; keep one working term per concept. Look terms up in `data/editorial-terminology.json` with `node scripts/terminology.mjs search|packet|check`, and follow `blog-write/references/vietnamese-terminology.md` for a term the lexicon does not have. Do not grow word lists here.
- Terminology findings: translating a keep-English term throughout, a false friend in parentheses, mixed forms in one article, a repeated gloss after first use, quotes around a first-use term, or both forms stuffed into the title. A missing first-use Vietnamese gloss or English expansion for a beginner audience is usually `MINOR`; a repeated false-friend translation or mixed labels that would confuse the concept is `MAJOR`. Keeping a keep-English term untranslated is not a finding. Use analyzer and `terminology.mjs check` counts as evidence, not as a verdict; one first-use gloss is not a finding.
- Humor is qualitative and allowed: fail a joke that replaces `Trả lời nhanh` or makes light of unverified claims or the reader’s competence, not a page that is “not funny enough.” First-hand attribution and Trust checks live in §11.
- **Punctuation and list markers are lint.** Fix mechanical leftovers before audit; in audit, an isolated leftover is `MINOR`, a repeated pattern that makes the prose sound translated or generated is `MAJOR`, and punctuation alone never `BLOCK`s. The writer basics, replacement table, licensed uses, and examples live once in `blog-write/references/vietnamese-punctuation.md#lint-and-fix`; use `analyze-article.mjs` counts as evidence, not as a verdict.
- Compare target length with actual length and explain material deviation. Google does not prescribe a preferred word count; length is an editorial decision.

## 7. Structure and scanability

Hard: one H1; a logical H2/H3 hierarchy with no skipped levels; semantic headings rather than bold-only pseudo-headings; the `Trả lời nhanh` callout first; the last H2 closing the funnel job.

Defaults, judged by reader effect:

- A short bridge of 2–3 sentences under an H2 that has H3s, before the first H3, so the section has a stated job. Jumping H2 → H3 with no prose, or an H2/H3 that names a step then stops, is a finding when it blocks the section’s job.
- `## Câu hỏi thường gặp` before the close on a “là gì” / terminology / TOFU explainer when genuine leftover questions remain. Do not require FAQ on every genre, a question quota, or FAQPage schema.
- Each heading distinct and descriptive; a flat structure of many H2s with no H3 is a preference, not a defect.
- Tables compare repeated fields and stay readable on mobile. Lists carry genuinely parallel items instead of replacing an explanation.
- Long paragraphs, repeated headings, and a table of contents that is too long, too nested, or unhelpfully labelled are findings by reader effect.

## 8. SEO baseline

Technical checks and their Google sources live in `blog-write/references/search-publication.md#publication-checks`; audit against that list rather than a remembered one.

- Match primary and necessary secondary search intent without keyword stuffing.
- Verify title signals (§3), description, one consistent absolute HTTPS canonical across links, sitemap, and redirects, slug stability (a changed published URL needs a permanent redirect), author, language, and indexability.
- Dates: a labeled publication date is visible; an update date is visible as a date and appears only after a substantive change; both match `datePublished` / `dateModified` including timezone. Never a future date or the date of a described event. Do not add content or change dates solely to create an appearance of freshness.
- Validate contextual internal links and authoritative external sources. On a new live article in a topic cluster, related older live posts must link back in a contextual sentence; one-way outbound links that leave the new page an inbound orphan are a finding. There is no mandatory link count, and an unrelated live post is not failed for omitting the new URL.
- Ensure important information is present as text, not only in images.
- Verify structured data is valid and matches visible content: `BlogPosting` author name matches the byline, dates match, and `image` is a representative article image, not a logo or text card. Recommended properties are not eligibility gates.
- Confirm robots, CDN/WAF, canonical, sitemap (`lastmod` only on a significant change), and snippet controls support the accepted publication goal.

## 9. AEO audit

Classify applicability as `HIGH`, `MEDIUM`, `LOW`, or `NOT_APPLICABLE` with the intent-based reason. AEO is usually high for definitions, explanations, comparisons, instructions, troubleshooting, and genuine FAQs; it may be low for narrative, portfolio, announcement, or opinion content. When applicable, verify:

- each material reader question has one owning section, with a direct and qualified answer or decision rule near that section’s start, followed by evidence and nuance;
- extracted answers retain subject, scope, conditions, date, and version; entities and specialist terms are unambiguous;
- steps, lists, and tables reflect the natural information structure, and the article stays coherent instead of becoming disconnected snippet bait;
- FAQ content answers leftover genuine questions rather than repeating keywords or restating `Trả lời nhanh`;
- `nosnippet`, `data-nosnippet`, and `max-snippet` do not contradict the accepted answer-surface goal.

Do not require a special answer schema or FAQPage schema, and do not fail a useful non-explainer solely for lacking a FAQ. Google chooses featured snippets algorithmically, and Google no longer shows FAQ rich results (removed May 2026).

## 10. GEO audit

Classify applicability independently from AEO. GEO is usually high for evidence-led informational or decision content likely to be retrieved and cited; it may be low for personal, transactional, navigational, or intentionally non-indexed pages. Audit the pipeline as separate stages:

- **Discovery and indexing.** Is the canonical page public, indexable, internally linked, and in the sitemap with truthful freshness metadata? Do `robots.txt`, CDN, and WAF controls allow the selected search crawlers? For Google AI features, the page must be snippet-eligible and the site included in Search generative AI features in Search Console; record that setting when access exists, otherwise say it is unverified. Google's only AI Overviews and AI Mode controls are Googlebot access and preview controls; `Google-Extended` does not remove a page from them, so do not recommend it for that goal. Verify `OAI-SearchBot` for ChatGPT Search (not the separate `GPTBot` training control) and `PerplexityBot` plus current official IP ranges when WAF allowlisting is required. Do not require `llms.txt`, an AI text file, content chunking, or special AI schema.
- **Retrieval relevance.** Clear topic focus, consistent entities, natural terminology, and coverage of material query subtopics; important content textually available and connected through useful internal links; dates and versions current without artificial freshness.
- **Use, citation, and fidelity.** Consequential claims precise enough to cite without losing qualifiers; primary sources near supported claims; fact, analysis, estimate, and recommendation visibly distinct; quotations and statistics present because they help the reader, not because a vendor experiment claimed improved visibility; author identity, first-hand evidence, limitations, and uncertainty clear; extraction would not materially misrepresent the author.
- **Measurement and outcome.** Separate discovery, retrieval, citation, accurate representation, click, and conversion; do not collapse them into “AI visibility.” For manual tests, record platform, date, locale, query set, paraphrases, repetitions, account/personalization state, and observed source links. Treat citation counts as citations, not ranking, authority, placement, traffic, or business value, and never infer causality from a single prompt or before/after observation.

Evidence boundary: Google says optimizing for its AI Search features is still SEO and needs no special writing style, file, or markup beyond existing foundations. The KDD 2024 GEO experiments found domain-dependent effects in a controlled setting. A July 2026 preprint survey reports that already-retrieved content can affect citation/use, but no reviewed method shows a stable longitudinal cross-platform effect on organic discovery or downstream behavior. Report these scopes whenever recommending a GEO tactic.

## 11. E-E-A-T and Trust

- **Experience:** verify real first-hand artifacts; reject generated anecdotes, tests, screenshots, results, or implied product use. If the brief card said first-hand `có`, check that only the supplied experience was woven in, at a claim it actually supports, and that minh họa is not labelled as lived. Inventing experience is a Trust failure.
- **Expertise:** check technical depth, correctness, alternatives, and caveats against the audience promise.
- **Authoritativeness:** verify byline, author/About information, and source suitability without overstating credentials or consensus. Audit recorded roles against the current site identity file; if it is missing, stop and ask rather than importing another site’s biography. Missing a required disclosure, upgrading a recorded role, or importing another site’s biography is a finding.
- **Trustworthiness:** verify material claims, dates, disclosures, limitations, corrections, privacy, safety, and higher-risk advice. Trust controls the verdict. Using insider insight recorded in the identity file while sounding unaffiliated is a failure; attributing one recorded product’s features or security claims to another, or inventing capabilities the file forbids, is a finding.
- **Who/How/Why:** identify who is responsible, how evidence was produced when material, and why the page exists for the reader. An AI model shown as author, or a model presented as the source of first-hand experience, is a `BLOCKER`. When a reader would reasonably ask how the piece was made (for example an article about AI-assisted writing or a review of the tools that draft it), a missing link to the site's AI-process page named in `blog-write/references/project-contract.md` is `MINOR`. Do not require an AI label on every post.
- **Reviews:** an article that recommends or ranks products, tools, or services states its criteria, trade-offs, and evidence method. A "best" or "tested" claim without the author's genuine first-hand evidence is a Trust finding; a desk-researched comparison that implies testing is a `BLOCKER`.
- **Sponsorship:** a paid, sponsored, or affiliate relationship is disclosed near the top of the article, per the site's disclosure page. A missing disclosure is a `BLOCKER`.

Do not score the four dimensions or require all of them equally.

## 12. Links, media, and accessibility

- Validate every destination and reject links to draft, deleted, redirected, or irrelevant pages unless the redirect is intentional.
- Check rendered `rel` attributes: paid, sponsored, and affiliate links carry `rel="sponsored"` (or `nofollow`), user-generated links `rel="ugc"`, and ordinary editorial links no qualifier. A compensated followed link is `MAJOR`; blanket `nofollow` on editorial citations is `MINOR`.
- When visuals exist, require the private `VisualAssetManifest` and reproduce its validator result. Trace each initial brief to one completed asset, a justified `no-visual` decision, or a truthful unresolved `blocked` decision. A blocked decision stops publication readiness; never relabel it merely to make validation pass. Images generated or placed without a `blog-visuals` call are at least `REVISE`.
- Judge images by need, not by quota. A hard concept, mechanism, or comparison the reader cannot picture from the text, or a missing representative image after the sapo, is a finding unless a justified `no-visual` decision shows the text already carries the picture. A count below roughly one image per 600 words is at most `MINOR` unless the reader loses the thread. Extra explainers for hard passages are expected; decorative filler added to look busy is `MINOR` and should go.
- Confirm the production images reached the site owner in chat as visible images before this audit. A filename list, a path, or a PR link is not that review; return at least `REVISE` until the owner has seen them.
- The first image after the sapo should be the article representative (`summarize` or `orient`), and an image placed inside or before the `Trả lời nhanh` callout has no reader job yet. Treat a detail image in the representative slot, an image dropped between a heading and the sentences that explain it, or a caption that only works once the image is understood as `MINOR` unless the reader loses the thread, in which case it is `MAJOR`. Caption and alt follow the recorded voice and complete their own thought in the recorded audience’s register.
- Reject fabricated UI, people, logos, quotes, metrics, screenshots, or measured outcomes. Require verified source/data evidence for charts, source/ownership and capture date for screenshots, and deterministic topology and labels for technical diagrams; generated raster cannot serve as verified evidence.
- Check factual accuracy, provenance, mobile readability, contrast, file size, dimensions, path, caption, and informative alt text. Verify complex diagrams and charts have equivalent long-form text, not only short alt; use empty alt only when a thumbnail is decorative or redundant with adjacent text. Alt text stuffed with keywords is a finding.
- Article images render as HTML `<img>` with a real `src` (or a `<picture>` fallback), not CSS backgrounds; the first visible image is not lazy-loaded.
- Verify homepage/social suitability separately: aspect, focal point, safe area, crop at 320/768/1280, light/dark context, declared dimensions, loading, and the fallback when `ogImage` is absent.
- Compare the full private manifest with the sanitized review summary. Reject leaked prompts, secrets, private references, unpublished data, or absolute local paths in public artifacts.
- Style, route, prompt, and manifest-shape rules belong to `blog-visuals`; audit reports what the reader gets. Unreadable labels, a look that contradicts the recorded decision, or mixed drawing languages in one article are findings at the severity of their reader impact.
- Check keyboard navigation, landmarks, heading semantics, tables, code blocks, and link text in the rendered page where relevant.

## 13. Technical and publication validation

- Validate frontmatter and content schema.
- Confirm the draft still carries `draft: true` until this audit returns `PASS`. Only a `PASS` plus the owner’s approval and the owner’s merge makes it public; the audit never merges or deploys.
- Run the narrow content check, then type, lint, test, build, and focused browser checks when public or shared contracts changed.
- Verify route generation, canonical, metadata, Open Graph, article schema, sitemap, RSS, images, links, desktop/mobile, light/dark, and table of contents against `blog-write/references/search-publication.md#publication-checks`, including HTTP 200 over HTTPS and metadata present in the rendered HTML.
- Verify live content corresponds to the reviewed commit or branch.
- Do not equate a passing build, merge, or deployment with editorial approval.

## 14. Revision regression audit

Compare before and after:

- word count, paragraph length, headings, hierarchy, tables, lists, images, links, and the punctuation and terminology counts `analyze-article.mjs` reports;
- sections, claims, sources, examples, and reader actions added or removed;
- useful nuance or caveats lost, and unsupported claims strengthened;
- title/meta promise and intent alignment, scanability, narrative coherence, time-to-answer;
- whether the added value justifies the added reading and maintenance cost.

Do not assume newer, longer, more illustrated, or generated by a stronger model means better.

## 15. Output ledger

Start with one verdict. List blockers and majors before strengths or minor polish. Include:

```markdown
Verdict: PASS | REVISE | BLOCK

## Decision summary
## Brief and applicability
## Clarity: retell chain, concepts without a picture
## Structural metrics and before/after delta
## Findings ordered by severity
## Claim audit ledger
## AEO/GEO and discovery audit
## Validation evidence
## Human evidence required
## Unresolved questions
```

Use `None` when the final three sections have no unresolved item.

## Source basis checked 2026-09-26

- Google Search publication, monitoring, and deprecated features, with sources: `blog-write/references/search-publication.md`
- Google people-first content: https://developers.google.com/search/docs/fundamentals/creating-helpful-content
- Google generative AI optimization guide: https://developers.google.com/search/docs/fundamentals/ai-optimization-guide
- Google spam policies: https://developers.google.com/search/docs/essentials/spam-policies
- Google AI features and website: https://developers.google.com/search/docs/appearance/ai-features
- Google featured snippets: https://developers.google.com/search/docs/appearance/featured-snippets
- Google title links and snippets: https://developers.google.com/search/docs/appearance/title-link, https://developers.google.com/search/docs/appearance/snippet
- Google reviews guidance: https://developers.google.com/search/docs/specialty/ecommerce/write-high-quality-reviews
- Google qualify outbound links: https://developers.google.com/search/docs/crawling-indexing/qualify-outbound-links
- Google structured data: https://developers.google.com/search/docs/appearance/structured-data/intro-structured-data
- Google FAQ and HowTo changes: https://developers.google.com/search/blog/2023/08/howto-faq-changes and https://developers.google.com/search/updates (FAQ rich result removed May 2026)
- OpenAI publisher guidance: https://help.openai.com/en/articles/12627856-publishers-and-developers-faq
- Perplexity crawler guidance: https://docs.perplexity.ai/docs/resources/perplexity-crawlers
- Bing AI Performance: https://blogs.bing.com/webmaster/February-2026/Introducing-AI-Performance-in-Bing-Webmaster-Tools-Public-Preview
- Bing sitemap and freshness guidance: https://blogs.bing.com/webmaster/July-2025/Keeping-Content-Discoverable-with-Sitemaps-in-AI-Powered-Search
- Aggarwal et al., GEO, KDD 2024: https://doi.org/10.1145/3637528.3671900
- Vietnamese punctuation basis (dấu câu, gạch ngang vs gạch nối, compact dates, list end-marks): recorded in `blog-write/references/vietnamese-punctuation.md`, which owns those rules.
