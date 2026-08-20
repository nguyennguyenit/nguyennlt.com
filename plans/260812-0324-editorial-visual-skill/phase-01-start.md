---
phase: 1
title: "Define contracts and scaffold the skill"
status: completed
priority: P1
effort: "2h"
dependencies: []
---

# Phase 1: Define contracts and scaffold the skill

## Context Links

- [Plan overview](./plan.md)
- [AI image-style research](../reports/research-260812-0311-ai-image-styles-editorial.md)
- [Approved authoring workflow](../260711-ai-agent-authoring-brainstorm/brainstorm-report.md)
- [NguyenNLT browser design contract](../../docs/design-guidelines.md)
- `/Users/plateau/.codex/skills/nguyennlt-seo-blog/SKILL.md`
- `/Users/plateau/.codex/skills/nguyennlt-editorial-audit/SKILL.md`
- `/Users/plateau/.codex/skills/.system/skill-creator/SKILL.md`

## Overview

Lock ownership and handoff contracts, then initialize `nguyennlt-editorial-visuals` using the supported skill-creator scaffold. Keep provider execution outside this skill.

## Requirements

- Functional: define writing → visual, visual → audit, and audit → revision contracts.
- Functional: trigger on article visual planning, format/tool selection, generation coordination, integration, and visual QA.
- Functional: support an explicit `no visual needed` decision without treating it as failure.
- Non-functional: keep `SKILL.md` concise; move detailed taxonomy and recipes into one directly linked reference.
- Non-functional: preserve independent audit authority and human merge approval.

## Architecture

### Ownership boundary

| Skill | Owns | Must not own |
|---|---|---|
| `nguyennlt-seo-blog` | Article research, outline, section intent, evidence map, initial visual briefs and placements | Final visual tool/style decision or self-certification |
| `nguyennlt-editorial-visuals` | Manifest completion, routing, style, prompt orchestration, asset inspection/optimization, alt/caption/long-description need, provenance | Article factual research, final audit, image-provider implementation |
| `nguyennlt-editorial-audit` | Independent manifest/asset/render verification and `PASS`/`REVISE`/`BLOCK` | Quietly creating missing evidence or inheriting a claimed pass |

### Writing → visual contract

Each `VisualBrief` carries:

- article path/slug and owning section;
- reader need and role: `orient`, `explain`, `compare`, `demonstrate`, or `summarize`;
- ground-truth relationships and claim/source evidence;
- prohibited fabrications and suggested placement;
- optional format/style preference, treated as input rather than a command.

### Visual → audit contract

Each completed `VisualAssetManifest` carries:

- unique ID, section, role, chosen format, tool route, and style family;
- asset path and display/aspect information;
- ground-truth verification and text policy;
- alt, caption, and whether an equivalent long description is required;
- provenance, generation/source details, reference rights, inspection status;
- unresolved limitations or an explicit no-visual decision.
- homepage suitability plus aspect ratio, focal point, and safe-area guidance when the asset may be reused as `ogImage`/cover.

Audit returns location-specific findings. `REVISE` reruns affected layers; `BLOCK` stops preview readiness.

Keep the full manifest as a non-public audit artifact under the active plan's reports area or an isolated temporary path. Never place it under `public/`. Add only a sanitized provenance summary to review metadata: asset path, route, model/tool, source/license when applicable, alt/caption, and factual/accessibility status. Exclude full prompts, private references, local paths, secrets, and unpublished data.

## Related Code Files

- Create: `/Users/plateau/.codex/skills/nguyennlt-editorial-visuals/SKILL.md` — core orchestration and contracts.
- Create: `/Users/plateau/.codex/skills/nguyennlt-editorial-visuals/agents/openai.yaml` — generated UI metadata.
- Create: `/Users/plateau/.codex/skills/nguyennlt-editorial-visuals/references/editorial-visual-system.md` — taxonomy, routing matrix, shared live brand constants, prompt recipes, manifest details, accessibility rules.
- Modify: none in this phase.
- Delete: none.

## Implementation Steps

1. Re-read skill-creator instructions and `references/openai_yaml.md` immediately before implementation.
2. Run `python3 /Users/plateau/.codex/skills/.system/skill-creator/scripts/init_skill.py nguyennlt-editorial-visuals --path /Users/plateau/.codex/skills --resources scripts,references --interface 'display_name=Editorial Visuals NguyenNLT' --interface 'short_description=Điều phối visual cho bài viết NguyenNLT' --interface 'default_prompt=Use $nguyennlt-editorial-visuals to plan, route, create, inspect, and integrate purposeful visuals for this NguyenNLT article.'`; do not create unused assets/examples.
3. Replace scaffold placeholders and remove unused generated files.
4. Write a trigger description covering planning, routing, generation coordination, integration, and visual QA without colliding with generic `imagegen` triggers.
5. Define the two handoff objects and the final audit loop in imperative workflow instructions.
6. Put detailed styles/tool matrix in `editorial-visual-system.md`; include a table of contents because the reference will exceed 100 lines.
7. Derive shared brand constants from current `docs/design-guidelines.md`: blue accent, Be Vietnam Pro, semantic contrast, and restrained geometry. Treat the live document as authority; do not create category-specific identities.

## Todo List

- [x] Scaffold the new skill through `init_skill.py`.
- [x] Define ownership and trigger boundaries.
- [x] Define `VisualBrief` and `VisualAssetManifest` contracts.
- [x] Document no-visual and unavailable-tool fallbacks.
- [x] Document the `ogImage` cover-reuse contract and homepage suitability metadata.
- [x] Generate matching `agents/openai.yaml`.

## Success Criteria

- [x] Skill structure passes basic naming/frontmatter expectations with no placeholder content.
- [x] Contracts contain all data needed by visual production and independent audit.
- [x] Skill explicitly rejects direct publishing and fabricated evidence.
- [x] Skill routes to installed generators/diagram tools but implements no provider wrapper.
- [x] Detailed reference has no duplicated normative rule that can drift from `SKILL.md`.

## Risk Assessment

- **Trigger overlap:** generic image requests may activate both skills. Signal: visual skill handles isolated artwork with no article context. Response: narrow description to editorial/article orchestration and delegate raster execution explicitly.
- **Brand drift:** generated styles conflict despite shared identity. Signal: forward tests depart from the live palette, typography, contrast, or geometry. Response: tighten shared constants; do not add category variants without real-article evidence.
- **Contract bloat:** every brief becomes expensive. Signal: repeated unused fields. Response: keep only required core fields and conditional details in the reference.
- **Unsafe cover crop:** a social hero loses its subject or labels on homepage cards. Signal: focal content falls outside the declared safe area at responsive sizes. Response: mark it homepage-unsuitable and use the category-gradient fallback; do not add a second content field without evidence.

## Security Considerations

- Do not persist secrets, private source assets, customer data, or unlicensed references in prompts/manifests.
- Treat provenance paths and external references as untrusted input; validator phase will prevent unsafe traversal.

## Next Steps

Phase 2 implements routing, deterministic validation, cover suitability, and integration edits against these contracts.

<!-- Updated: Validation Session 1 - added explicit interface metadata, non-public manifest policy, shared brand identity, and homepage cover metadata. -->
