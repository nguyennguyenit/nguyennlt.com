# Editorial visual system

Use this reference to build `VisualAssetManifest`, select routes and styles, write raster constraint packets, and inspect assets.

## Contents

1. [Decision order](#decision-order)
2. [Route matrix](#route-matrix)
3. [NguyenNLT brand constants](#nguyennlt-brand-constants)
4. [Style families](#style-families)
5. [Visual rhythm](#visual-rhythm)
6. [AI raster prompt packet](#ai-raster-prompt-packet)
7. [Manifest schema](#manifest-schema)
8. [Accessibility, evidence, and provenance](#accessibility-evidence-and-provenance)
9. [Inspection and delivery](#inspection-and-delivery)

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
| Exact architecture, data flow, sequence | `diagram` or `deterministic-svg` | Encode verified topology and labels deterministically |
| Comparison, checklist, decision table | `deterministic-html` or `deterministic-svg` | Keep text selectable and responsive |
| Quantitative evidence | `verified-chart` | Require source/data provenance; never invent values |
| Product or workflow evidence | `verified-screenshot` | Require ownership/source, capture date, and current version |
| Concept, metaphor, emotion, hero | `imagegen` | Never present generated raster as documentary evidence |
| No material reader benefit | `no-visual` | Record the reason; do not fill a quota |

Raster generation is unsuitable for essential text, labels, topology, UI, code, tables, or quantitative evidence. A generated background may accompany a deterministic overlay only when the overlay carries all exact meaning.

## NguyenNLT brand constants

Treat `docs/design-guidelines.md` and `src/styles/tokens.css` in the live repository as authority.

- Accent: `#2563EB` in light contexts and `#4C8DFF` in dark contexts.
- Typography added after generation: Be Vietnam Pro; use system mono only for technical labels when the design contract calls for it.
- Tone: clear, technical, practical, friendly; avoid generic corporate gloss and sci-fi hologram clichés.
- Geometry: restrained shapes, consistent line weight/radius, generous negative space, one obvious focal hierarchy.
- Contrast: semantic ink/muted colors; never put meaningful copy in faint/decorative color.
- Consistency: keep palette, contrast, geometry, and visual tone stable while varying medium, perspective, composition, texture, lighting, and realism.

Do not establish separate AI/SEO/Digital Marketing identities until real usage demonstrates a need.

## Style families

### Precise and explanatory

| Family | Use | Route notes |
|---|---|---|
| Clean technical vector | Systems, structured comparisons, mental models | Prefer SVG/HTML over raster |
| Blueprint / technical pencil | Internal mechanism and trade-offs | Add all real labels afterward |
| Isometric system map | Layered platforms and infrastructure | Deterministic connectors carry exact relationships |
| Whiteboard sketch | Early mental models and approachable explanation | Avoid generated handwriting |
| Data visualization | Benchmark, trend, distribution | Generate only from verified data |

### Controlled editorial illustration

| Family | Use | Risk control |
|---|---|---|
| Minimal geometric editorial vector | One claim, opposition, or action | Use a specific metaphor to avoid stock appearance |
| Soft 3D / clay | Object metaphor, process, tool ecosystem | Avoid trivializing serious topics |
| Layered paper-cut | Layers, hierarchy, state transition | Check small detail at mobile width |
| Mixed-media collage | Human/technology tension and multiple forces | Keep one focal point and restrained palette |
| Risograph / halftone | Opinion takeaway or section break | Not for detailed diagrams; inspect moiré |
| Ink line + watercolor | Human experience and softer metaphor | Use as a small coherent cluster |

### Emotional and attention-led

| Family | Use | Risk control |
|---|---|---|
| Cinematic editorial scene | Specific near-future moment or tension | Avoid hologram clichés and documentary claims |
| Documentary-inspired editorial | Credible environment and human context | Disclose generation; never imply a real event/person |
| Surreal visual metaphor | Memory, orchestration, trust, recovery | Caption the link to the argument |
| Comic / storyboard | Journey, failure, before/after, handoff | Build frames/layout deterministically; minimize dialogue |
| Retro-futurist geometry | One strong future-facing statement | Use sparingly; add typography afterward |

Choose 2–3 related families per article only when multiple visuals justify them. Variety comes first from reader role and format, not random style switching.

## Visual rhythm

A long article may use a hero, overview, mechanism, evidence, and summary, but this is a menu—not a quota. Ask for every candidate: “If this disappears, what does the reader lose?”

- Avoid adjacent visuals with identical composition and realism.
- Prefer multiple accurate formats over many raster variations.
- Keep generated raster text-free by default.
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
NguyenNLT brand constants:
Text policy (default: no generated text):
Ground-truth constraints:
Aspect ratio, safe area, intended crops:
Explicit exclusions and prohibited fabrications:
Evidence status (must say this raster is not evidence):
```

Ask Opus 5 to normalize conflicts, preserve constraints, remove vague decoration, and return only the production-ready prompt. The visual skill then inspects that prompt before generation and the asset afterward. If Opus 5 is unavailable, do not author the final raster prompt locally; choose an accurate deterministic route when suitable or stop that visual with a limitation.

Useful recipe patterns:

- **Minimal vector metaphor:** one claim, one relationship, flat geometry, negative space, restrained palette, no text, mobile-safe 16:9.
- **Paper-cut layers:** distinct physical layers, shallow shadows, clear hierarchy, no labels, caption space, 16:9.
- **Soft 3D metaphor:** few matte objects, one action, softbox lighting, clean background, no logos/UI/text, readable at 390px.
- **Mixed-media tension:** two named forces, one focal metaphor, torn paper/geometric overlays, two colors plus accent, no recognizable brands.
- **Cinematic scene:** specific actor/object/action/environment, natural production design, directional practical light, no holographic UI, not documentary evidence.
- **Risograph statement:** one takeaway and one metaphor, three spot colors, halftone texture, quiet heading area, typography added separately.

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

Record limitations instead of hiding them. The independent editorial audit—not this skill—returns `PASS`, `REVISE`, or `BLOCK`.
