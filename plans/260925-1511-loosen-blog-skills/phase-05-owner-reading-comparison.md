---
phase: 5
title: "Owner reading comparison"
status: needs-decision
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

- [x] Briefs chosen
- [x] Pairs drafted
- [x] Owner verdicts recorded
- [ ] Regressions resolved or accepted — owner decision pending; see [comparison.md](reports/comparison.md#quyết-định-cần-chủ-site)

## Outcome (2026-09-26)

Success criterion **not met**: the owner preferred the old skills in 2/3 pairs, and the third pair was mixed but leaned old. Blind `blog-audit` results: new drafts REVISE ×3 (one MAJOR each), old drafts PASS ×2 and REVISE ×1. No hard-rule break. Details, including the recurring patterns in the new drafts: [reports/comparison.md](reports/comparison.md).

## Success Criteria

Owner prefers the new drafts in the majority of pairs, and no new draft has a Trust or hard-rule regression.

## Verification

- `comparison.md` lists each pair, verdict, and audit result.

## Risk Assessment

- Small sample → treat as a sanity check, not proof; revisit after three real articles.
