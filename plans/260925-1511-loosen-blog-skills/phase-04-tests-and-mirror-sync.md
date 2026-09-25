---
phase: 4
title: "Tests and mirror sync"
status: completed
priority: P1
effort: "1h"
dependencies: [1, 2, 3]
---

# Phase 4: Tests and mirror sync

## Goal

Remove tests that pin skill wording, keep behavior tests, sync repo mirrors, and pass repository gates.

## Files to Create / Modify

- Delete: `tests/unit/blog-write-draft-model.test.ts`, `tests/unit/blog-write-visuals-handoff.test.ts`, `tests/unit/hand-drawn-style-variants.test.ts` (wording pins only)
- Modify: `tests/unit/author-identity.test.ts` (drop wording test; keep identity loading, private-identity leak check, identity-path portability)
- Modify: `tests/unit/vietnamese-conjunction-punctuation.test.ts` (drop wording test; keep analyzer behavior test)
- Generated: `.claude/skills/`, `.cursor/skills/` from `.agents/skills/`

## Implementation Steps

1. Delete/trim wording tests (done before Phases 1–3 finished).
2. Copy canonical to repo mirrors only. `scripts/sync-agent-skills.sh` on `main` also writes `~/.claude|.codex|.cursor/skills` when those exist, so run the equivalent repo-only `rsync -a --delete --exclude .DS_Store` for the two mirrors; the owner runs the default script for user-level install after merge.
3. Run `bash scripts/sync-agent-skills.sh --check`.
4. Run `pnpm test`, `pnpm check`, `pnpm lint`, plus `node --test` for skill script tests.
5. Check every relative link and anchor across the three skills resolves.

## Todo

- [x] Remove wording-pin tests
- [x] Repo mirrors synced
- [x] `--check` passes
- [x] Test, check, lint pass
- [x] Links and anchors resolve

## Success Criteria

All commands exit 0; no user-level skill directory modified.

## Verification

- `bash scripts/sync-agent-skills.sh --check`
- `pnpm test && pnpm check && pnpm lint`
- `node --test .agents/skills/blog-visuals/scripts/*.test.mjs`
