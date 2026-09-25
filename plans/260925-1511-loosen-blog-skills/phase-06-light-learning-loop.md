---
phase: 6
title: "Light learning loop"
status: completed
priority: P1
effort: "1h"
dependencies: [1, 2]
---

# Phase 6: Light learning loop

## Goal

Every article leaves sanitized lessons in a log; accepted owner preferences apply from the next article; lessons reach the skills only through an owner-approved skill PR.

## Files to Create / Modify

- Create: `.agents/skills/blog-write/references/learning-loop.md` (rules, classes, entry format, promotion, stop rule)
- Create: `data/editorial-learnings.jsonl` (empty, append-only)
- Modify: `.agents/skills/blog-write/SKILL.md` (read `accepted` entries at the Brief card; step 11 Learn)
- Modify: `.agents/skills/blog-write/references/project-contract.md` (log path)
- Modify: `.agents/skills/blog-audit/SKILL.md` (`Learning notes` output section; audit stays read-only)

## Requirements

- No skill edits during an article run.
- Classes reuse the corpus-v1 taxonomy: `skill-gap`, `human-preference`, `tool-bug`, `execution-miss`, `model-variance`, `input-gap`, `external-failure`.
- Promotion: preference accepted at once; skill-gap after two articles (one for facts/Trust); tool-bug with a test; one root cause per skill PR; cadence every three published articles.
- Stop rule: revert a promoted change that does not reduce recurrences within three articles.
- No scripts, models, attestation, or approval infrastructure.

## Todo

- [x] Reference written
- [x] Log created and path registered
- [x] Writer and audit wired
- [x] Mirrors synced and links verified

## Success Criteria

A writer run can read `accepted` entries and append new ones using only the documented format; audit output proposes classes without writing files.

## Verification

- Link/anchor check across skills.
- `bash scripts/sync-agent-skills.sh --check`.
