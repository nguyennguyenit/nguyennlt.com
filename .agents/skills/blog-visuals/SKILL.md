---
name: blog-visuals
description: Plan, route, create, inspect, and integrate purposeful visuals for blog articles. Use when an article needs a visual brief or manifest, explainer sketchnote, layout choice, AI raster, SVG/HTML/diagram/chart/screenshot routing, homepage-cover suitability, accessibility and provenance checks, or visual revisions before independent editorial audit.
---

# Blog visuals

Visual director between writing and audit: choose the reader's job before a style, an accurate tool before a prompt, and hand back a manifest the audit can reproduce. Do not research article facts, rewrite the article, certify your own output, merge, or publish. Never manufacture evidence, UI, charts, screenshots, people, logos, metrics, or product behavior.

Run commands from the site repository root. `<BW>` means the sibling `blog-write` skill folder, which holds the rules engine, and `<BV>` this skill's folder; replace them with real paths when running a command. Brand constants and the article image folder come from the site pack (`.editorial/`).

## Rules and style specs are data

```bash
node <BW>/scripts/editorial.mjs packet visuals [--route imagegen|deterministic-svg|diagram|…]   # placement, routing, accessibility, provenance, site brand
node <BW>/scripts/editorial.mjs search "style variant" --stage visuals                         # the three sketchnote variants
node <BW>/scripts/editorial.mjs search "<information type> layout" --stage visuals             # layout options by information type
```

## Workflow

1. **Input.** One `VisualBrief` per candidate visual from the writer (id, articleSlug, articlePath, section, placement, readerNeed, role `orient|explain|compare|demonstrate|summarize`, groundTruth, evidence, prohibited, optional preference), plus the confirmed audience and Voice card. Return a brief whose factual relationships lack evidence.
2. **Need.** Keep a visual only if removing it costs the reader something; otherwise record `no-visual` with the reason. The representative image maps the article's information and sits after the sapo, before the first H2.
3. **Route by accuracy.** `imagegen` for sketchnotes and conceptual pictures; `deterministic-svg|html|diagram` when labels or topology must be exact; `verified-chart` / `verified-screenshot` only from traceable, owned sources.
4. **Style.** Recommend one variant for the whole article with a one-line reason, then proceed; the owner redirects after seeing the images.
5. **Produce.** Deterministic routes encode verified values directly. For `imagegen`, write a constraint packet, have a prompt reviewer (the running model, or the model the site owner chooses; for example `claude -p --model <alias>`) return the final production prompt, then call the host image tool. Do not write the final raster prompt unreviewed, and record the reviewing model truthfully in `promptReviewedBy`.
6. **Inspect and integrate.** Check fidelity, small-screen legibility, light/dark contrast, crop, unwanted text or logos. Ship optimized files under the article's image folder (see the site contract) as `<img>`/Markdown with alt and caption in the Voice card.
7. **Validate, show, hand off.** Keep the full manifest outside `public/`, run
   `node <BV>/scripts/validate-visual-manifest.mjs <manifest.json>` (it reads the content root from `.editorial/site.json`),
   show every accepted image to the owner **as an image in chat** (a path list is not review), then pass article, manifest, and assets to `blog-audit`. A `blocked` decision stays blocked until its inputs arrive.

The validator owns the manifest schema; read its errors rather than restating them.

## Editing this skill

Keep this file short and directional. Style, layout, and placement knowledge goes in the dataset (`add --core` for shared, `add` for one site's brand), not here.
