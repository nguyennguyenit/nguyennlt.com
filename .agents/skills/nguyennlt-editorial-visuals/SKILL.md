---
name: nguyennlt-editorial-visuals
description: Plan, route, create, inspect, and integrate purposeful visuals for NguyenNLT blog articles. Use when an article needs a visual brief or manifest, editorial image direction, tool selection among AI raster, SVG/HTML/diagram/chart/screenshot routes, homepage-cover suitability, accessibility and provenance checks, or visual revisions before the independent editorial audit.
---

# NguyenNLT Editorial Visuals

Act as the visual director between article writing and independent editorial audit. Choose a reader job before a style, choose an accurate tool before a prompt, and return a completed manifest that the audit can reproduce.

Read [references/editorial-visual-system.md](references/editorial-visual-system.md) completely before planning or producing article visuals.

## Boundaries

- Accept writing-owned `VisualBrief` objects and verified claim/source evidence.
- Own visual necessity, route, format, style family, composition, production coordination, asset inspection, accessibility, provenance, and placement.
- Do not research article facts, rewrite the article, certify your own output for publication, merge, publish, or deploy.
- Delegate raster execution to the installed image-generation capability. Use deterministic diagram, SVG/HTML, chart, screenshot, or media-processing capabilities when their route is selected.
- Never manufacture evidence, UI, charts, screenshots, people, logos, metrics, quotes, code, or product behavior.

## Input contract

Require one `VisualBrief` per candidate visual:

```json
{
  "id": "architecture-overview",
  "articlePath": "src/content/blog/ai/2026-08-12-example.md",
  "articleSlug": "example",
  "section": "Kiến trúc tổng thể",
  "readerNeed": "Understand how the layers exchange state",
  "role": "explain",
  "groundTruth": ["Gateway routes requests to agents", "PostgreSQL stores durable state"],
  "evidence": ["https://official.example/architecture"],
  "prohibited": ["invented dashboard", "unverified direction"],
  "placement": "after the opening explanation",
  "preference": { "format": "diagram", "styleFamily": "clean-technical-vector" }
}
```

Allowed roles are `orient`, `explain`, `compare`, `demonstrate`, and `summarize`. Treat format/style preferences as suggestions. Reject or return incomplete briefs when factual relationships lack evidence.

## Workflow

### 1. Decide whether a visual is useful

State what the reader would lose if the visual were removed. If the answer is only decoration or spacing, record `status: no-visual` with a concrete reason. Do not enforce an image count, word-count ratio, or style quota.

### 2. Route by accuracy requirement

- Use `deterministic-svg`, `deterministic-html`, or `diagram` for exact topology, sequence, labels, tables, checklists, and comparisons.
- Use `verified-chart` only from traceable data and `verified-screenshot` only from an owned/current source.
- Use `imagegen` only for conceptual, editorial, emotional, or metaphorical raster imagery that is not evidence.
- Keep essential information in article text, captions, or equivalent descriptions—not only in pixels.

### 3. Select a coherent visual language

Keep NguyenNLT core constants across the article: live blue accent, Be Vietnam Pro for added typography, semantic contrast, restrained geometry, generous whitespace, and technical-but-friendly tone. Select at most 2–3 related style families when multiple visuals justify variation. Do not create category identities without new evidence.

### 4. Produce by route

For deterministic routes, encode verified relationships, labels, and values directly in the chosen tool.

For `imagegen`, write a constraint packet containing purpose, subject/relationship, medium, composition, lighting/color/material, brand constants, text policy, factual boundaries, aspect/safe area, and exclusions. Pass that packet through Claude CLI with Opus 5 as the mandatory final prompt reviewer/normalizer. Require only the production-ready prompt in its response. Then invoke image generation with that prompt and inspect the generated asset.

Do not send SVG, HTML, diagram, verified chart, or verified screenshot routes through Opus 5. If Opus 5 is unavailable, block only the AI-raster branch; continue accurate deterministic work and report the limitation. Never substitute another model or a self-authored final raster prompt.

### 5. Inspect and integrate

- Inspect factual fidelity, composition, small-screen legibility, light/dark contrast, brand fit, unwanted text/logos/UI, and crop safety.
- Optimize production assets, strip unnecessary metadata, and use descriptive kebab-case paths under `public/images/blog/<slug>/`.
- Write contextual alt text for informative visuals. Use empty alt only for genuinely decorative/redundant thumbnails. Add a caption when it connects the visual to the argument.
- Require equivalent long-form text for complex diagrams/charts.
- Set article `ogImage` only when the asset is suitable for social and homepage crops. Record focal point and safe area; otherwise leave `ogImage` unset and retain the site fallback.

### 6. Validate and hand off

Store the full manifest outside `public/`, preferably under the active plan's reports directory or an isolated temporary path. Run:

```bash
node /Users/plateau/.codex/skills/nguyennlt-editorial-visuals/scripts/validate-visual-manifest.mjs <manifest.json>
```

Pass the candidate article, full private manifest, assets, source material, and limitations to `nguyennlt-editorial-audit`. A `REVISE` verdict reruns only affected layers. A `BLOCK` verdict stops preview readiness.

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
