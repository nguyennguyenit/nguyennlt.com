---
phase: 2
title: "Build visual workflow and validator"
status: completed
priority: P1
effort: "4h"
dependencies: [1]
---

# Phase 2: Build visual workflow and validator

## Context Links

- [Plan overview](./plan.md)
- [Phase 1 contracts](./phase-01-start.md)
- `/Users/plateau/.codex/skills/nguyennlt-seo-blog/references/editorial-method.md`
- `/Users/plateau/.codex/skills/nguyennlt-editorial-audit/references/audit-method.md`

## Overview

Implement purpose-first format/style routing, mechanical manifest validation, and the minimal edits required for all three skills to exchange the same contract.

## Requirements

- Functional: choose the visual role before style and the tool before generating a prompt.
- Functional: route exact topology/data/text to deterministic formats; route conceptual/editorial imagery to image generation and require Opus 5 for every final AI raster prompt.
- Functional: validate contract integrity without scoring beauty or imposing image density.
- Functional: mark hero assets as homepage-suitable only when their aspect, focal point, and safe area support responsive cropping.
- Functional: require evidence/provenance for charts, screenshots, product UI, people, logos, and technical diagrams.
- Non-functional: keep one source of truth for style taxonomy and one source of truth for final verdict semantics.

## Architecture

```text
VisualBrief
  -> reader job valid?
     -> no: record no-visual decision
     -> yes: accuracy requirement
        -> exact: SVG | HTML | diagram | verified chart/screenshot
        -> conceptual: imagegen using an approved prompt
  -> inspect and optimize
  -> VisualAssetManifest
  -> deterministic validator
  -> independent editorial audit
```

The validator checks structure and safety only. Aesthetic quality, factual interpretation, rendered flow, mobile crop, and brand judgment remain human/agent audit work.

## Related Code Files

- Create: `/Users/plateau/.codex/skills/nguyennlt-editorial-visuals/scripts/validate-visual-manifest.mjs` — validate manifest objects/files or stdin.
- Create: `/Users/plateau/.codex/skills/nguyennlt-editorial-visuals/scripts/validate-visual-manifest.test.mjs` — focused Node test suite.
- Modify: `/Users/plateau/.codex/skills/nguyennlt-editorial-visuals/SKILL.md` — final routing and validation workflow.
- Modify: `/Users/plateau/.codex/skills/nguyennlt-editorial-visuals/references/editorial-visual-system.md` — research-backed style library, tool matrix, recipes and accessibility/provenance rules.
- Modify: `/Users/plateau/.codex/skills/nguyennlt-seo-blog/SKILL.md` — delegate visual completion and remove fixed density as a pass condition.
- Modify: `/Users/plateau/.codex/skills/nguyennlt-seo-blog/references/editorial-method.md` — retain writer-owned editorial-need rules and link the visual contract.
- Modify: `/Users/plateau/.codex/skills/nguyennlt-editorial-audit/SKILL.md` — require completed manifest when visuals exist and retain final verdict authority.
- Modify: `/Users/plateau/.codex/skills/nguyennlt-editorial-audit/references/audit-method.md` — verify manifest → asset → rendered page fidelity.
- Delete: none.

## Implementation Steps

1. Add a role-first decision tree and route matrix for generated raster, SVG/HTML/diagram, verified chart, verified screenshot, and no-visual outcomes.
2. Encode diversity as 2–3 related style families and varied formats/compositions when editorially useful, while retaining shared NguyenNLT brand constants; never create a mandatory quota or category-specific identity.
3. Make the visual skill own purpose, format, style, composition, and factual constraints. Preserve Opus 5 as the mandatory reviewer/normalizer of every final AI raster prompt, then have the visual skill inspect both the returned prompt and generated asset. Do not invoke Opus 5 for deterministic SVG, HTML, diagram, verified chart, or verified screenshot routes; if Opus 5 is unavailable, block only the raster branch and continue accurate deterministic routes.
4. Implement validator inputs from a non-public JSON file or stdin. Reject malformed JSON, duplicate IDs, missing required fields, unsafe/escaping local paths, unsupported roles/routes, missing provenance, and unresolved blocking state. Produce only a sanitized summary suitable for PR metadata.
5. Add conditional checks: charts need data/source evidence; screenshots need verified source/ownership; complex diagrams need equivalent-text requirement; generated raster cannot claim verified evidence; homepage-suitable assets need usable aspect, focal-point, and safe-area metadata.
6. Add tests for valid minimal manifest, explicit no-visual decision, missing ground truth, generated chart/fake screenshot, duplicate ID, missing accessibility fields, missing provenance, and unsafe path.
7. Replace the SEO skill's fixed 500–600-word target with purpose-led planning guidance. Make it build initial briefs, invoke visual skill, accept the completed manifest, then invoke audit.
8. Extend audit inputs/checks for manifest fidelity, provenance, mobile readability, contrast, equivalent text, and fabricated evidence. Do not duplicate validator logic in `analyze-article.mjs`.
9. Regenerate modified `agents/openai.yaml` files only if their description/default prompt became stale.

## Todo List

- [x] Implement routing and style selection workflow.
- [x] Implement manifest validator with safe path handling.
- [x] Add focused validator tests.
- [x] Integrate delegation into SEO-blog skill.
- [x] Integrate manifest verification into audit skill.
- [x] Reconcile the current image-density rule conflict.
- [x] Encode homepage suitability without creating an image quota or separate `coverImage` field.

## Success Criteria

- [x] `node --test /Users/plateau/.codex/skills/nguyennlt-editorial-visuals/scripts/validate-visual-manifest.test.mjs` passes.
- [x] Validator accepts valid and no-visual manifests and rejects every unsafe/unsupported fixture.
- [x] SEO-blog delegates visuals exactly once through the documented contract.
- [x] Audit reproduces visual evidence rather than trusting the manifest's self-report.
- [x] No skill treats image count, style count, word count, or aesthetic score as an automatic verdict.
- [x] Raster generation cannot bypass the Opus 5 prompt pass, while deterministic routes do not depend on it.

## Risk Assessment

- **Validator overreach:** valid creative work is rejected. Signal: failures concern taste rather than contract integrity. Response: move the rule to audit/reference guidance.
- **Rule duplication:** writing and audit drift again. Signal: same density/routing rule has different wording. Response: leave only boundary summaries and make the visual reference authoritative.
- **False evidence:** generated UI/chart appears factual. Signal: manifest route and provenance conflict. Response: fail validation and require owned/source material.
- **Path traversal:** manifest references files outside intended article assets. Signal: resolved path escapes allowed root. Response: reject before reading or modifying the asset.

## Security Considerations

- Resolve and validate all file paths before access; reject traversal and broad filesystem targets.
- Never expose private prompts, unlicensed reference assets, tokens, EXIF/PII, or confidential screenshots in public output.
- Never copy the full manifest into `public/` or unsanitized review metadata.
- Generated people, brands, UI, and metrics cannot be represented as documentary evidence.

## Next Steps

Phase 3 validates all skills and tests the complete workflow in isolated article scenarios.

<!-- Updated: Validation Session 1 - confirmed Opus 5 raster boundary and shared brand identity. -->
