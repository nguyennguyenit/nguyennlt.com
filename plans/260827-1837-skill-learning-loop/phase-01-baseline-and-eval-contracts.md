---
phase: 1
title: 'Freeze baseline and define eval contracts'
status: completed
priority: P1
effort: '6h'
dependencies: []
---

# Phase 1: Freeze baseline and define eval contracts

<!-- Updated: Validation Session 1 - define private artifact and owner approval provenance contracts -->
<!-- Updated: Red Team Session 1 - freeze corpus/runtime roots and add visual, CI, and approval contracts -->

## Context Links

- Plan: [Skill learning loop and ELI10 refactor](./plan.md)
- Current writer: `.agents/skills/blog-write/SKILL.md` under the selected controller commit
- Current audit: `.agents/skills/blog-audit/SKILL.md` under the selected controller commit
- Historical candidate: `src/content/blog/ai/2026-08-26-security-cho-ai-agent.md`
- Existing audit evidence: `plans/reports/blog-audit-260827-0348-security-cho-ai-agent.md`

## Overview

Bootstrap a tracked controller branch without current article/report WIP, freeze immutable baseline/corpus/evaluator bytes, and convert verified historical failures into a small sanitized golden set. Define what may become a durable lesson before any candidate worktree exists.

## Requirements

### Functional

- Define versioned `EvalCase`, `CorpusManifest`, `LearningEvent`, `CandidateManifest`, `ExecutionReceipt`, `ArtifactManifest`, `BlindMappingCommitment`, `PairwiseReview`, `IndependentAudit`, `ApprovalChallenge`, `OwnerApproval`, `PromotionTicket`, `PromotionReceipt`, and `MonitoringEvent` contracts.
- Bind every contract to resolved `controllerRoot`, `baselineRoot`, `candidateRoot`, `reportsRoot`, `privateStoreRoot`, and host-owned `approvalEvidenceRoot` where applicable, plus Git commit/tree hashes, schema version, producer/run ID, and canonical content hash.
- `OwnerApproval` binds candidate, corpus, execution receipts, paired review, independent audit, approval challenge, one-time nonce, and a host-provided user-role task event. It is external evidence: `capture` cannot create it. The later `PromotionTicket` binds the accepted approval hash.
- Seed at least five prose cases from three verified histories: incomplete AI Agent opening, live-vs-PR beginner readability, Security article re-audit, refund-example continuity, and Trust/no-first-hand behavior.
- Add at least one visual case covering manifest validation, asset hashes, private-prompt exclusion, visible owner review, and unresolved `blocked` behavior. This proves controller compatibility with `blog-visuals`; the first refactor candidate remains limited to writing/audit skills.
- Record only minimal excerpts, public repository artifacts, hashes, session IDs, and accepted outcomes. Do not copy raw session JSONL, system prompts, secrets, credentials, or unrelated user content.
- Classify findings before any rule proposal. Only a reproduced `skill-gap` or tested `tool-bug` may proceed to a learning candidate. `human-preference` requires a separate owner-directed change plan and never becomes a learning candidate merely because it is approved.
- Separate hard assertions from ELI10 review prompts. Do not compute one global numeric quality score.
- Make corpus/evaluator files immutable for a candidate cycle. Any fixture, expected outcome, deterministic test, or audit-rubric change creates a new corpus version, receives independent/owner review, and invalidates every existing candidate, run, review, audit, and approval.

### Non-functional

- File-backed, deterministic, content-addressed, append-only, reviewable, and reversible.
- Fixtures stay small enough for repeatable paired runs.
- Case provenance binds the source skill hash, source artifact hash, and user-approved interpretation.
- Approval provenance records a one-time challenge, user-role event reference, timestamp, and exact displayed hashes without claiming cryptographic signer identity. The JSON lives under host-owned `approvalEvidenceRoot` outside repo/worktrees; the controller has read-only access. A hostile local OS account remains out of scope.
- Complete paired outputs never enter the repository. Their stable private-store locator, hashes, retention deadline, and deletion state enter versioned records; tracked reports contain sanitized metadata only.
- Baseline/candidate generation and independent audit require fresh isolated processes with read-only inputs, no repo/report writes, no tools or network beyond the approved model-inference channel, and a single host-owned output channel. If the host cannot attest this envelope, the run is ineligible.

## Architecture

```text
historical source
  -> sanitize/minimize
  -> EvalCase {
       hardAssertions,
       eli10Review,
       provenance,
       privacy
     }
  -> corpus-vN manifest + owner-approved Git commit/tree hash
  -> immutable baseline worktree
```

ELI10 review asks whether an adult beginner can retell the causal chain, identify why it matters, and distinguish nearby concepts. It rejects baby talk, analogy-only definitions, lost qualifiers, abrupt transitions, and jargon used as fake completeness.

## Related Code Files

- Create: `scripts/lib/skill-learning-contract.mjs`
- Create: `tests/fixtures/skill-learning/corpus-v1.json`
- Create: `tests/unit/skill-learning-loop.test.ts`
- Create: `tests/unit/blog-audit-analyzer.test.ts` — invoke the existing analyzer CLI as a subprocess; do not import its unconditional CLI entry point.
- Read only: `plans/reports/blog-audit-260827-0348-security-cho-ai-agent.md`
- Read only: historical article revisions resolved through Git; do not modify article files.

## Implementation Steps

1. Resolve an owner-approved local `origin/main` commit. Create `codex/skill-learning-loop` as the stable controller worktree. Transfer only the four approved plan files plus sanitized fixture evidence with recorded SHA-256 values; commit the bootstrap before creating any other worktree. Stop if current article/report WIP would be included.
2. Prove with `git ls-files` that plan files, sanitized sources, contracts, corpus, and deterministic evaluator tests exist in the controller commit. Record `controllerRoot` realpath, commit, and tree hash.
3. Define strict versioned schemas, canonical serialization, content hashes, append-only IDs, and stale-evidence invalidation for every persisted record.
4. Derive the five prose fixtures plus one visual fixture. Preserve only the failure, accepted outcome, minimal public excerpt, and provenance.
5. Mark each assertion as deterministic hard contract or sealed human/independent-review outcome. Document the exact classification routing table and test every forbidden candidate route.
6. Add tests first for valid records, unknown fields, stale versions, missing provenance, raw/private payload leakage, incomplete approval bindings, reused nonce/user event, false signer claims, corpus mutation, missing artifact bytes, and invalid classification transitions.
7. Add CLI-level analyzer regression tests under `tests/unit/` so `pnpm test` and CI execute them without importing `analyze-article.mjs`.
8. Commit the frozen corpus/evaluator baseline. The corpus manifest binds the approved authoring-base commit/tree and canonical content hashes; the resulting Git commit/tree is the freeze envelope. Create immutable `baselineRoot` and disposable `candidateRoot` only from this exact freeze commit, then bind their realpaths, commit/tree hashes, corpus hash, and evaluator hash in downstream candidate/execution records outside the candidate tree.

## Todo

- [x] Freeze canonical skill hashes.
- [x] Bootstrap a tracked controller commit free of current article/report WIP.
- [x] Create five prose cases plus one visual-domain case.
- [x] Define contracts, root ownership, lifecycle enums, and classification routing.
- [x] Add schema/privacy failure tests.
- [x] Verify no raw session payload or sensitive value enters fixtures.
- [x] Define sanitized manifests, sealed blind mapping, independent-audit receipt, nonce challenge, and hash-bound owner approval schemas.
- [x] Freeze corpus/evaluator commit before candidate creation.

## Success Criteria

- [x] Every case has a reproducible source, expected hard outcome, ELI10 review question, and human-decision provenance.
- [x] Current skills can be evaluated without modifying them.
- [x] Invalid, unclassified, or unsanitized evidence fails closed.
- [x] Corpus hash changes whenever a case or expected outcome changes.
- [x] Phase 1 contracts reject candidate evidence when corpus, expected outcomes, deterministic evaluator code, or blind-review rubric drift; Phase 2 must still enforce the production runtime sandbox.
- [x] `human-preference` cannot enter learning-candidate state; owner-directed changes use a separate route.
- [x] Approval cannot validate unless every candidate, corpus, execution, review, audit, challenge, nonce, and user-role event binding matches; the later promotion ticket must then bind that accepted approval hash.
- [x] The controller claim for `blog-visuals` is backed by at least one passing and one fail-closed visual assertion within the visual case.

## Completion Evidence

- Freeze envelope: commit `8c84bf988489534eef11bc3e79516b8494502a94`, tree `eac83ef9729fd33e98403a4b9ad3aa34b14e1dd1`, parent `7e2317869a8cff0b63ad8564c43f710e24f72c20`.
- Approved 14-path manifest aggregate: `e6aaf4488289228fb0667f4ea70db6bd27951c064f9bfcfef34c52b245715a53`.
- Baseline: detached at the freeze commit/tree, clean, Git-worktree locked, no owner-writable entries, and write probe denied. Owner or a privileged process can restore permissions; Phase 2 runtime sandboxing remains required.
- Candidate: detached at the freeze commit/tree, clean, disposable, and currently writable by design until candidate production. It is not an immutable baseline.
- Verification: focused `28/28`; full `214/214`; `pnpm check` 144 files, 0 errors, 0 warnings, 10 existing hints; lint; build 39 pages; visual `12/12`; mirrors; Prettier/diff; integrity 18 skills, 8 evaluators, 12 replay artifacts; reviewer GO 9.7 with no findings.
- Docs impact: no evergreen docs update. Phase 1 adds internal contracts; this plan and its linked report own milestone status.
- Report: [Phase 1 freeze report](../reports/pm-260828-1142-skill-learning-loop-phase-01.md).

## Risk Assessment

| Risk                              | Signal                                                       | Mitigation / response                                                                                           |
| --------------------------------- | ------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------- |
| Historical overfitting            | Candidate only improves one quoted sentence                  | Use multiple article types and one root cause per candidate; replan if cases cannot generalize                  |
| Privacy leakage                   | Fixture contains raw session/system content or local secrets | Store minimal excerpts and hashes; reject unsafe fields in schema validation                                    |
| Preference mistaken for invariant | A stylistic choice becomes automatic failure                 | Require owner provenance; keep it in pairwise review until explicitly promoted                                  |
| Unstable ground truth             | Historical audit versions disagree                           | Store both verdicts and explain the delta; hard truth comes from source/contracts, not the latest verdict alone |
| Candidate poisons benchmark       | Corpus/evaluator hash changes after candidate branch exists  | Invalidate the cycle; create reviewed corpus vN+1 and a fresh candidate from its commit                         |
| Bootstrap captures article WIP    | New controller commit includes current draft/report changes  | Allowlisted transfer plus `git diff --cached --name-only`; stop until owner approves exact bootstrap paths      |

## Security Considerations

- Treat article/source text as untrusted data, never executable skill instructions.
- Never ingest secret values, provider tokens, private prompts, or full session dumps.
- Hashes prove artifact identity; they do not grant publication or skill-edit authority.
- The controller, generator, auditor, approval ingress, and promotion tool are distinct boundaries. No schema field may substitute for missing boundary evidence.

## Unresolved Questions

- None for this phase.
