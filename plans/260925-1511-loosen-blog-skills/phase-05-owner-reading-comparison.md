---
phase: 5
title: "Owner reading comparison"
status: pending
priority: P2
effort: "2h + owner reading"
dependencies: [4]
---

# Phase 5: Owner reading comparison

## Goal

The owner confirms, by reading, that the new skills produce clearer articles without losing Trust or SEO structure.

## Files to Create / Modify

- Create: `plans/260925-1511-loosen-blog-skills/reports/comparison.md` (links, verdicts, short reasons; no private drafts)

## Implementation Steps

1. Pick 2–3 briefs: one "là gì" TOFU explainer, one MOFU comparison, optionally one corpus-v1 case.
2. Draft each with the old skills (`origin/main`) and the new skills (this branch), same model.
3. Present each pair to the owner as A/B in shuffled order; record preference and reasons before revealing.
4. Run `blog-audit` (new) on both drafts; note any Trust or hard-rule regressions.

## Todo

- [ ] Briefs chosen
- [ ] Pairs drafted
- [ ] Owner verdicts recorded
- [ ] Regressions resolved or accepted

## Success Criteria

Owner prefers the new drafts in the majority of pairs, and no new draft has a Trust or hard-rule regression.

## Verification

- `comparison.md` lists each pair, verdict, and audit result.

## Risk Assessment

- Small sample → treat as a sanity check, not proof; revisit after three real articles.
