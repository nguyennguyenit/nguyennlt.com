---
title: Loosen blog skills and add a light learning loop
date: 2026-09-25
summary: "Rewrote blog-write/audit/visuals to hard rules + defaults + lint, added learning log, paused the attestation-heavy learning-loop plan"
---

# Loosen blog skills and add a light learning loop

## What happened
The skill-learning-loop plan (260827) spent ~10 days on runtime attestation and approval ingress; 0 lines of the target skills changed. A read-through showed the skills themselves over-constrained drafting: ~7 blocking questions, sapo/bridge/FAQ/image quota as MAJOR, incident phrase lists, punctuation duplicated in 5 files.

## Decision
Owner chose: two real stops (Brief card, PR); structure as defaults; punctuation as lint (analyzer warns, agent fixes, never BLOCK). New branch `codex/loosen-blog-skills` from origin/main; old plan paused. Markdown across the 3 skills went 3448 -> ~1960 lines. Added a light learning loop: `data/editorial-learnings.jsonl`, `blog-write/references/learning-loop.md`, audit `Learning notes`; no skill edits during a run, promotion via owner-approved PR, revert if no improvement in 3 articles.

## Verification
Repo mirrors synced (repo-only rsync; home skills untouched) and `--check` passes; vitest 173/173; skill script tests 13/13; lint and astro check clean; link/anchor check 0 broken; independent review found 4 default-vs-gate contradictions, all fixed. Deleted three wording-pin tests.

## Next steps
Phase 5: owner reads old vs new drafts on 2-3 briefs. After merge, owner runs the default sync script for user-level install.

> Historical work record — not durable authority. Prefer docs/specs/ADRs for current decisions.
