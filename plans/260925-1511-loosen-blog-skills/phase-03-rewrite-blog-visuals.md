---
phase: 3
title: "Rewrite blog-visuals"
status: completed
priority: P2
effort: "2h"
dependencies: []
---

# Phase 3: Rewrite blog-visuals

## Goal

Images exist because the reader needs a picture, not to meet a quota; style choice no longer blocks production.

## Files to Create / Modify

- Modify: `.agents/skills/blog-visuals/SKILL.md` (139 → ≈100 lines)
- Modify: `.agents/skills/blog-visuals/references/editorial-visual-system.md` (290 → ≈200 lines)
- Light trim if conflicting: `.agents/skills/blog-visuals/references/explainer-sketchnote.md`
- Unchanged: `scripts/validate-visual-manifest.mjs`, manifest schema, `layout-catalog.md` structure

## Requirements

- Need-based count: representative image after the sapo plus one visual per hard concept, mechanism, sequence, or comparison; ~1 per 600 words is a sanity guide; `no-visual` with a reason instead of padding.
- Keep licensed slots and placement bans.
- Style: recommend one `styleVariant` with a one-line reason, mention the other two, proceed unless the owner asked to confirm. Images still shown in chat before audit.
- Keep accuracy routing, anti-fabrication, current Claude Opus model writes the final raster prompt (owner 2026-09-25: name "Opus", not a version; validator accepts any `Claude Opus[ N.N]`), constraint packet, inspection, alt/caption voice, `ogImage` rule, manifest + validator, `blocked` stays blocked.
- Caption/alt punctuation links to `blog-write/references/vietnamese-punctuation.md#writer-basics`.

## Implementation Steps

1. Rewrite count/slot section as need-based.
2. Replace the blocking style handoff with recommend-and-proceed in SKILL.md and explainer-sketchnote.md.
3. Remove restated punctuation and running-example rules; link instead.

## Todo

- [x] SKILL.md rewritten
- [x] editorial-visual-system.md trimmed
- [x] explainer-sketchnote.md handoff aligned

## Success Criteria

No quota formula presented as a gate; style is not a blocking stop; all preserved rules present.

## Verification

- Visual validator tests pass in Phase 4.

## Risk Assessment

- Fewer images on long articles → representative image stays required and hard concepts require a visual.
