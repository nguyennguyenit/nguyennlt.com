---
name: nguyennlt-seo-blog
description: Research, write, review, and publish Vietnamese SEO, AEO, and GEO-aware blog articles for NguyenNLT at nguyennlt.com from a keyword or topic. Use for search-intent and answer/generative-discovery planning, analysis of the 10 strongest relevant organic results, evidence-backed outlines and drafts, contextual linking, editorial images, independent content audit, Astro validation, Draft PR previews, human approval, and post-publication verification.
---

# SEO Blog Workflow for NguyenNLT

Produce a useful, original article whose structure follows reader intent rather than keyword density. Keep Nguyên NLT responsible for final editorial approval and merge.

Split responsibilities strictly: the primary agent owns the brief, web research, source verification, outline, repository context, and final audit; Claude Opus 5 writes the complete article draft from the primary agent’s research packet.

Read [references/project-contract.md](references/project-contract.md) before modifying the repository. Read [references/editorial-method.md](references/editorial-method.md) before SERP research or drafting. Read [references/answer-generative-discovery.md](references/answer-generative-discovery.md) whenever AEO, GEO, AI search, answer surfaces, or generative citations are in scope.

## Operating rules

- Work in `/Users/plateau/Project/nguyennlt.com` unless the user supplies another checkout.
- Browse the current web for every SERP, factual, product, statistic, or recommendation claim. Record the research date, query, locale, and any result-access limitations.
- Treat “top 10” as 10 distinct, relevant organic pages surfaced for the target intent, not as a permanent ranking claim. Exclude ads and obvious duplicates. Explain substitutions.
- Use competitor pages to understand intent, coverage, and gaps. Never copy their language, examples, tables, or outline mechanically.
- Verify important claims with primary or authoritative sources. Never invent personal experience, client outcomes, quotes, tests, screenshots, or performance data.
- Apply E-E-A-T as an evidence-based quality framework, not as a score, keyword tactic, or standalone ranking factor. Prioritize Trust, scale scrutiny for YMYL or otherwise high-impact topics, and never fabricate experience, credentials, reputation, or authority.
- Keep research with the primary agent. Do not ask Opus 5 to replace SERP analysis, browse for sources, or establish unverified facts.
- Preserve unrelated user changes. Do not commit secrets or modify site infrastructure unless separately authorized.
- Keep the article `draft: true` during research and drafting. Change it to `draft: false` only when it is ready for a human preview.
- Before drafting the article, use Claude CLI outside the sandbox with Opus 5. Do not substitute another model or have the primary agent write the initial full draft.
- Before generating any editorial image, use Claude CLI outside the sandbox with Opus 5 to produce the final image-generation prompt. Do not substitute another model or write the final prompt without this pass.
- Never merge a PR or deploy production. Nguyên NLT approves and merges. After merge, verify deployment and the live URL.

## Workflow

### 1. Establish the brief

Capture or infer:

- seed keyword or topic;
- intended Vietnamese audience and their level;
- business goal and funnel stage;
- language, category, and desired depth;
- known first-hand evidence Nguyên NLT can legitimately add;
- topic risk, including whether it is YMYL or could materially affect health, finances, safety, or well-being;
- relevant author expertise, experience, disclosures, and existing author/About pages that can be verified in the repository.
- AEO and GEO applicability (`HIGH`, `MEDIUM`, `LOW`, or `NOT_APPLICABLE`) with a reason and the intended human outcome after discovery.

Ask only when a missing answer materially changes the article. Otherwise state assumptions and proceed. Derive a primary keyword, supporting queries, entities, and reader questions without promising search volume unless reliable data is available.

### 2. Discover search intent and analyze 10 results

Search from a Vietnamese-user perspective and inspect the pages themselves, not only snippets. Use query variants when one SERP does not yield 10 comparable pages.

For each page record: title, URL, page type, likely audience, intent served, major sections, distinctive evidence or utility, freshness, trust signals, and an actionable weakness or gap. Separate observations from inference.

Synthesize:

- primary and secondary intent;
- dominant content type and format;
- reader job-to-be-done and expected answer depth;
- recurring questions, entities, examples, and decision criteria;
- freshness requirements and risks;
- gaps nguyennlt.com can fill with clearer Vietnamese context, original reasoning, practical steps, or better evidence.
- material answer questions, likely query fan-out subtopics, and discovery/citation opportunities when AEO or GEO is applicable; treat these as intent evidence, not a fixed engine recipe.

Show the synthesis and compact 10-page matrix to the user. Continue to the outline unless a material intent conflict requires a decision.

### 3. Build the outline

Create one H1 and a logical H2/H3 hierarchy that answers the primary intent early. Include only sections that help the reader complete the job. Add a proposed title, slug, meta description, category, tags, target internal links, evidence needed, and image brief. Plan approximately one editorial image for every 500–600 words and identify the section-level purpose of each image; an article of about 3,000 words should normally include about five images.

Prepare a self-contained writing packet for Opus 5 containing the audience, intent, differentiator, approved metadata, target length, full outline, verified research synthesis, claim-to-source URL mapping, allowed internal links, image placements, live frontmatter requirements, Vietnamese editorial style, and every factual or first-hand constraint. Include the AEO/GEO applicability decision, the questions that need direct answers, the claims that must retain subject/scope/date/version when quoted out of context, and the intended reader outcome after discovery. Do not pass unsupported competitor claims as facts.

Add an E-E-A-T evidence map to the packet:

- **Experience:** identify only genuine first-hand observations, artifacts, tests, or examples supplied by Nguyên NLT; mark missing experience rather than simulating it.
- **Expertise:** map the concepts, methods, caveats, and current authoritative sources needed to explain the topic accurately at the promised depth.
- **Authoritativeness:** use accurate bylines, existing author/About information, appropriate primary citations, and relevant reputation evidence without making unsupported authority claims.
- **Trustworthiness:** make sourcing, dates, limitations, uncertainty, conflicts of interest, affiliate or commercial relationships, and correction-sensitive claims transparent. Treat Trust as the controlling requirement.

Define the content’s **Who, How, and Why**: who created or reviewed it, how its evidence or first-hand material was produced when that context helps readers, and why the page exists for the reader. Use only repository-verified identity and biography details. Do not invent credentials or add process disclosures unsupported by the actual workflow.

Make the differentiator explicit. Flag any section that needs Nguyên NLT’s real experience as `[CẦN NGUYÊN NLT BỔ SUNG]`; do not simulate it.

### 4. Draft the article

Invoke Claude CLI from an unsandboxed execution context with `claude -p --model opus --effort high --tools "" --no-session-persistence`, passing the complete writing packet through stdin. Require the `opus` alias to resolve to Opus 5. Ask Opus 5 to return only the complete publication-format Markdown article, including valid frontmatter with `draft: true`, source links beside supported claims, and explicit `[CẦN NGUYÊN NLT BỔ SUNG]` markers wherever first-hand evidence is missing.

Save the returned Opus 5 draft under `src/content/blog/<category>/YYYY-MM-DD-<slug>.md` using the live schema. Do not silently replace it with a primary-agent-written draft. If Claude CLI, unsandboxed execution, authentication, or Opus 5 is unavailable, stop drafting and report the blocker instead of falling back to another model.

Instruct Opus 5 to write natural Vietnamese with concise paragraphs, concrete examples, descriptive headings, and direct answers. Define specialist terms when first used. Use the keyword only where natural. Add tables, steps, FAQs, or checklists only when they improve comprehension.

Require Opus 5 to link claims close to their evidence, paraphrase sources, respect copyright, and distinguish sourced facts from analysis. Do not pad word count or add generic conclusions.

Require Opus 5 to follow the E-E-A-T evidence map, represent Nguyên NLT’s role and experience exactly, expose meaningful limitations or uncertainty, and optimize for reader usefulness rather than signals that merely imitate authority.

When AEO applies, require a direct qualified answer near the start of each owning section without turning the draft into disconnected snippet bait. When GEO applies, require consistent entities, important information in text, precise claim-sized passages, and authoritative sources beside consequential claims. Never add FAQ, schema, citations, quotations, statistics, or repetitive entities solely to manipulate answer or generative engines.

### 5. Add links deliberately

Inventory the current non-draft blog posts, pillar pages, and durable site pages before inserting internal links. Validate every route in the live repository.

- Add contextual internal links only where they advance the reader’s next question.
- Prefer specific, natural anchors; avoid repeated exact-match anchors.
- Do not link to draft, fixture, deleted, redirected, or nonexistent pages.
- Link externally to primary sources, official documentation, original research, or clearly authoritative references.
- Do not add a competitor link merely because it ranked. Link it only when it is the proper source for a claim.
- Reopen time-sensitive sources immediately before final review.

There is no mandatory link count. Report when the site lacks a genuinely relevant internal destination rather than forcing one.

### 6. Create editorial images

Write a visual brief tied to a section’s explanatory need. Before calling the installed image-generation capability, invoke Claude CLI from an unsandboxed execution context with `claude -p --model opus --effort high --tools "" --no-session-persistence "<visual brief and constraints>"`. Require the `opus` alias to resolve to Opus 5 and ask it to return only a production-ready image prompt. Include the article topic, target section, explanatory goal, desired composition and style, aspect ratio, brand context, factual constraints, and prohibited fabrications in the request. Use the returned prompt as the input to image generation, then inspect the result. Prefer original diagrams or restrained conceptual visuals; avoid decorative filler.

- Maintain a target density of approximately one editorial image per 500–600 words across the article. For an article of about 3,000 words, create and place about five images, distributed near the sections they support rather than grouped together.
- Ensure every final image prompt comes from the Opus 5 CLI pass. If the CLI, unsandboxed execution, authentication, or Opus 5 is unavailable, stop image generation and report the blocker; do not fall back to another model or a self-authored final prompt.
- Never fabricate screenshots, analytics, interfaces, people, logos, quotes, or measured results.
- Store optimized assets under `public/images/blog/<slug>/` with descriptive kebab-case names.
- Prefer WebP, appropriate dimensions, stripped metadata, and useful Vietnamese alt text.
- Reference the image from Markdown. Set `ogImage` only when the asset is suitable for social sharing; otherwise retain the site’s generated OG fallback.
- Record generation provenance and the final alt text in the PR body.

If image generation is unavailable or unsuitable, stop that portion and request an asset or approval for a text/diagram alternative. Do not substitute a misleading stock-style image.

### 7. Audit and prepare the preview

Return control to the primary agent after Opus 5 finishes the draft. The primary agent must perform the final audit independently and must not delegate it back to Opus 5 or treat the draft’s citations as proof by themselves.

Invoke the installed `nguyennlt-editorial-audit` skill as the publication quality gate. Give it the raw candidate, brief, research packet, source map, and prior/live version when revising an existing article. Do not prime it with the PR's claimed improvements or prior pass result. Keep `draft: true` until the audit returns `PASS`; apply `REVISE` findings and rerun the affected audit layers, and stop on `BLOCK` until the blocking evidence is resolved.

Audit content correctness before editorial or SEO polish:

- Inventory every material factual claim, number, date, quote, attribution, product capability, version-sensitive statement, recommendation premise, and causal claim.
- Reopen the cited source and confirm it supports the exact wording, scope, subject, conditions, and timeframe used in the article. Prefer primary or authoritative evidence; a relevant-looking URL is not sufficient.
- Compare the draft with the original research notes and claim-to-source mapping. Detect contradictions, overgeneralization, missing qualifiers, obsolete information, mistranslation, invented examples, and facts introduced by Opus 5 that were absent from the research packet.
- Recalculate arithmetic, percentages, units, and comparisons. For technical instructions, commands, configuration, or code, verify against current official documentation and run a safe focused check when practical.
- Distinguish verified fact from analysis, opinion, estimate, and recommendation. Rewrite or label each category clearly so inference is not presented as sourced fact.
- Correct claims when authoritative evidence supports a precise correction. Remove or qualify unsupported claims. Preserve or add `[CẦN NGUYÊN NLT BỔ SUNG]` when validity depends on Nguyên NLT’s first-hand evidence.

Record a compact audit ledger with the claim or section, source, status (`verified`, `corrected`, `removed`, or `needs human evidence`), and action taken. Keep `draft: true` while any material claim remains unresolved.

After correctness passes, confirm the draft satisfies search intent and the approved outline. Check title/meta length, heading hierarchy, slug, frontmatter, Vietnamese clarity, link destinations, alt text, dates, image density, and accidental competitor imitation.

Confirm the AEO/GEO applicability decisions still fit the finished article. Audit the applicable actions from `references/answer-generative-discovery.md`, crawler and preview controls, structured-data fidelity, and measurement plan. Do not fail a useful page merely because an engine did not select it, and do not claim compliance with a universal AEO/GEO standard.

Audit E-E-A-T with evidence rather than assigning a numeric score:

- **Experience:** confirm every first-hand statement is attributable to real material from Nguyên NLT and that no generated anecdote, test, screenshot, outcome, or implied product use remains.
- **Expertise:** confirm the reasoning is technically correct, sufficiently deep for the audience, current, scoped, and explicit about important limitations or alternatives.
- **Authoritativeness:** confirm byline and author/About links use real repository data, citations are appropriate to the topic, and neither the article nor metadata overstates credentials, recognition, or consensus.
- **Trustworthiness:** confirm each material claim is verifiable, sources are visible and accurately represented, dates and disclosures are clear, advice cannot reasonably mislead the reader, and higher-risk or YMYL claims receive stronger authoritative support. Trust overrides the other dimensions.
- **Who, How, Why:** confirm readers can understand who is responsible, how evidence or experience was obtained when material, and that the article’s primary purpose is to help the intended audience rather than manipulate rankings.

Do not force all four dimensions equally when the topic does not require them. Keep `draft: true` for any material Trust failure, fabricated or unverifiable experience, misleading authorship, missing high-risk qualification, or unresolved YMYL claim.

Change `draft` to `false` only when the article is a publication candidate. Run the narrow content checks, then the repository’s current type, test, build, and relevant browser checks. Inspect the rendered article on desktop and mobile, including light/dark themes, table of contents, images, OG output, and broken links.

Create a focused `post/<slug>` branch and Draft PR when GitHub access is available. The PR body must contain:

- keyword, intent, audience, and differentiator;
- concise research summary and source list;
- content-correctness audit summary and every unresolved claim;
- E-E-A-T evidence summary, including Who/How/Why and any unresolved Trust or YMYL issue;
- AEO/GEO applicability, actions taken, crawler/preview-control findings, and measurement limits;
- factual or first-hand items needing human attention;
- internal/external link summary;
- image provenance and alt text;
- commands run and results;
- preview URL or an explicit statement that no remote preview exists;
- production URL expected after merge.

Do not claim that Cloudflare created a preview unless a live check succeeds. If the repository lacks a PR-preview workflow, provide verified local preview evidence or ask for explicit authorization before creating any temporary remote deployment.

### 8. Request human approval

Stop before merge. Give Nguyên NLT the Draft PR/preview and a short checklist covering facts, personal voice, search intent, links, visuals, and title/meta. Request an explicit approve/revise decision.

Apply requested revisions, rerun affected checks, and return the updated preview. Approval does not authorize the agent to merge: ask Nguyên NLT to merge the PR.

### 9. Verify publication

After the user confirms the merge, monitor the repository’s production workflow. Verify the final URL returns successfully and check canonical URL, title, description, indexability, article schema, image loading, sitemap/RSS inclusion, internal links, and the latest deployment/smoke result.

Report one of: `LIVE AND VERIFIED`, `MERGED, DEPLOYMENT PENDING`, or `BLOCKED`, with evidence. Never hide a CI, deployment, DNS, indexing, or route failure. Search-engine indexing is asynchronous; do not promise a ranking or indexing time.

## Output checkpoints

Keep each handoff compact:

1. **Research:** intent synthesis, 10-page matrix, content gap.
2. **Outline:** proposed metadata, hierarchy, evidence, links, image brief.
3. **Review candidate:** changed files, validation results, preview, approval checklist.
4. **Publication:** merge/deployment/live verification status.

Honor a narrower user request such as research-only, outline-only, or draft-only and stop at that checkpoint.
