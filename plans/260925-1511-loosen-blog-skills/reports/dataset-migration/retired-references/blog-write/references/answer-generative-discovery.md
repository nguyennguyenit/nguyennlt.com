# Answer and generative discovery method

Use this reference when planning, drafting, auditing, or measuring content for
answer surfaces (AEO) or generative search and citations (GEO). Research checked
2026-09-26. Reopen official sources before making time-sensitive claims.

## Evidence boundary

AEO and GEO are working labels, not universal conformance standards. Do not
promise a featured snippet, an AI citation, ranking, traffic, or a stable effect
across engines.

Treat the evidence in this order:

1. Official engine documentation controls crawler, indexing, preview, schema,
   and measurement claims for that engine.
2. Peer-reviewed research can support findings only within its experimental
   design. The KDD 2024 GEO paper tested content-presentation interventions and
   found domain-dependent effects; it does not establish a universal recipe.
3. Recent surveys and preprints can expose limitations and research gaps, but
   label them as provisional. A 2026 critical survey found no reviewed technique
   with a stable longitudinal, cross-platform causal effect on organic
   discoverability or downstream behavior.
4. Editorial heuristics remain hypotheses until measured on the target site.

## Verified platform facts

- Google says optimizing for its generative AI search is still SEO: AEO and
  GEO are not a separate discipline for Google Search. AI Overviews and AI Mode
  use the existing Search foundation (retrieval plus query fan-out).
- Google eligibility: the page is indexed and eligible to show with a snippet,
  and the site is included in Search generative AI features in Search Console.
  No special AI file, markup, schema, or Markdown copy is involved; Google Search
  ignores `llms.txt`. Controls are Googlebot access plus `nosnippet`,
  `data-nosnippet`, `max-snippet`, and `noindex`; `Google-Extended` does not
  control AI Overviews or AI Mode. Details:
  [Publication checks](search-publication.md#publication-checks).
- Google says there is no required writing style, ideal page length, or
  "chunking" for its AI features, and no need to capture every long-tail
  variant. It names unique, non-commodity, people-first content as the main
  long-term lever, and calls separate pages for query or fan-out variations,
  made mainly to influence rankings or AI answers, scaled content abuse.
- Google recommends crawl access, internal discoverability, page experience,
  important information in text, useful images and video, and structured data
  that matches visible content.
- Google selects featured snippets algorithmically. Publishers cannot mark a
  passage as the featured snippet. `nosnippet` blocks snippets and use as direct
  input to AI Overviews and AI Mode; `data-nosnippet` and a low `max-snippet`
  limit what can be shown but do not guarantee a featured snippet is absent.
- Google no longer shows FAQ rich results (removed in May 2026). Do not add FAQ
  or FAQ schema to seek a rich result.
- OpenAI says public pages may appear in ChatGPT Search when `OAI-SearchBot` is
  allowed. `GPTBot` is a separate training control. ChatGPT referral URLs carry
  `utm_source=chatgpt.com` for analytics.
- Perplexity documents `PerplexityBot` as its search-results crawler, separate
  from `Perplexity-User`. Crawler access can also fail at a CDN or WAF even when
  `robots.txt` allows it.
- Bing recommends crawlability, sitemaps, accurate `lastmod`, and optionally
  IndexNow for discovery and freshness. Its AI Performance reporting measures
  citations, cited pages, grounding-query samples, and trends; citation count is
  not ranking, authority, placement, or downstream value.

## Applicability decision

Classify each target independently:

```text
AEO applicability: HIGH | MEDIUM | LOW | NOT_APPLICABLE
GEO applicability: HIGH | MEDIUM | LOW | NOT_APPLICABLE
```

Use `HIGH` AEO for definitions, explanations, comparisons, instructions,
troubleshooting, and genuine FAQs. Use `LOW` or `NOT_APPLICABLE` for narrative,
portfolio, announcement, and opinion pages whose value would be harmed by an
answer-first format.

Use `HIGH` GEO for evidence-led informational or decision content that a
generative system could retrieve and cite. Lower it when the page is primarily
personal, transactional, navigational, or intentionally non-indexed.

Record the reason. Applicability is not a quality score.

## Authoring actions

Always protect reader usefulness, correctness, originality, and voice before
optimizing extraction.

### AEO actions when applicable

- Map each material reader question to one owning section; do not manufacture
  questions to repeat keywords.
- Give the direct answer or decision rule near the start of that section, then
  add evidence, nuance, examples, and exceptions.
- Use semantic headings and a logical H2/H3 hierarchy. Do not substitute bold
  text for headings or flatten a long article into many peer H2 sections.
- Join later H2s as the next reader question, not as a new glossary. Check
  that chain at outline time; pass the joints map into the draft.
- Close the job in the last H2. Put leftover genuine questions for a “là gì”
  explainer in `Câu hỏi thường gặp` before that close; do not add FAQ schema.
- Define important entities and specialist terms on first use. Keep one working
  term per concept so an extracted answer does not mix a keep-English term with
  its false friend, or drop a first-use gloss and later invent a new translation.
  Look up decided terms in `data/editorial-terminology.json`. Preserve the
  subject, scope, conditions, date, and version needed to keep an extracted
  answer accurate.
- Use steps, lists, and comparison tables only when the information naturally
  has that structure.
- Make a useful answer understandable in isolation where practical, but do not
  turn the article into disconnected snippet bait.

### GEO actions when applicable

Work across the visibility pipeline instead of treating citation as one score:

1. **Discovery:** keep the canonical page public, crawlable, internally linked,
   in the sitemap, and available through the intended search crawlers.
2. **Retrieval:** keep topic focus and terminology consistent; cover the actual
   intent and material subquestions; expose important information as text.
3. **Use and citation:** write precise claim-sized passages, attach primary or
   authoritative sources near consequential claims, and preserve qualifiers.
4. **Fidelity and trust:** identify who produced the content, distinguish fact
   from analysis, disclose limitations, and never invent experience, quotes,
   statistics, benchmarks, or consensus.
5. **Outcome:** define the desired human result after discovery, such as a useful
   visit, subscription, enquiry, or completed task. A citation alone is not the
   business outcome.

The foundational GEO experiments found some citation-, quotation-, and
statistics-oriented rewrites increased visibility in their benchmark. Treat
that as conditional evidence after retrieval, not permission to pad pages with
citations, borrowed quotations, or irrelevant numbers.

## Measurement actions

- Record the query set, locale, date, platform, account/personalization state,
  repetitions, and observed source links for any manual AI visibility test.
- Use paraphrase variants and repeat tests because generative outputs vary.
- Separate: indexed/discovered, retrieved, cited, accurately represented,
  clicked, and converted.
- Use Search Console for Google outcomes (Performance, and the Generative AI
  performance report for AI Overviews, AI Mode, and Discover), analytics for
  on-site behavior, ChatGPT referral UTMs, and Bing AI Performance when
  available. State coverage and aggregation limits. Workflow:
  [Monitoring](search-publication.md#monitoring).
- Compare before and after over a meaningful period. Do not infer causality from
  one prompt, one citation, or one traffic change.

## Prohibited shortcuts

- Do not create `llms.txt`, an “AI schema,” FAQ schema, or other machine-readable
  artifact solely because it is marketed as required for AI visibility.
- Do not add unsupported statistics, quotations, citations, entities, or
  repetitive questions to influence an engine.
- Do not change publication dates without a substantive update.
- Do not force answer blocks into content where they damage comprehension or
  voice.
- Do not use word count, heading count, citation count, or extra images as an
  AEO/GEO pass condition. Image density is a default in the writing skill
  ([Images](editorial-method.md#images)), not an
  engine-ranking tactic.
- Do not report a citation as proof of ranking, authority, factual absorption,
  traffic, or conversion.

## Primary and authoritative sources

- Google, AI features and your website:
  https://developers.google.com/search/docs/appearance/ai-features
- Google, Optimizing for generative AI features:
  https://developers.google.com/search/docs/fundamentals/ai-optimization-guide
- Google, Featured snippets and your website:
  https://developers.google.com/search/docs/appearance/featured-snippets
- Google, Creating helpful, reliable, people-first content:
  https://developers.google.com/search/docs/fundamentals/creating-helpful-content
- Google, Introduction to structured data:
  https://developers.google.com/search/docs/appearance/structured-data/intro-structured-data
- Google, Search documentation changelog (FAQ rich result removal, llms.txt):
  https://developers.google.com/search/updates
- OpenAI, Publishers and Developers FAQ:
  https://help.openai.com/en/articles/12627856-publishers-and-developers-faq
- Perplexity, crawler documentation:
  https://docs.perplexity.ai/docs/resources/perplexity-crawlers
- Bing, AI Performance in Webmaster Tools:
  https://blogs.bing.com/webmaster/February-2026/Introducing-AI-Performance-in-Bing-Webmaster-Tools-Public-Preview
- Bing, sitemaps in AI-powered search:
  https://blogs.bing.com/webmaster/July-2025/Keeping-Content-Discoverable-with-Sitemaps-in-AI-Powered-Search
- Aggarwal et al., GEO, KDD 2024:
  https://doi.org/10.1145/3637528.3671900
- Martinez, critical GEO survey, 2026 preprint:
  https://arxiv.org/abs/2607.14035
