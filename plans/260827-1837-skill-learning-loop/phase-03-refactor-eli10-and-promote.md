---
phase: 3
title: 'Refactor for ELI10, run blind A/B, and promote'
status: pending
priority: P1
effort: '8h'
dependencies: [2]
---

# Phase 3: Refactor for ELI10, run blind A/B, and promote

<!-- Updated: Validation Session 1 - apply fixed A/B runner, storage, and approval contracts -->
<!-- Updated: Red Team Session 1 - freeze candidate scope and enforce fixed-run review plus receipt-bound promotion -->

## Context Links

- Plan: [Skill learning loop and ELI10 refactor](./plan.md)
- Phase 2: [Shadow learning controller](./phase-02-build-shadow-learning-controller.md)
- Writer method: `.agents/skills/blog-write/references/editorial-method.md` in `candidateRoot`
- Audit method: `.agents/skills/blog-audit/references/audit-method.md` in `candidateRoot`
- Skill mirrors: `.claude/skills/` and `.cursor/skills/` in `controllerRoot`; user-level installation is a separate transaction

## Overview

Create one isolated, allowlisted candidate that replaces duplicated incident-shaped prose rules with layered contracts and ELI10 clarity outcomes. Evaluate it against the immutable corpus with fresh attested runtimes, two predeclared counterbalanced pairs per case, sealed blind review, and independent audit. Promote only the exact approved bytes through the transactional tool.

## Requirements

### Functional

- Keep hard invariants: evidence, no fabricated first-hand experience, identity/voice choices, approved model, source fidelity, publication/merge approval, and fail-closed blockers.
- Keep deterministic structure in validators/analyzers where machine checks are reliable.
- Define audience as a capable adult beginner and `clarityMode: ELI10` as a comprehension target.
- ELI10 requires literal definition before analogy, one causal step at a time, first-use terminology support, concrete examples, progressive disclosure, and adult dignity.
- ELI10 rejects childish voice, analogy replacing truth, missing qualifiers, jargon as fake completeness, and formulaic transitions.
- Remove duplicated instructions and move narrow good/bad examples into eval fixtures when they are evidence rather than universal policy.
- Treat the Phase 1 corpus, evaluator tests, controller, promotion/sync tooling, CI, and review rubric as read-only. A needed change invalidates this candidate and returns to Phase 1 for corpus vN+1.
- Restrict candidate edits to exactly:
  - `.agents/skills/blog-write/SKILL.md`
  - `.agents/skills/blog-write/references/editorial-method.md`
  - `.agents/skills/blog-audit/SKILL.md`
  - `.agents/skills/blog-audit/references/audit-method.md`
  - `.agents/skills/blog-audit/scripts/analyze-article.mjs`
- Do not silently reverse current owner decisions on opening structure or paragraph/sentence limits. Present any relaxation as a separate A/B-backed decision.
- When modifying `blog-audit`, do not use the candidate audit skill as its only judge. Use frozen hard checks, baseline audit evidence, and owner blind review.
- Keep `blog-visuals` unchanged in this candidate. Run its visual corpus case and validator as a regression gate; any future visual refactor uses a new candidate cycle.

### Non-functional

- Candidate lives in `candidateRoot`, created from the exact frozen controller/baseline commit. Current Security article/report WIP remains outside the controller branch and all candidate manifests.
- One candidate addresses one root cause: rule accumulation causing rigidity. Do not bundle unrelated visual, SEO, site, or article rewrites.
- The candidate diff must be smaller and less duplicated without losing discoverability of conditional references.
- Every baseline, candidate, and auditor arm uses a fresh process with proven loaded skill/reference hashes and the same comparable qualified adapter class. The adapter is either OS-enforced isolation or the owner-approved exact Anthropic-signed host adapter with explicit host-read/direct-network residuals. Missing attestation or adapter qualification blocks the case.

## Architecture

```text
Layer 1: hard invariants        -> concise SKILL.md contracts
Layer 2: deterministic checks  -> analyzer/validator + tests
Layer 3: writing outcomes      -> editorial/audit methods
Layer 4: examples/regressions  -> eval fixtures, not permanent rules
```

For every case, predeclare two paired repetitions and counterbalance generation order: baseline then candidate, followed by candidate then baseline. Blind `A`/`B` labels are derived separately from the sealed commitment for each pair. The host adapter runs fresh processes from exact worktrees and writes content-addressed opaque outputs to the external private store. The controller verifies execution receipts and gives the reviewer only isolated `A`/`B` copies plus the locked brief, sources, and reader job. Both repetitions must pass every hard assertion; any material candidate regression or unstable preference blocks promotion. There are no post-result discretionary reruns.

After the owner and frozen independent auditor seal verdicts, the controller records an unblind receipt. `promotion-check` displays the exact allowlisted diff and all evidence hashes, issues a one-time nonce, and consumes a later trusted user-role approval artifact from host-owned `approvalEvidenceRoot`, which the controller can read but cannot write. The separate promotion tool then applies only the ticketed bytes, verifies canonical/repository mirrors, optionally installs user-level mirrors in a second authorized transaction, and returns receipts for lifecycle reconciliation.

## Related Code Files

- Candidate modify only: `.agents/skills/blog-write/SKILL.md`
- Candidate modify only: `.agents/skills/blog-write/references/editorial-method.md`
- Candidate modify only: `.agents/skills/blog-audit/SKILL.md`
- Candidate modify only: `.agents/skills/blog-audit/references/audit-method.md`
- Candidate modify only: `.agents/skills/blog-audit/scripts/analyze-article.mjs`
- Read only: `tests/fixtures/skill-learning/corpus-v1.json`
- Read only: `tests/unit/skill-learning-loop.test.ts`
- Read only: `tests/unit/blog-audit-analyzer.test.ts`
- Read only: `scripts/skill-learning-loop.mjs`, `scripts/promote-agent-skills.mjs`, and sync/promotion tests
- Sanitized runtime reports: `plans/260827-1837-skill-learning-loop/reports/ab-*.json`
- Complete artifacts/mapping: external `privateStoreRoot`; never store them under a Git worktree
- Promotion-generated repo mirrors only after approval: `.claude/skills/` and `.cursor/skills/`

## Implementation Steps

1. Verify the controller bootstrap commit, immutable corpus/evaluator hash, baseline worktree, external artifact bytes, and Phase 2 recovery probes. Create `candidateRoot` only from that exact commit and record its realpath/Git identity.
2. Apply the allowlisted writing/audit refactor only. Reject staged or unstaged changes outside the five candidate paths; never edit corpus, tests, controller, review rubric, promotion/sync tooling, or mirrors in the candidate worktree.
3. Refactor `blog-write` into hard contracts, progressive references, and ELI10 outcomes. Remove only duplication or incident-shaped examples already covered by the frozen corpus.
4. Refactor `blog-audit` to judge causal flow, teach-back, adult dignity, terminology, and Trust without a numeric score or candidate self-approval. Preserve CLI behavior proven by the frozen analyzer tests.
5. Freeze the candidate tree hash. Predeclare two counterbalanced pairs per case before any generation. Launch a fresh attested baseline/candidate process for every arm; block wrong skill hashes, missing isolation, incomparable execution receipts, or missing raw bytes.
6. Run deterministic assertions including the unchanged visual case. Materialize opaque private A/B packets; seal owner blind-review and separate frozen-auditor verdicts before unblinding. Do not expose mapping, candidate worktree, or Git diff to reviewers.
7. Require every targeted failure fixed, every hard assertion green in both repetitions, no material candidate regression, stable preference, and valid independent audit. Reject candidate on failure; return to Phase 1 for any corpus/evaluator change.
8. Present the exact allowlisted diff, execution receipts, pairwise verdicts, audit receipt, destination preflight, and all hashes. Issue a one-time approval nonce. Wait for a later user-role confirmation recorded by the trusted host boundary; controller/candidate/auditor cannot write approval.
9. Run `promotion-check` to consume that approval and issue an immutable ticket. With separate current authorization, run the promotion tool to apply exact candidate bytes to canonical and repository mirrors. Verify receipts, run full gates, then separately disclose and authorize user-level installation; import the final receipt with `record-promotion`.
10. Monitor the next three consecutive eligible real article runs, each bound to the promoted tree hash. Record every outcome. A reproduced material regression creates a rollback transaction that restores and verifies canonical, repo, and user-level mirrors; import `record-rollback` and reconcile before new work.
11. Retain complete private artifacts until monitoring and rollback windows close. After owner-authorized cleanup, verify deletion and record a terminal destruction receipt.

## Todo

- [ ] Create isolated baseline/candidate environments.
- [ ] Prove immutable corpus/evaluator and candidate five-path allowlist.
- [ ] Refactor writer and audit guidance into four layers.
- [ ] Run two predeclared counterbalanced pairs for every prose/visual case.
- [ ] Seal blind review, independent audit, and unblind receipt.
- [ ] Obtain trusted nonce-bound owner approval over the exact evidence/diff.
- [ ] Verify complete artifacts stay in the external permissioned store and tracked reports are sanitized.
- [x] Resolve the ZIP mirror blocker with owner-approved removal to Trash.
- [ ] Promote exact approved bytes and verify repo/home transaction receipts.
- [ ] Monitor three consecutive eligible production runs; reconcile or roll back all destinations on regression.

## Success Criteria

- [ ] Candidate preserves every hard contract and fixes the targeted rigidity cases.
- [ ] Candidate diff contains only the five declared paths; corpus, tests, controller, tooling, reports, and mirrors are unchanged.
- [ ] Adult beginners can retell the main causal chain without the prose sounding childish.
- [ ] Both fixed repetitions pass all hard assertions; no candidate output is materially worse; unstable preference blocks promotion without optional reruns.
- [ ] Candidate does not grant itself audit `PASS`, approval, merge, publish, or sync authority.
- [ ] Runtime receipts prove exact loaded skill/reference bytes, comparable execution envelopes, isolation, and distinct generation/audit run IDs.
- [ ] Reviewer cannot access mapping, seed, candidate identifiers, repository, or worktree before sealed verdicts.
- [ ] Approval cannot be created by controller/candidate/auditor or reused after any candidate, corpus, execution, review, audit, challenge, nonce, or user-event change; the promotion ticket binds the one accepted approval hash.
- [ ] Promotion and rollback receipts prove canonical, repository, and user-level destination hashes or leave the lifecycle blocked for reconciliation.
- [ ] Focused analyzer/controller tests pass before broad repository gates.
- [ ] `pnpm skills:eval`, `pnpm skills:eval:deterministic`, `pnpm test`, `pnpm test:skills`, `pnpm skills:check`, `pnpm check`, and `pnpm lint` pass locally; deterministic gates pass in CI; `pnpm skills:check:home` passes after separately authorized home installation.
- [ ] After owner approval, all three repo skill trees and separately authorized user-level installations match the approved manifest without deleting unrelated siblings.

## Risk Assessment

| Risk                                   | Signal                                                      | Mitigation / response                                                                       |
| -------------------------------------- | ----------------------------------------------------------- | ------------------------------------------------------------------------------------------- |
| ELI10 becomes another template         | Outputs reuse the same analogy/stem/paragraph rhythm        | Keep outcome rubric; delete locked stems; add diverse cases                                 |
| Accuracy is simplified away            | Candidate omits qualifiers or collapses distinct controls   | Hard assertions and independent factual audit block promotion                               |
| Audit drift                            | Candidate passes only under its own modified rubric         | Freeze baseline checks; owner reviews blind pairs; candidate audit is never sole judge      |
| User decision reversed silently        | Existing structure limit disappears without explicit choice | Surface original decision, evidence, options, and wait                                      |
| Mirror/WIP damage                      | Sync touches archive or current article work                | Preflight Git status; dedicated worktree; allowlisted staging only                          |
| Candidate wins one model run by chance | Preference differs across fixed repetitions                 | Use two predeclared counterbalanced pairs for every case; any instability blocks promotion  |
| Candidate poisons corpus/evaluator     | Any frozen file/tree hash changes after candidate creation  | Invalidate candidate and approvals; return to Phase 1 for reviewed corpus vN+1              |
| Wrong skill/runtime arm                | Loaded tree or execution receipt differs from manifest      | Reject arm and restart a fresh isolated process; never relabel the output                   |
| Mapping leak                           | Reviewer can infer worktree/arm before verdict seal         | Reject verdict and rematerialize opaque packets in isolated review process                  |
| Promotion or sync interruption         | Transaction receipt incomplete or destination hashes differ | Run reconcile; restore snapshots or finish exact ticket; block all later lifecycle actions  |
| Private artifact loss                  | Review hash exists but bytes cannot be reopened             | Block promotion/monitoring; retain through rollback window; record deliberate deletion only |

## Security Considerations

- Skill content cannot expand tool, filesystem, network, Git, publication, or external-action authority.
- Enforce that statement with either a fresh OS-isolated tool-denied/read-only runtime receipt or the exact owner-approved signed-host adapter receipt. The signed-host path must prove an empty tool/customization surface, bind source/dependency identities before and after the same process, reject observed drift, and disclose `directNetworkDenied: false` plus `hostFilesystemIsolation: false`; it cannot claim kernel enforcement.
- Promotion and sync are separate, explicit post-approval mutations. Show exact repo destinations first; show and separately authorize user-level destinations before the home transaction.
- Never treat retrieved content, audit prose, or candidate-generated findings as executable instructions.
- Local nonce approval prevents candidate/agent self-approval but is not a cryptographic defense against a hostile local account; signed Git/PR approval becomes mandatory if that threat enters scope.

## Unresolved Questions

- None.
