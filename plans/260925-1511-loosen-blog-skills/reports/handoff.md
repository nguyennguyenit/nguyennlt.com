# Handoff — loosen blog skills (2026-09-25)

Read this instead of the originating session transcript. That session ran in the `nguyennlt.com-skill-learning-loop` Orca worktree, which is scheduled for removal.

## State

- **PR:** [#44](https://github.com/nguyennguyenit/nguyennlt.com/pull/44), draft, branch `codex/loosen-blog-skills` (worktree `/Users/plateau/Project/worktrees/nguyennlt.com-loosen-blog-skills`).
- **Plan:** [plan.md](../plan.md). Phases 1–4 and 6 completed; Phase 5 (owner reading comparison) pending.
- **Old plan:** `260827-1837-skill-learning-loop` is `paused` (commit `004e03e` on local branch `codex/skill-learning-loop`). Full history archived as tag `archive/skill-learning-loop-v1` on GitHub.
- **Old private store** (`~/Library/Application Support/nguyennlt.com/`, learning-loop artifacts, approvals, controller markers): moved to Trash on owner instruction, 2026-09-25.

## Owner decisions

1. Two real stops: Brief card (`ok`, edit, or skip) and the PR.
2. Sapo, H2→H3 bridge, FAQ, image density are defaults; a stated reason passes.
3. Punctuation is lint: analyzer warns, agent fixes before audit; never `BLOCK`.
4. YMYL: Brief card `Rủi ro chủ đề` line needs an explicit reply; unqualifiable YMYL (dosing, personal legal/tax advice, specific investment picks) stops; audit `BLOCKER` otherwise.
5. `blog-visuals` names the current Claude Opus (`--model opus`); validator accepts `Claude Opus[ N.N]`.
6. Portable skills say "the owner"/"chủ site".
7. Audience/funnel/persona drift and a lead written as a heading stay `MAJOR`.
8. Light learning loop: `data/editorial-learnings.jsonl` + `blog-write/references/learning-loop.md`; no skill edits during a run; promotion via owner-approved skill PR; revert if no improvement within three articles.

## Next steps

1. Phase 5 (optional before merge): draft 2–3 briefs with old skills (`origin/main`) and new skills (this branch), same model; owner reads A/B blind; record in `reports/comparison.md`. Keep drafts out of `src/content/blog/`. Corpus cases: `git checkout archive/skill-learning-loop-v1 -- tests/fixtures/skill-learning/` (do not commit them unless needed).
2. Owner merges PR #44 after CI passes.
3. In `/Users/plateau/Project/nguyennlt.com`: `git pull`, `bash scripts/sync-agent-skills.sh`, `bash scripts/sync-agent-skills.sh --check`. This installs to `~/.claude|.codex|.cursor/skills` where those exist.
4. From a session **outside** the old worktree: remove worktrees `nguyennlt.com-skill-learning-loop`, `nguyennlt.com-skill-learning-baseline` (`git worktree unlock` first), `nguyennlt.com-skill-learning-candidate` (prefer `orca worktree rm` so Orca state stays consistent), then `git branch -D codex/skill-learning-loop`. Decide separately on untracked `plans/260906-*` and related `plans/reports/*` in the main checkout.

## Known pre-existing issue

`plans/visuals/multi-agent-orchestration-la-gi-visual-manifest.json` has `promptReviewedBy: null` on all imagegen decisions and fails the visual validator on `main` too.
