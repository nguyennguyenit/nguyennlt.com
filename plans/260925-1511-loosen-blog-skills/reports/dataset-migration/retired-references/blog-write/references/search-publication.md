# Google Search publication and monitoring

Use this reference for step 10 (publication verification), post-publication monitoring, and `blog-audit` §8 and §13. Checked against Google Search Central documentation and blog on 2026-09-26; reopen the source before a time-sensitive claim. Nothing here guarantees crawling, indexing, a rich result, an AI feature, or a ranking; report observed status only.

## Publication checks

Run on the preview candidate where the check applies, and again on the live URL.

- **Access.** The canonical URL returns HTTP 200 over HTTPS; HTTP redirects to it. No `noindex`, and `robots.txt` does not block it. Google must crawl a page to read its `noindex` or snippet rules, and `robots.txt` is not a removal tool.
- **Rendered HTML.** The article text, `<title>`, meta description, canonical, internal links, images, and JSON-LD are present in the rendered HTML. The `<head>` is valid: an invalid element there can make Google ignore the metadata after it. JavaScript never replaces the source canonical with a different value.
- **One canonical URL.** One absolute, self-referencing HTTPS canonical. Internal links, the sitemap, and redirects all point to that same URL. A canonical is a strong hint, not a command; never use `robots.txt` or `noindex` to pick one.
- **Sitemap.** Lists only canonical URLs meant for Search. `<lastmod>` changes only with a significant, verifiable change to content, structured data, or links. Google ignores `<priority>` and `<changefreq>`.
- **Slug.** Readable, hyphenated, no parameters or content-changing fragments, stable after publication. If a published URL must change, redirect it permanently to the new URL and update internal links, canonical, and sitemap in the same change.
- **Title signals.** Rendered `<title>`, visible H1, and `og:title` state the same promise ([Structure](editorial-method.md#structure)).
- **Dates.** A labeled publication date is visible. An update date appears only after a substantive change and is shown to readers as a date, not only in markup. Visible dates match `datePublished` / `dateModified` including timezone. Never a future date, never the date of an event the article describes, never a bump for apparent freshness.
- **Article markup.** `BlogPosting` has no required properties; what it states must match the page: `headline`, `author` as `Person` with the visible byline name and a profile `url`, dates as above, and `image` pointing to a relevant, crawlable image of this article. A logo, a generic card, or an image made mostly of text is not a representative image. Test with the Rich Results Test; after publication, use URL Inspection when Search Console access exists.
- **Images.** Article images are HTML `<img>` elements with a real `src` (a `<picture>` or `srcset` keeps an `<img src>` fallback); Google does not index CSS background images. The first visible image is not lazy-loaded; lazy images load as they approach the viewport without a click. The preferred preview image (`og:image`, schema `image`) is relevant, not generic, not text-heavy, and not an extreme aspect ratio. For Discover: at least 1200 px wide, more than 300,000 pixels, 16:9, with `max-image-preview:large` allowed.
- **Snippet controls.** `nosnippet` blocks text snippets and direct use as input to AI Overviews and AI Mode; a low `max-snippet` makes a featured snippet less likely but does not guarantee its absence; `data-nosnippet` works only on `span`, `div`, and `section`. Any control must match the accepted discovery goal.
- **Generative AI features (AI Overviews, AI Mode).** Eligibility is: indexed, eligible to show with a snippet, and the site included in Search generative AI features in Search Console (Settings > Search generative AI, https://search.google.com/search-console/settings/search-gen-ai). Include is the default for every property; a child property inherits its parent's choice unless configured, and Exclude takes effect within a few days. The older "AI features and your website" page (2025-12-10) still says there are no additional requirements; the newer optimization guide (2026-07-10) and the Search Console help add this control, so follow them. No special file, markup, or schema is involved. Controls are that setting, Googlebot access in `robots.txt`, and the preview controls (`nosnippet`, `data-nosnippet`, `max-snippet`, `noindex`). `Google-Extended` limits model training, including models behind these features, but does not remove a page from AI Overviews or AI Mode. AI Overviews appear only when Google judges them additive, so their absence on a query is not a page defect. To debug a preview control, check the HTML Googlebot received in URL Inspection and allow time for recrawl.
- **Page experience.** HTTPS, readable on mobile, no intrusive interstitials, main content clearly distinct from everything else. When field data exists, Core Web Vitals "good" is LCP within 2.5 s, INP under 200 ms, CLS under 0.1. There is no single page-experience signal; fix what hurts readers, do not chase a score.
- **Language.** Google detects language from visible text, not the `lang` attribute. Add `hreflang` only when a real translated or regional alternate exists, with reciprocal self-inclusive links.
- **Video.** A blog post with a supporting embedded video is not a video watch page; do not expect video results from the embed.

## Monitoring

Only with verified Search Console access; state when data is unavailable instead of inferring.

- After publication or a substantive update: URL Inspection for index status and the Google-selected canonical, then the Sitemaps report for fetch errors. A recrawl request can take days to weeks and does not guarantee indexing; repeating it does not speed it up.
- Review Performance about monthly or after content changes, not daily. Traffic from AI Overviews and AI Mode is counted inside the "Web" search type of the Performance report. The Generative AI performance report (rolled out worldwide 2026-08-31) shows impressions by page, country, device, and date for AI Overviews, AI Mode, and Discover AI features; it has no clicks, so pair it with Performance and Analytics. Judge AI-feature visits by engagement and conversions, not click count alone. Insights and query groups are prompts to investigate, not quality verdicts.
- Search Console measures search impressions, clicks, and queries before the click; Analytics measures sessions after it. Compare direction, not totals.
- **Traffic drop.** Compare equivalent periods and segment by page, query, country, device, and search type. Check technical, security, and manual-action reports and broader search demand first. A small position change does not justify a radical rewrite.
- **Core update.** Core updates are broad and do not target pages. Wait until the rollout ends plus a full week, compare that week with the week before rollout began, and look at Web Search and Discover separately. Promise no recovery; a large sustained drop is a reason to reassess the site against the people-first questions, not to churn dates or delete content for freshness.
- Treat third-party SEO tools' "Google" metrics as estimates: none has access to Google's internal ranking or AI systems.

## Deprecated or ignored by Google

Do not add or recommend these for Google Search:

- FAQ rich results (no longer shown since May 2026) and HowTo rich results; `FAQPage` schema adds nothing for Search. A genuine FAQ section for readers stays valid.
- `meta name="keywords"`, `rel="prev"` / `rel="next"`, `noarchive`, `nocache`, `NOODP`, sitemap `priority` / `changefreq`, `rel="author"` authorship markup.
- `llms.txt`, AI text files, special AI markup, or content "chunking": Google Search ignores the files and needs no chunking.
- AMP as a requirement for anything, including Discover large images.
- `ClaimReview` for Search (being phased out of Search), `Speakable` (US English beta), and the retired Mobile-Friendly Test.
- The "helpful content system" as a separate system: it became part of core ranking in March 2024.

## Sources

- Creating helpful, reliable, people-first content: https://developers.google.com/search/docs/fundamentals/creating-helpful-content
- Optimizing for generative AI features: https://developers.google.com/search/docs/fundamentals/ai-optimization-guide
- Using generative AI content: https://developers.google.com/search/docs/fundamentals/using-gen-ai-content
- Spam policies: https://developers.google.com/search/docs/essentials/spam-policies
- Technical requirements: https://developers.google.com/search/docs/essentials/technical
- Ranking systems guide: https://developers.google.com/search/docs/appearance/ranking-systems-guide
- Core updates: https://developers.google.com/search/docs/appearance/core-updates
- Reviews system and writing reviews: https://developers.google.com/search/docs/appearance/reviews-system, https://developers.google.com/search/docs/specialty/ecommerce/write-high-quality-reviews
- Title links and snippets: https://developers.google.com/search/docs/appearance/title-link, https://developers.google.com/search/docs/appearance/snippet
- Publication dates: https://developers.google.com/search/docs/appearance/publication-dates
- Article structured data and general guidelines: https://developers.google.com/search/docs/appearance/structured-data/article, https://developers.google.com/search/docs/appearance/structured-data/sd-policies
- Google Images and Discover: https://developers.google.com/search/docs/appearance/google-images, https://developers.google.com/search/docs/appearance/google-discover
- Page experience and Core Web Vitals: https://developers.google.com/search/docs/appearance/page-experience, https://developers.google.com/search/docs/appearance/core-web-vitals
- Canonicalization, URL structure, redirects: https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls, https://developers.google.com/search/docs/crawling-indexing/url-structure, https://developers.google.com/search/docs/crawling-indexing/301-redirects
- Sitemaps: https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap
- Robots meta tag and unsupported tags: https://developers.google.com/search/docs/crawling-indexing/robots-meta-tag, https://developers.google.com/search/docs/crawling-indexing/special-tags
- Valid page metadata, JavaScript SEO, lazy loading: https://developers.google.com/search/docs/crawling-indexing/valid-page-metadata, https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics, https://developers.google.com/search/docs/crawling-indexing/javascript/lazy-loading
- Qualify outbound links: https://developers.google.com/search/docs/crawling-indexing/qualify-outbound-links
- Localized versions: https://developers.google.com/search/docs/specialty/international/localized-versions
- Video: https://developers.google.com/search/docs/appearance/video
- Search Console, traffic drops, Analytics, Trends: https://developers.google.com/search/docs/monitor-debug/search-console-start, https://developers.google.com/search/docs/monitor-debug/debugging-search-traffic-drops, https://developers.google.com/search/docs/monitor-debug/google-analytics-search-console, https://developers.google.com/search/docs/monitor-debug/trends-start
- Recrawl: https://developers.google.com/search/docs/crawling-indexing/ask-google-to-recrawl
- Documentation changelog (FAQ rich result removal, llms.txt note): https://developers.google.com/search/updates
