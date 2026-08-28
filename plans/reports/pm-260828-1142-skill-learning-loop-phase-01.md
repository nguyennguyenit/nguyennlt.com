# Skill learning loop — Phase 1 completion

- Plan: [Skill learning loop and ELI10 refactor](../260827-1837-skill-learning-loop/plan.md)
- Phase: [Freeze baseline and define eval contracts](../260827-1837-skill-learning-loop/phase-01-baseline-and-eval-contracts.md)
- Phase 1: Completed (`16/16` checklist items)
- Plan: In progress; Phase 2 and Phase 3 remain pending
- Branch: `codex/skill-learning-loop`

## Freeze envelope

| Field             | Value                                                              |
| ----------------- | ------------------------------------------------------------------ |
| Commit            | `8c84bf988489534eef11bc3e79516b8494502a94`                         |
| Tree              | `eac83ef9729fd33e98403a4b9ad3aa34b14e1dd1`                         |
| Parent            | `7e2317869a8cff0b63ad8564c43f710e24f72c20`                         |
| Approved paths    | 14                                                                 |
| Aggregate SHA-256 | `e6aaf4488289228fb0667f4ea70db6bd27951c064f9bfcfef34c52b245715a53` |

Manifest algorithm: sort paths lexicographically by repo-relative path. For each file, emit one UTF-8 line `<lowercase-sha256><two spaces><path><LF>`. SHA-256 the concatenated bytes, including the final LF.

| SHA-256                                                            | Repo-relative path                                                              |
| ------------------------------------------------------------------ | ------------------------------------------------------------------------------- |
| `99c3d2e5b195c72f28b8408b0149996395ddcdb8b0733e57293f64920e595dba` | `plans/260827-1837-skill-learning-loop/phase-01-baseline-and-eval-contracts.md` |
| `d652eeb4b05131262c439363c64c183f0d5ffaf4fa62d216269156b4d8047865` | `scripts/lib/skill-learning-contract.mjs`                                       |
| `d6c0494a42d24bf9971f97ede0ed483bc087c0795c10f33dcfcf65aca4626846` | `scripts/lib/skill-learning-evaluators.mjs`                                     |
| `d813c1e70f502175cf3c99e8e4f85d6571bc4e43aa7e32137426ef5bed5caede` | `tests/fixtures/skill-learning/agent-loop-thought-accepted.txt`                 |
| `f04ddacf4d542dc8446c6c66162f41e5929623a18c48061c7fafb58acc73c2e4` | `tests/fixtures/skill-learning/agent-loop-thought-failure.txt`                  |
| `e23bc7fb6793ffa250e637e85ac64c9f845e13509c138d6343199d05067deff2` | `tests/fixtures/skill-learning/ai-agent-opening-accepted.txt`                   |
| `5dd0993a68bf50ee11f36a5e2654f17f0e2ed4a5807b2ba3ca3009f7435147d7` | `tests/fixtures/skill-learning/ai-agent-opening-failure.txt`                    |
| `b5653122dd3290d8bce21f4cfad7ce810e9d39d33b345805571d2f3bf33fb65c` | `tests/fixtures/skill-learning/blocked-visual-decision.json`                    |
| `bd89e130e73da4f7262fe7cd3359459feacbbf5bca4e8fb0161d2bb62c8180b6` | `tests/fixtures/skill-learning/corpus-v1.json`                                  |
| `a098168a5ac522705fad26824e627b9adc2a48adeb00e635647a4bd04d7ebe43` | `tests/fixtures/skill-learning/security-opening-initial.txt`                    |
| `da04c06d21f8e4a14c83639e1c3663f39c5b4808669ee4d611e45161a5543e61` | `tests/fixtures/skill-learning/security-opening-revised.txt`                    |
| `843ac7a46f6f282ec33574e862d9afadaa541827edef09beac8c3186c2b469a4` | `tests/unit/blog-audit-analyzer.test.ts`                                        |
| `8b6172b64afa2fda217210704b6066b910425d551830a2427687f5fca2bc1b24` | `tests/unit/skill-learning-evidence.test.ts`                                    |
| `6a6612e979e1892d82e47fffec91ecc9552a595a55ad5fcfdbcccf6ba8ab2472` | `tests/unit/skill-learning-loop.test.ts`                                        |

## Worktree evidence

| Root                                                                                 | Realpath SHA-256                                                   | Evidence                                                                                                                           |
| ------------------------------------------------------------------------------------ | ------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------- |
| Baseline: `/Users/plateau/Project/worktrees/nguyennlt.com-skill-learning-baseline`   | `db6c14004295026a8d169fec1d1d745f20b6594115a6ce7c96a74a2e36ca7c72` | Detached at exact freeze commit/tree; clean; Git-worktree locked; `chmod -R a-w`; zero owner-writable entries; touch probe denied. |
| Candidate: `/Users/plateau/Project/worktrees/nguyennlt.com-skill-learning-candidate` | `6bcfb9f7a5199d5c9762aeff83c4821f6d0c75375e23d0be674a9311d7a3c830` | Detached at exact freeze commit/tree; clean; disposable; currently writable by design until candidate production. Not immutable.   |

Baseline limitation: the owner or a privileged process can restore write permission. Phase 2 must still enforce and attest the runtime sandbox; Phase 1 supplies contract-level rejection, not production runtime isolation.

## Verification

| Gate                     | Result                                             |
| ------------------------ | -------------------------------------------------- |
| Focused tests            | `28/28`                                            |
| Full tests               | `214/214`                                          |
| Astro check              | 144 files; 0 errors; 0 warnings; 10 existing hints |
| Lint                     | Pass                                               |
| Build                    | Pass; 39 pages                                     |
| Visual                   | `12/12`                                            |
| Skill mirrors            | Pass                                               |
| Prettier and diff checks | Pass                                               |
| Integrity                | 18 skills; 8 evaluators; 12 replay artifacts       |
| Independent review       | GO `9.7/10`; no findings                           |

## WIP and docs impact

Original checkout `/Users/plateau/Project/nguyennlt.com`: no tracked or staged diff; exactly three pre-existing untracked WIP entries preserved:

- `plans/260826-1653-rewrite-security-ai-agent/`
- `plans/reports/blog-audit-260826-0050-security-cho-ai-agent.md`
- `plans/reports/visual-manifest-260826-0020-security-cho-ai-agent.json`

No evergreen docs update. Phase 1 is internal contracts and eval fixtures; plan and report own completion status.

## Unresolved questions

- None.
