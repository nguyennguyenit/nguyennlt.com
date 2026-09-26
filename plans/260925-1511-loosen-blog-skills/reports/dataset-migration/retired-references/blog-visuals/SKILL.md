---
name: blog-visuals
description: Plan, route, create, inspect, and integrate purposeful visuals for blog articles. Use when an article needs a visual brief or manifest, explainer sketchnote, layout choice, AI raster, SVG/HTML/diagram/chart/screenshot routing, homepage-cover suitability, accessibility and provenance checks, or visual revisions before independent editorial audit. For terminology explainers, default to educational sketchnote and pick layout from the catalog; do not use paper-cut, clay, liquid glass, isometric, or cinematic families.
---

# Blog visuals

Act as the visual director between article writing and independent editorial audit. Choose a reader job before a style, choose an accurate tool before a prompt, and return a completed manifest that the audit can reproduce. Read [references/editorial-visual-system.md](references/editorial-visual-system.md) completely before planning or producing article visuals; for terminology/system explainers also read [references/explainer-sketchnote.md](references/explainer-sketchnote.md) and pick a layout from [references/layout-catalog.md](references/layout-catalog.md).

Canonical copy: `.agents/skills/blog-visuals/` (Codex). Claude Code and Cursor load mirrors at `.claude/skills/` and `.cursor/skills/`. Editing this skill still requires syncing **all three** skills (`blog-write`, `blog-audit`, `blog-visuals`) — never edit only one tool directory:

```bash
bash scripts/sync-agent-skills.sh
```

## Boundaries

- Writing calls this skill **immediately** when image work starts. Take that handoff now; do not wait for the writer to generate images first, and do not rubber-stamp rasters or placements made without this skill. Own visual necessity, route, format, style family, composition, production coordination, asset inspection, accessibility, provenance, and placement. Do not research article facts, rewrite the article, certify your own output for publication, merge, publish, or deploy.
- Delegate raster execution to the installed image-generation capability; use deterministic diagram, SVG/HTML, chart, screenshot, or media-processing capabilities when their route is selected.
- Never manufacture evidence, UI, charts, screenshots, people, logos, metrics, quotes, code, or product behavior. Do not generate a first-hand screenshot or “what the author saw” raster; only a verified-screenshot route from an owned current source counts as lived visual evidence.

## Input contract

Require writing-owned `VisualBrief` objects plus, when the authoring workflow has them, the **user-confirmed audience** and **Voice card**; reject or return incomplete briefs when factual relationships lack evidence. When the brief confirms a running example, reuse that same scene in the representative image and later explainers instead of switching stories — the scene is the confirmed one from the writing skill's [running example](../blog-write/references/editorial-method.md#running-example); skip inventing a through-line when the brief said `no` or `not asked`. When the audience is non-tech, do not encode unexplained stack jargon on the image; the claim lives in the caption and alt in the Voice card, not inside the drawing.

Require one `VisualBrief` per candidate visual, with role `orient`, `explain`, `compare`, `demonstrate`, or `summarize`; format/style preferences are suggestions:

```json
{
  "id": "article-overview",
  "articleSlug": "example",
  "articlePath": "src/content/blog/ai/2026-08-12-example.md",
  "section": "after sapo",
  "placement": "after the sapo, before the first H2",
  "readerNeed": "See the two ideas this article compares at a glance",
  "role": "summarize",
  "groundTruth": ["Chatbot answers one message", "AI agent can take a sequence of steps"],
  "evidence": ["https://official.example/definition"],
  "prohibited": ["invented dashboard", "unverified architecture"],
  "preference": { "format": "raster", "styleFamily": "explainer-sketchnote", "styleVariant": "colorful-learning-poster" }
}
```

## Workflow

### 1. Decide which visuals the reader needs

Work from the article, not from a number. Every kept visual needs a job: the representative overview, or one visual for a hard concept, mechanism, sequence, or comparison. About one image per ~600 Vietnamese body words (after frontmatter, excluding fenced code and image markdown) is a sanity guide for coverage, not a gate — fewer well-chosen images are fine. Ask of each candidate: *if this disappears, what does the reader lose?* If the answer is only decoration or spacing, record `status: no-visual` with that concrete reason. Never pad the count to look illustrated, and never drop the representative image on an illustrated article without a recorded reason.

The representative image (`ảnh đại diện`) goes after the sapo and before the first H2, role `summarize` or `orient`. It is an **article overview**: a map/comparison/model of the information the article covers, not a mood hero and not a later-section detail. For a non-tech audience it is a simple map of ideas, not an architecture dump. Place every accepted image in a licensed slot:

1. **Article representative**: after the sapo, before the first H2 — one image only in this slot.
2. After the H2 lead-in (the 2–3 sentence bridge), before that H2's first H3.
3. After an H3's opening answer paragraph, still under that H3.
4. If the H2 has no H3: after that H2's opening direct-answer paragraph.

Never place an image in `Trả lời nhanh`, immediately after a heading with no prose, or before the sapo. Do not jump H2 → image → H3. Do not put a second image between the sapo and the first H2. If a hard section needs an explainer and no licensed slot exists, add an H2/H3 instead of stacking a second lead image.

### 2. Route by accuracy requirement

- Use `imagegen` for explainer sketchnote (terminology, mental models, comparisons of ideas, taxonomies) **and** for conceptual illustration. Short labels are allowed; the raster is still not evidence.
- Use `deterministic-svg`, `deterministic-html`, or `diagram` only when labels must stay selectable or topology must be exact: architecture, data-flow, tables, checklists encoded as text. That is not a sketchnote substitute; never ship a box-and-label SVG as `explainer-sketchnote`.
- Use `verified-chart` only from traceable data and `verified-screenshot` only from an owned/current source. Keep essential information in article text, captions, or equivalent descriptions—not only in pixels.

### 3. Recommend a coherent visual language

For `explain`, `compare`, and `summarize` of terms or systems, the default family is `explainer-sketchnote`. Analyze this article (job, confirmed audience, funnel, information type, placement), recommend **one** `styleVariant` with a one-line reason, mention the other two variants and why they lose, then proceed — the owner reviews the actual images at the end and can redirect. Stop to ask only when the owner already asked to confirm the style, or when they object to the recommendation. If the owner already named a look or attached a reference, say which variant id that locks instead of asking again.

The three variants and their looks are in [explainer-sketchnote.md](references/explainer-sketchnote.md). Keep one variant per article and vary **layout** from [layout-catalog.md](references/layout-catalog.md) by information type. Do not mix variants across images, do not clone one ribbon-banner page structure, and do not hop to paper-cut, clay, liquid glass, isometric, or cinematic families for terminology/system explainers. Keep the nguyennlt core constants across the article: live blue accent `#2563EB`, semantic contrast, and a tone matching the article Voice card (site default: chân thành, thân thiện, dễ hiểu — not a whitepaper). Do not create category identities without new evidence.

### 4. Produce by route

For deterministic routes, encode verified relationships, labels, and values directly in the chosen tool. For `imagegen`, write a constraint packet containing purpose, subject/relationship, medium, composition, lighting/color/material, brand constants, text policy, factual boundaries, aspect/safe area, and exclusions, then pass that packet through Claude CLI with the current Claude Opus model (`--model opus`) as the final prompt reviewer/normalizer, require only the production-ready prompt back, and invoke the host image-generation tool with that prompt (Cursor `GenerateImage`, Codex image tool, or the equivalent). Inspect the generated asset. Do not author the final raster prompt locally, do not substitute another model for the prompt pass, and do not send SVG, HTML, diagram, chart, or screenshot routes through Opus. If Claude Opus is unavailable, **block** the `imagegen` / `explainer-sketchnote` raster branch only: `status: blocked`, name `Claude CLI with Opus` in `missingInputs`. Deterministic SVG/HTML stays available for the exact-topology jobs in the route matrix — never as a fake sketchnote for the blocked job, and never as a decorative stand-in.

### 5. Inspect and integrate

- Inspect factual fidelity, composition, small-screen legibility, light/dark contrast, brand fit, unwanted text/logos/UI, and crop safety; optimize production assets, strip unnecessary metadata, and use short, descriptive kebab-case filenames under `public/images/blog/<slug>/`. Integrate each image as Markdown/HTML `<img>` near the text it explains, never as a CSS background: Google indexes images from `<img src>` and reads the surrounding text, filename, and alt.
- Write contextual alt text for informative visuals and empty alt only for genuinely decorative/redundant thumbnails; add a caption when it connects the visual to the argument. Write both in the user-confirmed Voice card, in that audience's register and as complete claims: a non-tech caption states the idea in plain language, a practitioner caption may keep working terms. Do not leave a caption that still needs the image to be understood. Caption and alt punctuation follows [writer basics](../blog-write/references/vietnamese-punctuation.md#writer-basics).
- Require equivalent long-form text for complex diagrams/charts. Set article `ogImage` only when the asset suits social and homepage crops, and record focal point and safe area; otherwise leave `ogImage` unset and keep the site fallback. `ogImage` doubles as Google's preferred preview image (Search thumbnail, Discover, article schema): Google asks for a relevant, representative image, not a generic or text-heavy one, at least 1200 px wide, more than 300,000 pixels, 16:9. So plan the representative image with its focal subject readable without its labels, and prefer it over the text-only fallback card when it passes the crop checks. Rules: [Publication checks](../blog-write/references/search-publication.md#publication-checks).

### 6. Validate, show, hand off

Store the full manifest outside `public/`, preferably under the active plan's reports directory or an isolated temporary path. Run:

```bash
node .agents/skills/blog-visuals/scripts/validate-visual-manifest.mjs <manifest.json>
```

**Show the owner every accepted production asset as a visible image in chat before validate or audit handoff**, labeled with its id, owning section, and caption (read the file so the client renders it; add a PNG/JPEG review copy when the shipped format cannot render — the production file keeps its shipped format). A path list, git status, PR tree, or generator preview does not count. If every decision is `no-visual`, say so with the reason; if `blocked`, name the missing input and show no filler image. This holds for background or cloud runs too: chat is the review surface.

Pass the candidate article, full private manifest, assets, source material, and limitations to `blog-audit`. A `REVISE` verdict reruns only affected layers; `BLOCK` stops preview readiness. Expose only the validator's sanitized summary in PR/review metadata: asset path, route, tool/model, source/license where applicable, alt/caption, and factual/accessibility status. Never publish full prompts, private references, local absolute paths, secrets, or unpublished data.

## Output contract

Return one top-level `VisualAssetManifest`:

```json
{
  "version": 1,
  "article": { "slug": "example", "path": "src/content/blog/ai/2026-08-12-example.md" },
  "decisions": []
}
```

Each decision is a justified `no-visual` record, a completed `asset` record, or a truthful `blocked` record naming its missing inputs. A blocked decision is a valid handoff shape but intentionally fails readiness validation until resolved. Report limitations explicitly; do not mislabel a required-but-missing visual as `no-visual`, and do not claim audit `PASS` yourself.
