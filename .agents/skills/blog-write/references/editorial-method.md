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

## Audience and voice

Audience is user-owned. Voice is agent-owned.

### Audience

Do not silently infer a persona from the keyword. If the user already named
who the article is for (role, level, context), lock that and do not re-ask.
Otherwise ask **once**, in Vietnamese, **before SERP research**:

> Bài này viết cho ai? Gồm vai trò, mức (mới bắt đầu / đang làm nghề /
> quyết định), và ngữ cảnh (SME, freelancer, in-house SEO, …).

That question is material. Do not proceed to the 10-result matrix until they
answer or skip. If they skip, lock the site default from `src/lib/authors.ts`
(Vietnamese practitioners in AI / SEO / Digital Marketing for SME) and state
that assumption in the Research checkpoint.

Record:

- **Who:** role and context;
- **Level:** beginner, practitioner, or decision-maker;
- **Job-to-be-done:** what they should know, decide, or complete.

Do not ask them to pick a voice, tone, or writing style.

### Voice card

After audience is known, **propose** a Voice card. Show it at the Research
checkpoint. Lock it into the writing packet. Proceed unless they override.
Do not interview them about register, pronouns, or humor.

Start from the standing author identity in `project-contract.md` /
`src/lib/authors.ts`, then adjust depth and example-world to the named
audience. The author stance does not change when the reader works in-house:
Nguyên remains a solo-builder looking in.

Voice card fields:

- **Stance:** solo-builder / freelancer; first-person `mình`; not an employee.
- **Address:** `bạn` for the reader.
- **Register:** spoken Vietnamese, explanatory, nghề-talk. Dry humor only when
  it makes a distinction specific. No slogans, no hype `!`, no brand CTA.
- **Depth:** match the named audience. Beginner: gloss specialist terms on
  first use. Practitioner: keep working terms, gloss only the unfamiliar.
  Decision-maker: criteria and trade-offs before mechanism.
- **Situation world:** examples live in the reader’s context. Do not put
  Nguyên in a fake office (`Sếp hỏi giữa buổi họp`, `công ty mình`, `đội nền
  tảng của công ty`).
- **Forbidden:** invented experience, client-volume claims, inspirational
  filler, a second author persona.

YMYL or high-impact topics: cooler register, more qualification, less humor.

Write the callout, sapo, body, captions, and alt text in this Voice card. A
user override replaces the proposal; do not silently revert it.

## Originality

- Write for the locked audience in the Voice card, in plain, direct Vietnamese.
- Lead with the answer or practical payoff.
- Prefer specific examples and decision criteria over generic motivation.
- Do not mimic a competitor’s sequence merely because it ranks.
- Do not manufacture Nguyên’s opinions or lived experience. Request the missing input or keep the passage neutral and evidence-based.
- Remove AI clichés, repetitive summaries, inflated adjectives, fake certainty, and keyword stuffing.
- Punctuate in Vietnamese. Do not use the English em dash (`—`) or a single dash as a dramatic pause, fake colon, or comma substitute. Prefer a new sentence, dấu phẩy, dấu hai chấm, dấu chấm phẩy, or dấu ngoặc đơn. Keep dấu gạch ngang (`–`) for linked names, ranges, or a rare enclosed aside; keep dấu gạch nối (`-`) unspaced in loanwords, compact dates, and Markdown lists. Use dấu ngoặc kép only for verbatim speech or sourced wording, a work title, or a rare distanced term; do not quote ordinary terms for emphasis. Write gạch đầu dòng as Markdown `- `, never `•`; capitalize the first letter of every item (`- Xin chào`, not `- xin chào`); keep list items parallel and punctuate fragments and sentences as two separate list types. Use `;` for parallel clauses, `?` for real questions, `!` rarely, and `…` only for unfinished enumeration or omitted quoted matter. Use `/` for short alternatives, combination, compact dates, fractions, verse-line breaks, and technical paths. Follow [vietnamese-punctuation.md](vietnamese-punctuation.md).
- Keep one working term per concept. Look up decided terms with `node scripts/terminology.mjs search` or `packet`; do not grow word lists in this file. Classify unmatched terms with [vietnamese-terminology.md](vietnamese-terminology.md), then add them to `data/editorial-terminology.json`. Abbreviations expand their English meaning once (`SaaS (Software as a Service)`), then stay short.
- Make limitations and uncertainty visible where they affect a decision.

## Outline quality gate

Accept an outline only when:

- the first body element is `> **Trả lời nhanh:**` followed by 2–4 sentences
  that satisfy the primary intent;
- exactly two sapo paragraphs follow, each 2–3 sentences, then the first H2;
  paragraph 1 is stakes or scene, paragraph 2 names the next questions;
  no third sapo paragraph, no brand-CTA “cùng tìm hiểu… nhé”, no “trong bài
  này bạn sẽ”;
- that lead is the site’s left-accent blockquote, never an H2/H3 (`## Câu trả
  lời ngắn`, `## Tóm tắt`, `## Trả lời nhanh`, `## TL;DR`) and never a TOC
  entry;
- that callout is not duplicated later with the same text;
- each H2 answers a distinct reader question;
- when an H2 has H3 children, one 2–3 sentence bridge sits under the H2
  before the first H3 (orientation, not a brand CTA and not a jump to H3);
- prerequisites precede advanced steps;
- comparisons use explicit criteria;
- evidence is mapped to claims;
- the differentiator is visible in the structure;
- no section exists solely to repeat the keyword;
- the ending gives a useful next action rather than restating the article.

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
