---
name: blog-visuals
description: Plan, route, create, inspect, and integrate purposeful visuals for blog articles. Use when an article needs a visual brief or manifest, explainer sketchnote, layout choice, AI raster, SVG/HTML/diagram/chart/screenshot routing, homepage-cover suitability, accessibility and provenance checks, or visual revisions before independent editorial audit. For terminology explainers, default to educational sketchnote and pick layout from the catalog; do not use paper-cut, clay, liquid glass, isometric, or cinematic families.
---

# Blog visuals

Act as the visual director between article writing and independent editorial audit. Choose a reader job before a style, choose an accurate tool before a prompt, and return a completed manifest that the audit can reproduce.

Canonical copy: `.agents/skills/blog-visuals/` (Codex). Claude Code and Cursor load mirrors at `.claude/skills/` and `.cursor/skills/`. Editing this skill still requires syncing **all three** skills (`blog-write`, `blog-audit`, `blog-visuals`):

```bash
bash scripts/sync-agent-skills.sh
```

Do not edit only one tool directory.

Read [references/editorial-visual-system.md](references/editorial-visual-system.md) completely before planning or producing article visuals. For terminology/system explainers, also read [references/explainer-sketchnote.md](references/explainer-sketchnote.md) and pick a layout from [references/layout-catalog.md](references/layout-catalog.md).

## Boundaries

- Writing calls this skill **immediately** when image work starts. Take that handoff now; do not wait for the writer to generate images first, and do not rubber-stamp rasters or placements made without this skill.
- Own visual necessity, route, format, style family, composition, production coordination, asset inspection, accessibility, provenance, and placement.
- Do not research article facts, rewrite the article, certify your own output for publication, merge, publish, or deploy.
- Delegate raster execution to the installed image-generation capability. Use deterministic diagram, SVG/HTML, chart, screenshot, or media-processing capabilities when their route is selected.
- Never manufacture evidence, UI, charts, screenshots, people, logos, metrics, quotes, code, or product behavior. Do not generate a first-hand screenshot or “what the author saw” raster; only a verified-screenshot route from an owned current source counts as lived visual evidence.

## Input contract

Require writing-owned `VisualBrief` objects plus, when the authoring
workflow has them, the **user-confirmed audience** and **Voice card**.
When the brief includes a confirmed running example, reuse that same
scene in the representative image and later explainers; do not switch
stories. Skip inventing a through-line when the brief said `no` or
`not asked`.
Reject or return incomplete briefs when factual relationships lack evidence.
When audience is non-tech, do not encode unexplained stack jargon on the
image; put the claim in caption and alt in the Voice card. A confirmed
running example is the same scene across assets, not a new story per image.

Require one `VisualBrief` per candidate visual:

```json
{
  "id": "article-overview",
  "articlePath": "src/content/blog/ai/2026-08-12-example.md",
  "articleSlug": "example",
  "section": "after sapo",
  "readerNeed": "See the two ideas this article compares at a glance",
  "role": "summarize",
  "groundTruth": ["Chatbot answers one message", "AI agent can take a sequence of steps"],
  "evidence": ["https://official.example/definition"],
  "prohibited": ["invented dashboard", "unverified architecture"],
  "placement": "after the sapo, before the first H2",
  "preference": { "format": "raster", "styleFamily": "explainer-sketchnote", "styleVariant": "colorful-learning-poster" }
}
```

Allowed roles are `orient`, `explain`, `compare`, `demonstrate`, and `summarize`. The first image, when one exists, is the article representative (`ảnh đại diện`): place it after the sapo and before the first H2; role `summarize` or `orient`. It shows the information the article covers, not a mood hero and not a later-section detail. For a non-tech audience, that overview is a simple map of ideas, not an architecture dump. Later explainers use the H2/H3 slots below. Treat format/style preferences as suggestions.

## Workflow

### 1. Decide count, slots, and whether each visual is useful

Count Vietnamese words in the article body after frontmatter (Unicode letter/number tokens; exclude fenced code and image markdown). **One image per 500–600 chữ is the minimum**, not a cap:

- `min = round(words / 600)` (at least 1 on an illustrated article; below 500 words, the representative image still counts as that 1)
- `target = max(min, round(words / 550))`
- Add more than the minimum when a passage is hard to understand (term, mechanism, comparison, sequence). Do not invent decoration to pad, and do not treat extra explainers as a defect.

Place every accepted image in a licensed slot:

1. **Article representative** (`ảnh đại diện`): after the sapo, before the first H2. One image only in this slot.
2. After the H2 lead-in (the 2–3 sentence bridge), before that H2’s first H3.
3. After an H3’s opening answer paragraph, still under that H3.
4. If the H2 has no H3: after that H2’s opening direct-answer paragraph.

Never place an image in `Trả lời nhanh` or immediately after a heading with no intro prose. Do not jump H2 → image → H3. Do not put a second image between sapo and the first H2.

If the outline has too few H2/H3 slots to hold needed explainers, restructure those sections rather than stacking extras after the sapo. Each kept brief still needs a reader job: state what the reader would lose if the visual were removed. If the answer is only decoration or spacing, record `status: no-visual` with a concrete reason. Do not skip the minimum on a long illustrated article without a recorded reason. Do not enforce a style-family quota.

### 2. Route by accuracy requirement

- Use `imagegen` for explainer sketchnote (terminology, mental models, comparisons of ideas, taxonomies) **and** for conceptual illustration. Short labels are allowed; the raster is still not evidence.
- Use `deterministic-svg`, `deterministic-html`, or `diagram` only when labels must stay selectable or topology must be exact: architecture, data-flow, tables, checklists encoded as text. That is not a sketchnote substitute.
- Use `verified-chart` only from traceable data and `verified-screenshot` only from an owned/current source.
- Keep essential information in article text, captions, or equivalent descriptions—not only in pixels.
- Do not ship a hand-authored SVG of rounded boxes and labels as `explainer-sketchnote`. That look is an imagegen workflow, not a fallback drawing.

### 3. Select a coherent visual language

For `explain`, `compare`, and `summarize` of terms or systems: default family is `explainer-sketchnote`. Before generating, run the style handoff in [explainer-sketchnote.md](references/explainer-sketchnote.md): list all three hand-drawn variants, analyze this article against each, recommend one `styleVariant`, and stop for yes / đổi. If Nguyên already named a look or attached a reference, still list the three, say which id that locks, and confirm. Do not pick silently. Vary **layout** from the layout catalog by information type (two-column compare, three-blocks, two-band, numbered steps, taxonomy, funnel-branch, backward-trace, …). Do not mix variants across images. Do not clone one ribbon-banner page structure. Do not hop to paper-cut, clay, liquid glass, isometric diorama, or cinematic to create variety.

Keep nguyennlt core constants across the article: live blue accent `#2563EB`, semantic contrast, and a tone that matches the article Voice card (site default: chân thành, thân thiện, dễ hiểu — not a whitepaper). Do not create category identities without new evidence.

### 4. Produce by route

For deterministic routes, encode verified relationships, labels, and values directly in the chosen tool.

For `imagegen`, write a constraint packet containing purpose, subject/relationship, medium, composition, lighting/color/material, brand constants, text policy, factual boundaries, aspect/safe area, and exclusions. Pass that packet through Claude CLI with Opus 5 as the mandatory final prompt reviewer/normalizer. Require only the production-ready prompt in its response. Then invoke the host image-generation tool with that prompt (Cursor `GenerateImage`, Codex image tool, or the equivalent on this host) and inspect the generated asset.

Do not send SVG, HTML, diagram, verified chart, or verified screenshot routes through Opus 5. If Opus 5 is unavailable, **block** every `imagegen` / `explainer-sketchnote` decision: `status: blocked`, name `Claude CLI with Opus 5` in `missingInputs`, and stop preview readiness. Do not author the final raster prompt locally. Do not substitute another model for the prompt pass. Do not fall back to a hand-authored SVG of boxes, banners, and labels. Deterministic SVG/HTML stays available only for the exact-topology jobs in the route matrix, not as a fake sketchnote.

### 5. Inspect and integrate

- Inspect factual fidelity, composition, small-screen legibility, light/dark contrast, brand fit, unwanted text/logos/UI, and crop safety.
- Optimize production assets, strip unnecessary metadata, and use descriptive kebab-case paths under `public/images/blog/<slug>/`.
- Write contextual alt text for informative visuals. Use empty alt only for genuinely decorative/redundant thumbnails. Add a caption when it connects the visual to the argument. Caption and alt follow the user-confirmed Voice card and finish the claim in that audience’s register (Complete thoughts): a non-tech caption states the idea in plain language; a practitioner caption may keep working terms. Do not leave a caption that still needs the image to be understood. Do not stack `, thì`, `, và`, or `. Và` in caption or alt.
- Require equivalent long-form text for complex diagrams/charts.
- Set article `ogImage` only when the asset is suitable for social and homepage crops. Record focal point and safe area; otherwise leave `ogImage` unset and retain the site fallback.

**Show Nguyên every accepted production asset in the user-facing chat before validate or audit handoff.** For each `status: asset` decision, render the shipped file under `public/images/blog/<slug>/` as a visible image in the conversation, labeled with its id, owning section, and caption. In Cursor, read the image file so the client displays it. If the client cannot render the shipped format (for example WebP), also display a PNG or JPEG review copy of that same asset; the production file stays the shipped format. A path list, git status, PR file tree, or the image generator’s pre-conversion preview does not count. If every decision is `no-visual`, say so in chat with the reason. If `blocked`, name the missing input; do not show a filler image. Do not skip this because the run is a background or cloud agent: the chat message is the review surface.

### 6. Validate and hand off

Store the full manifest outside `public/`, preferably under the active plan's reports directory or an isolated temporary path. Run:

```bash
node .agents/skills/blog-visuals/scripts/validate-visual-manifest.mjs <manifest.json>
```

Pass the candidate article, full private manifest, assets, source material, and limitations to `blog-audit`. A `REVISE` verdict reruns only affected layers. A `BLOCK` verdict stops preview readiness.

Expose only the validator's sanitized summary in PR/review metadata: asset path, route, tool/model, source/license where applicable, alt/caption, and factual/accessibility status. Never publish full prompts, private references, local absolute paths, secrets, or unpublished data.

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

The user-facing handoff must include those visible production images (or an explicit `no-visual` / `blocked` statement). Do not treat the manifest, a path list, or the PR as a substitute for showing the images in chat.
