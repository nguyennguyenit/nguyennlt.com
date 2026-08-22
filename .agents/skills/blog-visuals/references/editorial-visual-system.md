# Editorial visual system

Use this reference to build `VisualAssetManifest`, select routes and styles, write raster constraint packets, and inspect assets.

## Contents

1. [Decision order](#decision-order)
2. [Route matrix](#route-matrix)
3. [nguyennlt brand constants](#nguyennlt-brand-constants)
4. [Style families](#style-families)
5. [Layout](#layout)
6. [Visual rhythm](#visual-rhythm)
7. [AI raster prompt packet](#ai-raster-prompt-packet)
8. [Manifest schema](#manifest-schema)
9. [Accessibility, evidence, and provenance](#accessibility-evidence-and-provenance)
10. [Inspection and delivery](#inspection-and-delivery)

## Decision order

1. Name the owning section and reader need.
2. Decide whether a visual materially improves orientation, explanation, comparison, demonstration, or recall.
3. Write ground-truth relationships and evidence before visual treatment.
4. Select the route by accuracy requirement.
5. Select a style family that fits the article's established language.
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

- Accent: `#2563EB` in light contexts and `#4C8DFF` in dark contexts.
- Typography added after generation: Be Vietnam Pro; use system mono only for technical labels when the design contract calls for it.
- Tone: match the article Voice card. Site default is chân thành, thân thiện,
  dễ hiểu, hài hước; avoid generic corporate gloss, sci-fi hologram clichés,
  and unexplained engineering labels on a non-tech overview.
- Geometry: restrained shapes, consistent line weight/radius, generous negative space, one obvious focal hierarchy.
- Contrast: semantic ink/muted colors; never put meaningful copy in faint/decorative color.
- Consistency: keep drawing language stable across an article. Vary **layout** (see catalog), not medium. Do not hop paper-cut → clay → isometric to look diverse.

Do not establish separate AI/SEO/Digital Marketing identities until real usage demonstrates a need.

## Style families

### Default for explaining information: `explainer-sketchnote`

Use for terminology, architecture-at-a-glance, scorecards, checklists, comparisons, and taxonomies. Full look spec: [explainer-sketchnote.md](explainer-sketchnote.md).

Lock **one** hand-drawn `styleVariant` per article, then vary **layout**. Do not lock title treatment or one page template. Choose layout from [layout-catalog.md](layout-catalog.md) so the reader knows where to start.

Named hand-drawn variants live in [explainer-sketchnote.md](explainer-sketchnote.md): `whiteboard-doodle` (default 16:9 explainer), `colorful-learning-poster` (visual learning poster; alias `colorful-hand-drawn-educational-infographic`), `conceptual-metaphor-sketch` (scene metaphor, cream/parchment). Before generating, list all three, analyze this article against each (job, audience, funnel, information type), recommend one id, and stop for yes / đổi. If Nguyên names a look or attaches a reference, still list the three, say which id that locks, and confirm. Do not invent a fourth hand-drawn look, and do not hop to paper-cut / clay / glass for variety. Use portrait `2:3`/`4:5` only for a standalone or social poster; keep blog representatives mobile-safe at `16:9`.

`styleFamily` value: `explainer-sketchnote` (replaces the old `whiteboard sketch` family for article explainers). Put the chosen look in `preference.styleVariant`. Short handwritten labels are allowed when legible and factual. Labels must use the article’s working terms from `data/editorial-terminology.json` / `node scripts/terminology.mjs check`. Do not relabel a keep-English term into its false friend on the image. Do not cram a first-use gloss onto every label.

### Precise routes (not a competing illustration style)

| Family | Use | Route notes |
|---|---|---|
| Clean technical vector | Exact topology Nguyên wants selectable/deterministic | SVG/HTML, not imagegen |
| Data visualization | Benchmark, trend, distribution | Generate only from verified data |
| Blueprint / technical pencil | Internal mechanism when deterministic | Add all real labels afterward |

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

Use one of the above only if Nguyên **explicitly** asks for a non-explainer hero and the role is `orient` with no terms to learn.

## Layout

Match information type to a pattern. Do not default to a ribbon banner plus identical rounded boxes.

See [layout-catalog.md](layout-catalog.md). Examples: two concepts → two-column or linear-vs-branch; three system parts → three-blocks; ownership layers → two-band; 6 equal steps → grid-2x3; 10 steps → s-path; error types → taxonomy-grid; pass/fail rule → funnel-branch; root cause → backward-trace.

Title is chosen per layout (none, small, column headers, pill, ribbon). Cloning one title style across every image is a miss.

## Visual rhythm

Count body words, then size the set. **One image per 500–600 chữ is the
minimum**, not a cap (Vietnamese word tokens in the body after
frontmatter, excluding fenced code and image markdown).
`min = round(words / 600)` (at least 1 on an illustrated article);
`target = max(min, round(words / 550))`. Below 500 words, keep the
article representative. Add more than the minimum when a passage is hard
to understand. Ask for every candidate: “If this disappears, what does
the reader lose?” Extra explainers are allowed; decoration is not.

Licensed slots:

- **Article representative** (`ảnh đại diện`): after the sapo, before
  the first H2. One image only in this slot. Its job is an **article
  overview**: one picture of the information the article will cover
  (the core model, comparison, map, or stack), not a decorative hero
  and not a detail that belongs to a later H2. Role is `summarize` or
  `orient`. Pick a layout from the catalog that matches that overview
  (compare, flow, two-band, three-blocks, taxonomy). For a non-tech
  audience, prefer compare / three-blocks / simple flow over a
  control-plane architecture dump. Caption and alt must state the same
  overview in text, in the user-confirmed Voice card, finished as a complete
  claim the confirmed reader can use without the image (Complete thoughts).
- After the H2 lead-in (2–3 sentence bridge), before the first H3 of
  that H2.
- After an H3’s opening answer paragraph, before the next heading.
- If an H2 has no H3 children: after that H2’s opening direct-answer
  paragraph.

Never place a visual in `Trả lời nhanh`, before the sapo, or immediately
after a heading with no intro prose. Do not jump H2 → image → H3. Do
not stack a second image between sapo and the first H2.

- If a hard section needs an explainer and no licensed H2/H3 slot
  exists, add H2/H3 structure rather than a second lead image.
- Avoid adjacent visuals with identical **layout** (same ribbon, same box grid) even when the drawing language matches.
- Prefer layout-catalog variety over switching illustration families.
- Explainer sketchnote may include short labels; still no fake metrics, logos, or UI.
- Make every important statement available in HTML, caption, or equivalent text.

## AI raster prompt packet

Before Opus 5 writes the final raster prompt, supply:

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

Ask Opus 5 to normalize conflicts, preserve constraints, remove vague decoration, and return only the production-ready prompt. The visual skill then inspects that prompt before generation and the asset afterward. If Opus 5 is unavailable, do not author the final raster prompt locally and do not draw a box-and-label SVG instead. Set the visual `blocked` until Claude CLI with Opus 5 can run, then invoke the host imagegen tool with that prompt.

Useful recipe patterns:

- **Explainer sketchnote + catalog layout:** lock drawing language from explainer-sketchnote.md; set LAYOUT PATTERN from layout-catalog.md; short labels; no 3D/glass/paper-cut. Produce via Opus 5 prompt pass then host imagegen. Never encode this family as box-and-label SVG.
- **Exact topology (deterministic SVG/HTML/diagram):** selectable labels, architecture, tables. Not a substitute sketchnote.
- **Verified chart / screenshot:** only from owned, dated, sourced evidence.

## Manifest schema

The top-level object contains:

```json
{
  "version": 1,
  "article": {
    "slug": "example",
    "path": "src/content/blog/ai/2026-08-12-example.md"
  },
  "decisions": []
}
```

A no-visual decision contains:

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

An asset decision contains:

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
  "groundTruth": {
    "status": "verified",
    "evidence": ["https://official.example/architecture"]
  },
  "textPolicy": "deterministic-labels",
  "accessibility": {
    "decorative": false,
    "alt": "Ba lớp của nền tảng agent và luồng trao đổi trạng thái.",
    "caption": "Gateway định tuyến; trạng thái bền vững nằm ở PostgreSQL.",
    "longDescriptionRequired": true,
    "longDescription": "Equivalent description in the owning article section."
  },
  "provenance": {
    "tool": "SVG",
    "model": null,
    "sourceUrl": "https://official.example/architecture",
    "publicSource": true,
    "license": null,
    "capturedAt": null,
    "sourceVersion": null,
    "promptReviewedBy": null
  },
  "inspection": {
    "factual": "pass",
    "accessibility": "pass",
    "responsive": "pass",
    "brand": "pass"
  },
  "homepage": {
    "suitable": true,
    "focalPoint": { "x": 0.5, "y": 0.5 },
    "safeArea": { "x": 0.08, "y": 0.08, "width": 0.84, "height": 0.84 }
  },
  "limitations": []
}
```

Allowed formats: `raster`, `svg`, `html`, `diagram`, `chart`, `screenshot`. Allowed routes: `imagegen`, `deterministic-svg`, `deterministic-html`, `diagram`, `verified-chart`, `verified-screenshot`. Route and format must correspond. Diagram/chart routes require verified HTTP(S) evidence and equivalent long text. Screenshots additionally require source ownership/rights, ISO capture time, and source version.

Paths must be repository-relative, remain under `public/images/blog/<article-slug>/`, and contain no traversal. The full manifest remains private; only a sanitized summary enters review metadata.

## Accessibility, evidence, and provenance

- Record `decorative` explicitly. Use useful contextual alt for informative assets and `alt=""` only when `decorative: true`, such as a redundant card thumbnail adjacent to the same title/description.
- Supply a nearby caption when interpretation depends on the article's argument.
- Supply equivalent long text for a complex diagram or chart; alt alone is insufficient.
- Require data/source evidence for charts, source/ownership plus capture date for screenshots, and verified topology for technical diagrams.
- Record generation model/tool, owned/licensed source, capture details, and rights. Mark whether a source URL is safe for public review metadata; the sanitized summary omits non-public URLs and the article's local path. Do not place secrets, personal data, or unlicensed references in the manifest.
- Never allow `imagegen` to claim `groundTruth.status: verified`; generated raster is illustration, not proof.

## Inspection and delivery

Inspect at article width and approximately 390px, plus intended homepage/social crops:

- focal subject and important edges survive cropping;
- no incorrect text, UI, logo, code, number, or connector exists;
- contrast works beside both light and dark page surfaces;
- informative meaning is present in accessible text;
- file dimensions, type, size, path, and loading behavior fit placement;
- style remains inside the shared brand system.

For homepage suitability, require `16:9` or another crop-tested ratio plus normalized focal-point and safe-area values. If the cover fails, set `homepage.suitable: false` and do not set `ogImage`; use the site category-gradient fallback.

After the shipped files exist, put each accepted production asset into the user-facing chat as a visible image (id, section, caption beside it) so Nguyên can review it there. In Cursor, read the image file so it renders. If the client cannot render WebP, show a PNG or JPEG review copy of the same asset. Do not finish with only paths, a generator preview of an unconverted raster, or a PR attachment. `no-visual` and `blocked` decisions are stated in chat without a fake image.

Record limitations instead of hiding them. The independent editorial audit—not this skill—returns `PASS`, `REVISE`, or `BLOCK`.
