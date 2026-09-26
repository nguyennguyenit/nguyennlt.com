# Editorial visual system

Use this reference to build `VisualAssetManifest`, select routes and styles, write raster constraint packets, and inspect assets.

Contents: [Decision order](#decision-order) · [Route matrix](#route-matrix) · [nguyennlt brand constants](#nguyennlt-brand-constants) · [Style families](#style-families) · [Layout](#layout) · [Visual rhythm](#visual-rhythm) · [AI raster prompt packet](#ai-raster-prompt-packet) · [Manifest schema](#manifest-schema) · [Accessibility, evidence, and provenance](#accessibility-evidence-and-provenance) · [Inspection and delivery](#inspection-and-delivery)

## Decision order

1. Name the owning section and reader need.
2. Decide whether a visual materially improves orientation, explanation, comparison, demonstration, or recall.
3. Write ground-truth relationships and evidence before visual treatment.
4. Select the route by accuracy requirement.
5. Recommend a style family that fits the article's established language, then proceed.
6. Produce, inspect at actual display sizes, optimize, integrate, and validate.

Choose `no-visual` whenever removal costs the reader nothing beyond decoration. A complete article may legitimately contain no custom visual.

## Route matrix

| Reader need | Preferred route | Guardrail |
|---|---|---|
| Exact architecture, data flow, selectable labels | `diagram` or `deterministic-svg` | Encode verified topology and labels deterministically. Not a sketchnote fallback. |
| Comparison of ideas, terminology, taxonomy | `imagegen` + `explainer-sketchnote` | Keep claim in caption; short labels must match ground truth. Never ship box-and-label SVG as the drawing. |
| Checklist or decision table that must stay selectable text | `deterministic-html` or `deterministic-svg` | Use this only when the reader needs copy-paste or pixel-perfect type, not when the job is an explainer picture. |
| Terminology / mental model / taxonomy | `imagegen` + `explainer-sketchnote` | Pick layout from [layout-catalog.md](layout-catalog.md); see [explainer-sketchnote.md](explainer-sketchnote.md) |
| Quantitative evidence | `verified-chart` | Require source/data provenance; never invent values |
| Product or workflow evidence | `verified-screenshot` | Require ownership/source, capture date, and current version |
| Concept, metaphor, emotion, hero (not a term diagram) | `imagegen` | Never present generated raster as documentary evidence |
| No material reader benefit | `no-visual` | Record the reason; do not fill a quota |

Raster generation is unsuitable for **evidence** (UI, code, tables, quantitative values). Explainer sketchnote may carry **short labels** that repeat ground truth; the caption still owns the claim. If labels must be pixel-perfect or selectable, use a deterministic route.

## nguyennlt brand constants

Treat `docs/design-guidelines.md` and `src/styles/tokens.css` in the live repository as authority.

- Accent `#2563EB` in light contexts, `#4C8DFF` in dark contexts. Typography added after generation: Be Vietnam Pro; system mono only for technical labels when the design contract calls for it.
- Tone: match the article Voice card. Site default is chân thành, thân thiện, dễ hiểu, hài hước; avoid generic corporate gloss, sci-fi hologram clichés, and unexplained engineering labels on a non-tech overview.
- Geometry: restrained shapes, consistent line weight/radius, generous negative space, one obvious focal hierarchy.
- Contrast: semantic ink/muted colors; never put meaningful copy in faint/decorative color.
- Consistency: keep drawing language stable across an article; vary **layout** (see catalog), not medium.

Do not establish separate AI/SEO/Digital Marketing identities until real usage demonstrates a need.

## Style families

### Default for explaining information: `explainer-sketchnote`

Use for terminology, architecture-at-a-glance, scorecards, checklists, comparisons, and taxonomies. Full look spec: [explainer-sketchnote.md](explainer-sketchnote.md).

Lock **one** hand-drawn `styleVariant` per article, then vary **layout** so the reader knows where to start. Do not lock title treatment or one page template.

Named variants live in [explainer-sketchnote.md](explainer-sketchnote.md): `whiteboard-doodle` (default 16:9 explainer), `colorful-learning-poster` (visual learning poster; alias `colorful-hand-drawn-educational-infographic`), `conceptual-metaphor-sketch` (scene metaphor, cream/parchment). Before generating, analyze this article against all three (job, confirmed audience, funnel, information type, placement), recommend one id with a one-line reason, name why the other two lose, then proceed; the owner reviews the real images at the end and can redirect. Stop only if the owner already asked to confirm the style or objects. If the owner named a look or attached a reference, say which id that locks instead of asking. Do not invent a fourth hand-drawn look, and do not hop to paper-cut / clay / glass for variety. Use portrait `2:3`/`4:5` only for a standalone or social poster; keep blog representatives mobile-safe at `16:9`.

`styleFamily` value: `explainer-sketchnote` (replaces the old `whiteboard sketch` family for article explainers). Put the chosen look in `preference.styleVariant`. Short handwritten labels are allowed when legible and factual, using the article's working terms from `data/editorial-terminology.json` / `node scripts/terminology.mjs check`. Do not relabel a keep-English term into its false friend on the image, and do not cram a first-use gloss onto every label.

### Precise routes (not a competing illustration style)

- Clean technical vector — exact topology the owner wants selectable/deterministic; SVG/HTML, not imagegen.
- Data visualization — benchmark, trend, distribution; generate only from verified data.
- Blueprint / technical pencil — internal mechanism when deterministic; add all real labels afterward.

### Do not use for terminology / system explainers

These families made diagrams hard to read. Do not select them for `explain`, `compare`, or `summarize` of terms—even if an artist skill or old brief suggests variety.

| Family | Why not |
|---|---|
| Layered paper-cut | Hierarchy looks pretty, labels get lost |
| Soft 3D / clay | Toy, not a diagram |
| Liquid glass / glassmorphism / bento glass | Fake UI, text sinks into blur |
| Isometric system map / diorama | Camera 3D breaks reading order |
| Mixed-media collage, risograph, ink+watercolor | Atmosphere, not terminology |
| Cinematic / documentary / surreal / retro-futurist | Attention, not explanation |
| Comic / storyboard as 3D or photoreal frames | Use sketchnote panels instead |

Use one of the above only if the owner **explicitly** asks for a non-explainer hero and the role is `orient` with no terms to learn.

## Layout

Match information type to a pattern; see [layout-catalog.md](layout-catalog.md). Examples: two concepts → two-column or linear-vs-branch; three system parts → three-blocks; ownership layers → two-band; 6 equal steps → grid-2x3; 10 steps → s-path; error types → taxonomy-grid; pass/fail rule → funnel-branch; root cause → backward-trace.

Title is chosen per layout (none, small, column headers, pill, ribbon). Cloning one title style across every image is a miss. Avoid adjacent visuals with the same layout even when the drawing language matches.

## Visual rhythm

Size the set by what the reader needs, not by a formula. About one image per ~600 Vietnamese body words is a sanity guide for coverage — roughly one image per two to three H2s — not a gate. A short article may need only the representative image; a terminology-heavy article needs one visual per hard concept, mechanism, sequence, or comparison. Record `no-visual` with a concrete reason instead of padding.

The representative image (`ảnh đại diện`) is an **article overview** after the sapo and before the first H2, role `summarize` or `orient`: one picture of the information the article covers (core model, comparison, map, or stack), not a decorative hero and not a detail belonging to a later H2. Pick a catalog layout that matches that overview; for a non-tech audience prefer compare / three-blocks / simple flow over a control-plane architecture dump. Licensed slots and placement prohibitions are in [../SKILL.md](../SKILL.md#1-decide-which-visuals-the-reader-needs).

- If a hard section needs an explainer and no licensed H2/H3 slot exists, add H2/H3 structure rather than a second lead image.
- Explainer sketchnote may include short labels; still no fake metrics, logos, or UI.
- Make every important statement available in HTML, caption, or equivalent text.
- Caption and alt state the same claim in text, in the confirmed Voice card, finished as a complete claim the confirmed reader can use without the image; punctuation follows [writer basics](../../blog-write/references/vietnamese-punctuation.md#writer-basics).

## AI raster prompt packet

Before Claude Opus writes the final raster prompt, supply:

```text
Purpose and owning section:
Reader takeaway:
Subject and verified relationship/action:
Medium/style family:
Composition, perspective, focal point:
Lighting, palette, material, texture:
nguyennlt brand constants:
Text policy (explainer-sketchnote: short factual labels OK; no paragraphs, no invented numbers):
Ground-truth constraints:
Aspect ratio, safe area, intended crops:
Explicit exclusions and prohibited fabrications:
Evidence status (must say this raster is not evidence):
```

Ask Claude Opus (`--model opus`, the current version) to normalize conflicts, preserve constraints, remove vague decoration, and return only the production-ready prompt. The visual skill then inspects that prompt before generation and the asset afterward. If Claude Opus is unavailable, block the `imagegen` / `explainer-sketchnote` raster branch (`status: blocked`, `Claude CLI with Opus` in `missingInputs`); do not author the final raster prompt locally and do not draw a box-and-label SVG instead. Deterministic SVG/HTML stays available for the exact-topology routes, never as a stand-in for the blocked drawing.

Recipe patterns: explainer sketchnote + catalog layout (lock drawing language from explainer-sketchnote.md, set LAYOUT PATTERN from layout-catalog.md, short labels, no 3D/glass/paper-cut); exact topology via deterministic SVG/HTML/diagram (selectable labels, not a substitute sketchnote); verified chart or screenshot only from owned, dated, sourced evidence.

## Manifest schema

Top-level object:

```json
{
  "version": 1,
  "article": { "slug": "example", "path": "src/content/blog/ai/2026-08-12-example.md" },
  "decisions": []
}
```

A `no-visual` decision:

```json
{
  "id": "hero",
  "section": "Mở bài",
  "role": "orient",
  "status": "no-visual",
  "reason": "The opening already establishes the concept; an image would be decorative."
}
```

A required visual that cannot be produced truthfully uses `blocked`, not `no-visual`:

```json
{
  "id": "tutorial-screenshot",
  "section": "Thiết lập",
  "role": "demonstrate",
  "status": "blocked",
  "reason": "No owned current screenshot source was supplied.",
  "missingInputs": ["owned screenshot or capturable product URL", "capture timestamp and version"]
}
```

The validator reports this unresolved state and exits non-zero. Preserve it for audit/human handoff; never convert it to a decorative substitute.

An `asset` decision:

```json
{
  "id": "architecture-overview",
  "section": "Kiến trúc tổng thể",
  "role": "explain",
  "status": "asset",
  "format": "diagram",
  "route": "diagram",
  "styleFamily": "clean-technical-vector",
  "assetPath": "public/images/blog/example/architecture-overview.svg",
  "aspectRatio": "16:9",
  "groundTruth": { "status": "verified", "evidence": ["https://official.example/architecture"] },
  "textPolicy": "deterministic-labels",
  "accessibility": {
    "decorative": false,
    "alt": "Ba lớp của nền tảng agent và luồng trao đổi trạng thái.",
    "caption": "Gateway định tuyến; trạng thái bền vững nằm ở PostgreSQL.",
    "longDescriptionRequired": true,
    "longDescription": "Equivalent description in the owning article section."
  },
  "provenance": { "tool": "SVG", "model": null, "sourceUrl": "https://official.example/architecture", "publicSource": true, "license": null, "capturedAt": null, "sourceVersion": null, "promptReviewedBy": null },
  "inspection": { "factual": "pass", "accessibility": "pass", "responsive": "pass", "brand": "pass" },
  "homepage": { "suitable": true, "focalPoint": { "x": 0.5, "y": 0.5 }, "safeArea": { "x": 0.08, "y": 0.08, "width": 0.84, "height": 0.84 } },
  "limitations": []
}
```

Allowed formats: `raster`, `svg`, `html`, `diagram`, `chart`, `screenshot`. Allowed routes: `imagegen`, `deterministic-svg`, `deterministic-html`, `diagram`, `verified-chart`, `verified-screenshot`. Route and format must correspond. Diagram/chart routes require verified HTTP(S) evidence and equivalent long text; screenshots additionally require source ownership/rights, ISO capture time, and source version; `imagegen` rasters require `provenance.model` and `provenance.promptReviewedBy` naming the Claude Opus model used (for example `"Claude Opus 5.5"`). Paths must be repository-relative, under `public/images/blog/<article-slug>/`, with no traversal. The full manifest remains private; only a sanitized summary enters review metadata.

## Accessibility, evidence, and provenance

- Record `decorative` explicitly. Use useful contextual alt for informative assets and `alt=""` only when `decorative: true`, such as a redundant card thumbnail adjacent to the same title/description. Alt describes what the image shows for this article; never stuff it with keywords.
- Supply a nearby caption when interpretation depends on the article's argument, and equivalent long text for a complex diagram or chart; alt alone is insufficient.
- Require data/source evidence for charts, source/ownership plus capture date for screenshots, and verified topology for technical diagrams.
- Record generation model/tool, owned/licensed source, capture details, and rights. Mark whether a source URL is safe for public review metadata; the sanitized summary omits non-public URLs and the article's local path. Never place secrets, personal data, or unlicensed references in the manifest.
- Never allow `imagegen` to claim `groundTruth.status: verified`; generated raster is illustration, not proof.

## Inspection and delivery

Inspect at article width and approximately 390px, plus intended homepage/social crops: focal subject and important edges survive cropping; no incorrect text, UI, logo, code, number, or connector exists; contrast works beside both light and dark page surfaces; informative meaning is present in accessible text; file dimensions, type, size, path, and loading behavior fit placement; style remains inside the shared brand system.

For homepage suitability, require `16:9` or another crop-tested ratio plus normalized focal-point and safe-area values. If the cover fails, set `homepage.suitable: false` and do not set `ogImage`; use the site category-gradient fallback. The same asset becomes Google's preferred preview image, so a suitable cover is also at least 1200 px wide, more than 300,000 pixels, relevant rather than generic, and not dependent on dense text; record a failed cover as a limitation, since the text-only fallback card is a weaker preview for Google.

After the shipped files exist, put each accepted production asset into the user-facing chat as a visible image (id, section, caption beside it) so the owner can review it there; read the file so it renders, and show a PNG/JPEG review copy when the client cannot render WebP. Do not finish with only paths, a generator preview of an unconverted raster, or a PR attachment. `no-visual` and `blocked` decisions are stated in chat without a fake image.

Record limitations instead of hiding them. The independent editorial audit—not this skill—returns `PASS`, `REVISE`, or `BLOCK`.
