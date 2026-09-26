---
phase: 1
title: "Rewrite blog-write"
status: completed
priority: P1
effort: "4h"
dependencies: []
---

# Phase 1: Rewrite blog-write

## Goal

The writer skill states hard rules once, treats structure as defaults, asks one Brief card, and optimizes for clarity the reader can retell.

## Files to Create / Modify

- Modify: `.agents/skills/blog-write/SKILL.md` (269 → ≈120 lines)
- Modify: `.agents/skills/blog-write/references/editorial-method.md` (669 → ≈250 lines)
- Modify: `.agents/skills/blog-write/references/vietnamese-punctuation.md` (452 → ≈80 lines)
- Light trim only: `project-contract.md`, `answer-generative-discovery.md`, `vietnamese-terminology.md`

## Requirements

- SKILL.md: `## Hard rules`, `## Defaults`, workflow 1 Brief card → 2 Research/SERP (shown) → 3 Outline + joints map (shown) → 4 Draft → 5 Lint & fix → 6 Links → 7 Visuals → 8 Audit (≤2 revise rounds) → 9 Draft PR + owner approval → 10 Publication verification.
- editorial-method.md headings (shared contract): `## Site identity`, `## Brief card`, `## Clarity tests`, `## Opening`, `## Structure`, `## Running example`, `## First-hand experience`, `## Research and evidence`, `## Linking`, `## Images`, `## Draft model`.
- Clarity tests: Retell, Picture, No drift, No dangling thought.
- vietnamese-punctuation.md headings: `## Writer basics` (≤10 lines), `## Replacement table`, `## Licensed uses`, `## Lint and fix`.
- Brief card hard stops only: missing identity/fields, YMYL, SERP-vs-audience conflict, first-hand `có` without detail. Draft model defaults to the running model; no model-name catalog.
- Preserve identity loading, anti-fabrication, source verification, E-E-A-T as evidence, AEO/GEO applicability, `draft: true` until PASS, no merge/deploy, reverse cluster links, terminology lexicon, immediate `blog-visuals` call after the draft.

## Implementation Steps

1. Read current files fully.
2. Write SKILL.md tiers and workflow; link details to references.
3. Rewrite editorial-method.md under the contract headings; drop incident phrase lists and duplicated punctuation/sapo/image text.
4. Shrink vietnamese-punctuation.md to the four headings with core examples.

## Todo

- [x] SKILL.md rewritten
- [x] editorial-method.md rewritten
- [x] vietnamese-punctuation.md rewritten

## Success Criteria

Contract headings present; preserved rules intact; sizes approximately met; no incident phrase lists or model catalog.

## Verification

- Anchor and link check in Phase 4.
- `author-identity.test.ts` portability checks pass.

## Risk Assessment

- Losing a rule the owner relied on → Phase 5 reading comparison; any regression becomes a corpus case rather than a new prose rule.
