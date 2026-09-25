---
phase: 2
title: "Rewrite blog-audit"
status: completed
priority: P1
effort: "3h"
dependencies: []
---

# Phase 2: Rewrite blog-audit

## Goal

Audit judges reader impact and Trust, not form: severity by consequence, clarity tests as the editorial core, analyzer output as evidence.

## Files to Create / Modify

- Modify: `.agents/skills/blog-audit/SKILL.md` (192 → ≈110 lines)
- Modify: `.agents/skills/blog-audit/references/audit-method.md` (579 → ≈250 lines)
- Unchanged: `.agents/skills/blog-audit/scripts/analyze-article.mjs`

## Requirements

- Keep independence, read-only first pass, finding format (Severity/Location/Evidence/Impact/Action), PASS/REVISE/BLOCK, output skeleton, deterministic evidence commands.
- Severity model: `BLOCKER` = false/unsafe claim, fabrication, deceptive authorship, unresolved YMYL/Trust. `MAJOR` = hard-rule break, reader misled or lost on the primary intent, repeated lint pattern. `MINOR` = unexplained default deviation that still reads fine, isolated lint leftovers, polish. Punctuation alone never `BLOCK`.
- Clarity pass: audit writes the 3–5 step retell and names concepts without a picture.
- Factual/source audit, E-E-A-T, SEO/AEO/GEO sections not weakened.
- Link to `blog-write/references/editorial-method.md#clarity-tests`, `#opening`, `#structure`, `#running-example`, `#linking`, `#images`, and `vietnamese-punctuation.md#lint-and-fix`.

## Implementation Steps

1. Replace the analyzer-defect enumeration in SKILL.md with "analyzer is evidence; apply the severity model".
2. Rewrite audit-method sections 2, 3, 5, 6, 7, 12 per requirements; trim duplication in 9–10.
3. Remove format-only `MAJOR` rules (sapo count, missing bridge, missing FAQ, image quota) and incident phrase lists.

## Todo

- [x] SKILL.md rewritten
- [x] audit-method.md rewritten
- [x] Anchors resolve against the new editorial-method headings

## Success Criteria

Severity model matches plan decisions; Trust sections intact; sizes approximately met.

## Verification

- `node .agents/skills/blog-audit/scripts/analyze-article.mjs <live article>` output unchanged versus `origin/main`.
- Anchor check in Phase 4.

## Risk Assessment

- Too-loose audit lets confusing prose through → mitigated by the clarity tests being `MAJOR` on the primary thread.
