---
title: "Loosen blog skills for clarity and SEO"
description: "Rewrite blog-write, blog-audit, and blog-visuals so Trust rules stay hard, structure becomes defaults, and punctuation becomes lint."
status: in-progress
priority: P1
effort: "1.5d"
branch: codex/loosen-blog-skills
tags: [refactor, editorial, ai]
blockedBy: []
blocks: []
created: 2026-09-25
---

# Loosen blog skills for clarity and SEO

## Overview

The three editorial skills over-constrain drafting: about seven blocking questions before research, sapo/bridge/FAQ/image quota enforced as `MAJOR`, negative rules patched from single incidents, and punctuation duplicated in five files. This plan keeps evidence, Trust, and identity rules hard, turns structure into reader-judged defaults, and moves punctuation to the existing analyzer. Target reader outcome: an adult beginner reads easily, can picture each concept, and can retell the main causal chain; the page keeps the SEO structure needed to compete on Google.

Mode: `--parallel` (three disjoint skill folders). No research phase; the owner made the decisions below after a read-through of the current skills.

## Owner decisions (2026-09-25)

1. **Two real stops:** one Brief card (defaults pre-filled from site identity; `ok` or edit a line; skip accepts defaults) and the PR. Hard stops remain for missing identity, SERP-vs-audience conflict, first-hand `có` without detail, and YMYL (the Brief card risk line needs an explicit reply; unqualifiable YMYL stops). SERP matrix, outline, and style recommendation are shown, not blocking.
2. **Structure becomes defaults:** sapo 2–3 paragraphs, H2→H3 bridge, FAQ on "là gì" explainers, image density. A stated reason passes; audit flags reader confusion.
3. **Punctuation becomes lint:** writer gets ~10 lines; `analyze-article.mjs` warns; agent fixes before audit; leftovers `MINOR`, repeated pattern `MAJOR`, never `BLOCK`.

## Follow-up decisions (2026-09-25, after diff review)

- YMYL: `main` had no YMYL stop; keep "stop only when unqualifiable", add a `Rủi ro chủ đề` Brief card line that skip cannot accept, define unqualifiable with examples.
- `blog-visuals` names the current Claude Opus (`--model opus`), not a version; the validator accepts any `Claude Opus[ N.N]`.
- Portable skills say "the owner"/"chủ site", not the owner's name.
- Audience, funnel, persona drift and a lead written as a heading stay `MAJOR`.

## Rule tiers

| Tier | Content | Audit |
|---|---|---|
| Hard | Verified facts, no fabrication, Trust/YMYL, exact identity/disclosures, `Trả lời nhanh` first body element and never a heading, one H1, plain title/meta, last H2 closes the funnel job, `draft: true` until PASS, owner merges | `BLOCK`/`MAJOR` |
| Default | Sapo, bridge, FAQ, image density, running example | Reason passes; reader confusion `MINOR`/`MAJOR` |
| Lint | Punctuation, list markers, terminology glosses | Analyzer warns; agent fixes before audit |

## Phases

| # | Phase | Status |
|---|-------|--------|
| 1 | [Rewrite blog-write](./phase-01-rewrite-blog-write.md) | Completed |
| 2 | [Rewrite blog-audit](./phase-02-rewrite-blog-audit.md) | Completed |
| 3 | [Rewrite blog-visuals](./phase-03-rewrite-blog-visuals.md) | Completed |
| 4 | [Tests and mirror sync](./phase-04-tests-and-mirror-sync.md) | Completed |
| 5 | [Owner reading comparison](./phase-05-owner-reading-comparison.md) | Done — criterion not met; owner decision pending ([comparison](./reports/comparison.md)) |
| 6 | [Light learning loop](./phase-06-light-learning-loop.md) | Completed |
| 7 | Rules dataset: skills slimmed to workflow; rules in `data/editorial-rules.json` via `scripts/editorial.mjs` ([migration log](./reports/dataset-migration/merge-log.md)) | Completed; owner reading pending |

Phases 1–3 run in parallel with strict file ownership; phase 4 depends on 1–3; phase 6 depends on 1–2; phase 5 (owner reading) depends on 4 and 6.

## Cross-Plan Dependencies

| Relationship | Plan | Status |
|---|---|---|
| Supersedes Phase 3 of | `260827-1837-skill-learning-loop` (branch `codex/skill-learning-loop`) | paused |

## Success Criteria

- [ ] Each rule lives in one file; SKILL.md files link instead of restating.
- [ ] `blog-write` blocks only at the Brief card and PR (plus the four hard stops).
- [ ] Audit severity follows reader impact; punctuation alone never `BLOCK`.
- [ ] Analyzer and visual-validator behavior unchanged; their behavior tests pass.
- [ ] Repo mirrors match canonical (`bash scripts/sync-agent-skills.sh --check`).
- [ ] `pnpm test`, `pnpm check`, `pnpm lint` pass.
- [ ] Owner prefers the new skills on a side-by-side reading of 2–3 articles.

## Non-goals

No learning-loop infrastructure, analyzer rule changes, article rewrites, or user-level skill install (`~/.claude`, `~/.codex`, `~/.cursor`) without an explicit owner request.

<!-- slug: loosen-blog-skills -->
