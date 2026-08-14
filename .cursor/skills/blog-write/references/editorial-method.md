# Editorial and SERP method

Read [answer-generative-discovery.md](answer-generative-discovery.md) when the
article may serve answer surfaces or generative search. Apply its evidence
boundary and applicability decision before adding AEO or GEO actions.

## Search-intent model

Classify intent along several dimensions instead of choosing one label:

- **Goal:** learn, compare, choose, execute, troubleshoot, navigate, or transact.
- **Expected content:** guide, definition, list, comparison, tool, template, case study, news, or product page.
- **Audience state:** beginner, practitioner, decision-maker; awareness, consideration, or action.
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

## Evidence hierarchy

Prefer sources in this order when appropriate:

1. official documentation, standards, laws, specifications, or first-party announcements;
2. original research, datasets, and peer-reviewed papers;
3. reputable expert analysis with disclosed methods;
4. high-quality secondary explanations;
5. competitor/editorial pages for intent and structure only.

Use current sources for volatile topics. Cross-check consequential claims. Avoid statistics whose original methodology cannot be found.

## Originality and voice

House voice (address, manner, humour, ending CTA) is **site-specific**. Read the current site’s identity source (`src/content/pages/author-identity.yaml` on this site, `voice` plus `manner`). If that source is missing or this skill is used on another site, ask the user for writing voice and record it in that site’s identity file before drafting. Do not reuse another site’s voice. Internal-link count and the scan-then-choose method belong to this skill, not to the site voice file.

Craft rules below still apply: evidence, originality, punctuation, and terminology. They are not a substitute for the site voice file.

- Write in the current site’s recorded voice. Do not invent a house style.
- Prefer specific examples and decision criteria over generic motivation.
- Do not mimic a competitor’s sequence merely because it ranks.
- Do not manufacture the site author’s opinions or lived experience. Request the missing input or keep the passage neutral and evidence-based. Biography and profile copy come from the current site’s identity source (`src/content/pages/author-identity.yaml` on this site). If that source is missing, ask the user and record it there. Do not reuse another site’s bio, and do not paste profile intro copy as an article lede.
- When the topic is GoClaw, represent Nguyên as a contributor **trong team leader của GoClaw**, disclose that relationship, and follow the exact wording in [project-contract.md](project-contract.md). Do not omit it to sound independent, and do not upgrade it to owner or official spokesperson. If commercial/enterprise use is in scope, name **Dewee** as the commercial edition of GoClaw, with more features and better security than the public project, and link [https://dewee.sh/](https://dewee.sh/). Do not treat Dewee and the public repo as the same product, and do not invent Dewee’s feature or security list.
- Remove AI clichés, repetitive summaries, inflated adjectives, fake certainty, and keyword stuffing.
- Punctuate in Vietnamese. Do not use the English em dash (`—`) or a single dash as a dramatic pause, fake colon, or comma substitute. Prefer a new sentence, dấu phẩy, dấu hai chấm, dấu chấm phẩy, or dấu ngoặc đơn. Keep dấu gạch ngang (`–`) for linked names, ranges, or a rare enclosed aside; keep dấu gạch nối (`-`) unspaced in loanwords, compact dates, and Markdown lists. Use dấu ngoặc kép only for verbatim speech or sourced wording, a work title, or a rare distanced term; do not quote ordinary terms for emphasis. Write gạch đầu dòng as Markdown `- `, never `•`; capitalize the first letter of every item (`- Xin chào`, not `- xin chào`); keep list items parallel and punctuate fragments and sentences as two separate list types. Use `;` for parallel clauses, `?` for real questions, `!` rarely, and `…` only for unfinished enumeration or omitted quoted matter. Use `/` for short alternatives, combination, compact dates, fractions, verse-line breaks, and technical paths. Follow [vietnamese-punctuation.md](vietnamese-punctuation.md).
- Keep one working term per concept. Look up decided terms with `node scripts/terminology.mjs search` or `packet`; do not grow word lists in this file. Classify unmatched terms with [vietnamese-terminology.md](vietnamese-terminology.md), then add them to `data/editorial-terminology.json`. Abbreviations expand their English meaning once (`SaaS (Software as a Service)`), then stay short.
- Make limitations and uncertainty visible where they affect a decision.

## Outline quality gate

Accept an outline only when:

- the opening satisfies the primary intent quickly;
- each H2 answers a distinct reader question;
- prerequisites precede advanced steps;
- comparisons use explicit criteria;
- evidence is mapped to claims;
- the differentiator is visible in the structure;
- no section exists solely to repeat the keyword;
- the ending follows the site voice file (on this site: CTA to read more live articles) rather than restating the article.

When AEO is applicable, map each material question to one owning section and
place a direct, qualified answer near its start. When GEO is applicable, map
discovery, retrieval, claim-level evidence, fidelity, and the desired downstream
reader outcome. Do not add FAQ, citations, statistics, or repeated entities only
to imitate answer-engine or generative-engine signals.

## Linking quality gate

For each link, ask:

- Does the destination substantiate a claim or help the reader continue?
- Is it the most authoritative practical source available?
- Does the anchor describe the destination without manipulation?
- Is the destination live, canonical, and suitable for the intended audience?
- Is the claim still accurate as of the final review?

Keep research-source records in the PR body even when not every analyzed competitor becomes a public link.

After inventorying live non-draft posts and pillars, include **3–5 internal links** that each survive the questions above. Do not pad to 3 with a weak destination. Report a shortfall instead.

## Image quality gate

Every image must have a job: orient, explain, compare, demonstrate, or summarize. The initial outline owns the reader need, section, evidence, and prohibited fabrications; `blog-visuals` owns necessity, route, style, production, inspection, accessibility, provenance, and the completed manifest. Require:

- readable content at article width and on mobile;
- for terminology/system explainers: `explainer-sketchnote` drawing language and a layout from the visual skill catalog that matches the information type (compare, steps, two-band, taxonomy, …); do not clone one ribbon-banner template across every image;
- no paper-cut, clay, liquid glass, isometric diorama, or cinematic treatment when the image must explain terms;
- accurate Vietnamese text, or no embedded text when generation quality is uncertain; short factual labels are allowed on sketchnote explainers;
- sufficient contrast in light and dark page contexts;
- no trademark confusion or false implication of endorsement;
- no fabricated UI, evidence, performance data, pie-as-score, or personal scene;
- concise alt text describing information, not visual decoration.

There is no minimum image count, density, or style count. If a candidate adds no editorial value, record `no visual needed`, retain the site fallback, and state why. For complete illustrated-article requests, do not skip the visual decision or call a raster generator directly; pass the initial `VisualBrief` collection through the visual skill once, then pass its completed private manifest to the independent editorial audit.
