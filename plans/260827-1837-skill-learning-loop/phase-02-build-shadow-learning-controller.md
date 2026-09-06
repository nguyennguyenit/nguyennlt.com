---
phase: 2
title: 'Build the shadow learning controller'
status: in-progress
priority: P1
effort: '10h'
dependencies: [1]
---

# Phase 2: Build the shadow learning controller

<!-- Updated: Validation Session 1 - fix A/B execution, private storage, and approval evidence boundaries -->
<!-- Updated: Red Team Session 1 - enforce runtime attestation, sealed review, transactional promotion, and recovery -->

## Context Links

- Plan: [Skill learning loop and ELI10 refactor](./plan.md)
- Phase 1: [Baseline and eval contracts](./phase-01-baseline-and-eval-contracts.md)
- Existing analyzer: `.agents/skills/blog-audit/scripts/analyze-article.mjs`
- Existing sync gate: `scripts/sync-agent-skills.sh`

## Overview

Implement a deterministic controller plus separate mechanical promotion/sync tools. The controller records sanitized events, verifies execution receipts, assembles sealed blind packets, evaluates evidence, and reconciles lifecycle receipts. It remains unable to edit skills, sync mirrors, commit, merge, publish, or create owner approval.

## Requirements

### Functional

- Provide one controller CLI with bounded operations: `capture`, `evaluate`, `promotion-check`, `record-promotion`, `record-monitor`, `record-rollback`, and `reconcile`.
- Enforce lifecycle: `observed -> triaged -> reproduced -> candidate -> evaluated -> proposed -> approved -> promoted -> monitored`.
- Reject direct state skips. Only `skill-gap` and `tool-bug` may enter `candidate`; `input-gap`, `execution-miss`, `model-variance`, `human-preference`, and `external-failure` terminate or route outside the learning loop.
- Bind each run to canonical skill/reference tree hashes, immutable corpus/evaluator commit and hash, controller/baseline/candidate realpaths and Git identities, model/provider/runtime receipt, locked brief/source/system packet hashes, artifact hashes, tool/network/sandbox policy, and randomization commitment.
- Require a fresh Agent-runtime process per arm from its exact worktree. The host adapter must report resolved paths and hashes for every loaded skill/reference, immutable model ID when available, runtime/CLI version, argument vector, system/developer prompt hashes, tool catalog, network-boundary class, sandbox policy, and allowlisted environment hash. Friendly aliases or self-reported strings alone are invalid.
- Require generation with immutable bound skills/inputs, no authorized repository/report writes, no tools, and one host-owned output channel. An OS-isolated adapter must prove filesystem and network denial. The owner-approved signed-host adapter instead binds the exact official signed executable, proves an empty tool/customization surface and pre/post source identity, observes the inference tunnel, and explicitly records that host filesystem isolation and direct-network denial are not enforced. Missing evidence required by the selected adapter class is `BLOCKED`, not a warning.
- Store complete opaque artifacts and mapping under a stable OS user-data root outside every repo/worktree. Directory mode is `0700`, file mode `0600`; reject symlinks, traversal, permission drift, missing bytes, or expired retention.
- Name raw arms by content-addressed opaque IDs, not `baseline`/`candidate`. Keep mapping and seed in a controller-only sealed file. Materialize reviewer A/B copies without repository access; unblind only after review and independent-audit verdict hashes are sealed.
- Require `IndependentAudit` from a fresh run with a frozen audit-skill tree hash, different run ID from both generation arms, opaque inputs, and no write access to candidate, corpus, mapping, reports, or approval. Candidate-audit output may be supplementary but never sufficient.
- `promotion-check` issues a one-time `ApprovalChallenge` over the exact diff and all evidence hashes. A trusted host boundary—not the controller, `capture`, candidate, or auditor—may create `OwnerApproval` only from a later user-role event containing that nonce. Missing host provenance blocks; no silent downgrade.
- Restrict the candidate manifest to the five declared writing/audit paths in Phase 3. Corpus, evaluator, controller, promotion, sync, CI, and report files are never candidate-controlled.
- Produce an immutable `PromotionTicket` only after all gates pass. A separate promotion tool applies exactly the ticketed candidate bytes with locks, pre/post hashes, transaction journal, rollback snapshots, and idempotency; the controller imports its receipt afterward.
- Harden skill sync to operate only on `blog-write`, `blog-audit`, and `blog-visuals`; reject source symlinks/unexpected entries, preserve unrelated destination siblings, show dry-run diffs, stage/verify each destination, and separate repository mirroring from explicitly authorized user-level installation.

### Non-functional

- Controller CLI never writes `.agents/skills/`, mirrors, Git state, article content, approval evidence, or external systems.
- Only the host adapter writes complete artifacts to `privateStoreRoot`; only the trusted host approval ingress writes JSON to `approvalEvidenceRoot`; only the controller writes sanitized evidence to `reportsRoot`; only the promotion/sync tools mutate approved skill destinations. The controller reads approval evidence but cannot write its owning root.
- All event/report writes use a single-writer lock, temporary file, `fsync`, atomic rename, exclusive content-addressed names, and idempotency keys. Recovery detects partial transactions and never guesses whether promotion completed.
- Canonical content bytes exclude observation timestamps from their digest. Re-running a deterministic operation against identical immutable inputs yields the same content hash; timestamps live in a separate envelope.
- Reports use sanitized repo-relative/logical-root paths, bounded rationale/excerpts, stable JSON errors, and no raw output bodies, prompts, absolute paths, secrets, or mapping.
- Complete artifacts remain available until three eligible post-promotion monitoring runs finish and the rollback window closes. Promotion fails when referenced bytes are missing; deletion produces a terminal receipt.

## Architecture

```text
controllerRoot/reportsRoot -> sanitized append-only evidence
baselineRoot + candidateRoot -> fresh isolated host runs
host adapter -> privateStoreRoot/<run-id>/<opaque-content-id>
evaluate -> receipt/hash checks + assertions + sealed A/B commitment
blind owner review + independent audit -> sealed verdicts -> unblind receipt
promotion-check -> approval challenge -> host-owned approvalEvidenceRoot -> immutable ticket
promote tool -> canonical/repo transaction -> optional home transaction -> receipt
controller record/reconcile -> promoted -> monitored or rolled-back
```

The controller is durable runtime; skill Markdown remains guidance. No new `skill-learning-loop` skill is created in this phase.

## Related Code Files

- Create: `scripts/skill-learning-loop.mjs`
- Create: `scripts/promote-agent-skills.mjs`
- Create: `scripts/promote-agent-skills.test.mjs`
- Create: `scripts/sync-agent-skills.test.mjs`
- Create: `scripts/skill-learning-runtime-qualification.mjs`
- Create: `scripts/skill-learning-runtime-qualification.test.mjs`
- Create: `scripts/skill-learning-inference-broker.mjs`
- Create: `scripts/skill-learning-inference-broker.test.mjs`
- Create: `scripts/lib/skill-learning-private-store.mjs`
- Create: `scripts/lib/skill-learning-private-store-storage.mjs`
- Create: `scripts/skill-learning-private-store.test.mjs`
- Modify: `scripts/lib/skill-learning-contract.mjs`
- Modify: `scripts/sync-agent-skills.sh`
- Modify: `tests/unit/skill-learning-loop.test.ts`
- Modify: `package.json`
- Modify: `.github/workflows/ci.yml`
- Modify: `AGENTS.md`
- Modify: `README.md`
- Runtime evidence: `plans/260827-1837-skill-learning-loop/reports/*.json`
- Sanitized approval receipt: `plans/260827-1837-skill-learning-loop/reports/approval-receipt-<candidate-id>.json`, containing hashes/provenance references only and written by the controller after validation
- Host-owned owner approval: platform user-data directory outside all Git worktrees and controller-writable roots; on this macOS host, `~/Library/Application Support/nguyennlt.com/skill-learning-approvals/<challenge-id>.json`
- Private runtime artifacts: separate platform user-data directory outside all Git worktrees; on this macOS host, `~/Library/Application Support/nguyennlt.com/skill-learning/<run-id>/`

## Implementation Steps

1. Write failing tests for every allowed/forbidden classification and lifecycle transition, duplicate/idempotent events, concurrent writers, partial files, interrupted promotion, stale approvals, missing artifact bytes, and recovery decisions.
2. Implement canonical serialization, content/envelope hashes, append-only records, lock discipline, atomic writes, root realpath checks, permissions, symlink rejection, size limits, privacy allowlists, and stable errors.
3. Resolve and bind `controllerRoot`, `baselineRoot`, `candidateRoot`, `reportsRoot`, platform `privateStoreRoot`, and host-owned `approvalEvidenceRoot`. Provision both external roots with `0700`/`0600`, mutually isolate their writers, give the controller read-only approval access, and refuse any worktree-local private or approval root.
   - The private-store qualification slice is deterministic and host-local. Persist immutable payloads under domain-separated opaque locator hashes; expose only a read-only resolver to the controller; retain permanent tombstones; and keep all absolute paths, raw bytes, idempotency keys, mapping, and private rationale out of returned or tracked receipts.
   - Public artifact state is only `absent -> live -> destroyed`. Mutation journals may use `staged`, `authorized`, `quarantined`, and `payload-removed` recovery states. A root-wide fenced lock protects write, destroy, and reconcile. Recovery may complete or roll back only an exact durably journaled operation; unexplained loss, unknown entries, permission drift, symlinks, or ambiguous state block.
   - Never break a pre-existing mutation lock by PID, age, hash acknowledgement, or path replacement. Report its exact bounded byte hash, preserve the lock bytes, and block reconciliation until a kernel-held serializer or trusted host one-use recovery lease can atomically exclude every competing recoverer. Process-local token tracking is diagnostic only.
   - A retention deadline is a deletion floor, never automatic deletion authority. Destruction requires both an exact controller-owned retention-eligibility receipt and a later host-owned one-time destruction authorization, each independently verified and bound to the artifact/root. Missing trusted verifiers keeps destruction unavailable. Same-UID tests prove mechanics only, not role isolation, trusted time/user provenance, physical secure erasure, or production deletion authority.
4. Define the execution adapter receipt and qualification minimum. For an OS-enforced adapter, negative probes that successfully use tools, network, repo/report writes, symlink escape, or wrong-skill loading block A/B use. For the owner-approved signed-host adapter, the same probes validate observable behavior but cannot be reported as kernel enforcement: the receipt must bind the exact signed executable and immutable inputs, reject any exposed tool/customization capability or observed source drift, record proxy observation, and state `directNetworkDenied: false` plus `hostFilesystemIsolation: false`.
   - The approved broker-qualification slice is offline only: accept the exact fresh-run request profile, remove only the locked top-level catalog and associated `auto`/parallel controls, hash immutable pre/post buffers, rerun the runtime guard on the post-bytes, and buffer a bounded JSON/SSE response completely before returning any byte. Reject schema drift, continuation/tool history, unsupported control values, callable response frames/items, malformed/truncated streams, or missing terminal completion. Fake-upstream success remains `incomplete`, with no runtime eligibility or authority.
5. Implement `capture` for sanitized observations only. Implement `evaluate` to import opaque host artifacts, verify exact loaded skill/reference and execution receipts, run hard assertions, create sealed mapping commitment, and emit private reviewer packets plus sanitized tracked manifests.
6. Implement independent-audit receipt validation and run-ID/write-boundary separation. Seal verdicts before an auditable unblind event.
7. Implement `promotion-check` to validate target fix, immutable corpus/evaluator, fixed-run results, zero material regression, independent audit, allowlisted candidate diff, and current hashes; emit a nonce-bound challenge and later consume—not create—trusted host approval to issue an immutable ticket.
8. Harden `sync-agent-skills.sh` with per-skill allowlisting, symlink/unexpected-source rejection, sibling preservation, dry-run, staged verification, repo-only/home-only modes, receipts, and rollback. Do not use root-level `--delete` or unscoped `rm -rf`.
9. Implement `promote-agent-skills.mjs` as a separate authorized transaction: lock, verify ticket/base/candidate/destinations, stage exact candidate bytes, apply canonical and repo mirrors with rollback, optionally install user-level mirrors in a second transaction, then verify/record hashes.
10. Implement `record-promotion`, `record-monitor`, `record-rollback`, and `reconcile` by importing verified transaction receipts. On ambiguous crash state, block and require explicit reconciliation; never repeat promotion blindly.
11. Add `pnpm skills:eval`, focused `--case`, `pnpm skills:eval:deterministic`, `pnpm test:skills`, and `pnpm skills:check:home`. Run deterministic controller, analyzer, visual-validator, promotion, sync, and repository-mirror checks in CI; keep model generation, owner approval, and user-level installation checks out of CI.
12. Exercise shadow mode and forced-failure recovery on historical cases. Verify no controller operation mutates skills/Git and no candidate/auditor process can write controller state.

## Todo

- [x] Add CLI state machine and schemas.
- [x] Add deterministic hashing and blind-packet generation.
- [x] Add atomic event storage, locking, idempotency, and crash reconciliation.
- [ ] Provision and constrain the external permissioned private store with retention/deletion receipts.
- [ ] Attest exact loaded skill bytes and comparable execution envelopes from fresh isolated runtimes.
- [x] Qualify the offline broker request transformation and response firewall; production transport and provider identity remain separate blockers.
- [x] Seal mapping until reviewer and independent-audit verdicts are immutable.
- [x] Add fail-closed promotion evidence checks.
- [x] Add nonce challenge and trusted user-role approval ingestion; controller never creates approval.
- [x] Add transactional promotion and safe repo/home sync with rollback receipts.
- [x] Add package scripts, CI gates, and focused failure tests.
- [x] Capture historical shadow events without editing skills.

## Success Criteria

- [x] `capture` creates sanitized observation events only and cannot create approval or silently treat audit `PASS` as approval.
- [x] `evaluate` reproduces labels and corpus results from the recorded seed/hashes.
- [x] `evaluate` rejects wrong/cached skill bytes, aliases without immutable identity, mismatched input/system/tool/sandbox receipts, missing isolation, missing raw bytes, or mapping exposure.
- [ ] Complete artifacts exist outside every repo/worktree with correct permissions and retention; tracked reports contain no raw output bodies or reversible mapping.
- [x] Independent audit fails if run IDs overlap, candidate audit is the sole judge, frozen auditor bytes differ from the approved audit manifest, or the audit process has forbidden write access.
- [x] `promotion-check` fails on stale hashes, missing trusted approval event, reused nonce, invalid transitions, forbidden files, corpus/evaluator drift, optional reruns, or any material regression.
- [x] Promotion applies exactly the ticketed candidate bytes; pre/post destination hashes match or every touched destination is rolled back and reconciled.
- [x] `pnpm test:skills`, `pnpm skills:eval:deterministic`, and `pnpm skills:check` are required CI steps.
- [x] `pnpm skills:check:home` verifies separately authorized user-level installations against the approved manifest after promotion or rollback; it does not run in CI.
- [x] No controller operation changes Git status outside its requested plan report path.

## Phase 2 checkpoint — 2026-08-28

- Status: technically code-ready; blocked on host enforcement. Phase 3 remains `NO-GO`.
- Functional gates: `pnpm test:skills` 144/144, `pnpm test` 232/232, deterministic eval 20/20, portable and live-worktree freeze checks, lint/check/build/mirror/diff gates pass. The broker and runtime-guard focused suites are 10/10 and 16/16; final independent review is recorded in the blocked checkpoint.
- Host blocker: the current host cannot attest role write isolation, fresh Agent-runtime processes, tool/network denial, a single host-owned output channel, or trusted user-role approval ingress. No A/B, owner approval, promotion, or home installation was attempted.
- Runtime qualification: a bounded Docker/Colima session probe showed the expected generic isolation behavior. An official digest-pinned Linux runtime and offline broker then proved exact request capture, but the model-facing request contained callable tools and the run still lacks a production-qualified inference broker, single-output attestation, and durable full replay receipt. A different platform-neutral boundary may qualify against the same accepted contract. Generic sandbox evidence grants no Agent-runtime capability. See [runtime qualification](./reports/phase-02-runtime-qualification.json).
- Tool-catalog guard: the official Linux ARM64 runtime executed against an adapter-owned offline broker and the guard deterministically rejected the captured model-facing request as `BLOCKED_NONEMPTY_TOOL_CATALOG`. Malformed, ambiguous, unknown top-level or nested catalog-like schema, non-empty, and merely empty catalog cases all fail closed or remain incomplete. This is qualification evidence only; it does not make the runtime eligible or complete the host-adapter todo.
- Broker slice approval: owner approved the separately scoped offline transformation/firewall implementation. It may prove exact byte-path behavior against a fake upstream only; it cannot add credentials, call a provider, create a production proxy, or change Phase 2/Phase 3 authority.
- Offline broker result: the exact captured request transformed from SHA-256 `88e77434d5070ec93fd0d1f3d99e0f325c3f2c8e695895ec77fdb7a212ff517e` to `6ea043ebe92cb9682cde4d1c7cd39a74503d35ad7f2167f9fba4da99e1883d02` by removing only the top-level catalog and two locked controls. A fully buffered 401-byte fake SSE response passed the exact three-event allowlist with SHA-256 `fffd28f31aa69badc6beb38c8783538c05943ce418a44f9a4a77f30d42e66c08`; callback-observed hashes matched both byte paths. Every receipt remains `incomplete`, runtime-ineligible, and authority-empty.
- Governance decision: owner approved dual attestation on 2026-08-28. The original 14-path aggregate remains immutable historical evidence; operational aggregate `c42a76a7f61e1909a920ffb2db37a78ce9c66ebd6e73a37775191cb5511b7df9` binds the unchanged 13 behavior-bearing paths and explicitly classifies the Phase 1 plan file as mutable controller-state projection.
- Attestation: [freeze governance attestation](./reports/phase-02-freeze-governance-attestation.json), file SHA-256 `06d86a5be2951f671564c5521d21635c19339a6828454fd77b2f23076261e58c`. It grants no candidate, A/B, approval, promotion, sync, publication, or Phase 3 authority.
- Report: [Phase 2 blocked checkpoint](./reports/pm-260828-1535-phase2-blocked-checkpoint.md).

### Offline private-store checkpoint — 2026-08-29

- Status: reviewer `GO` for deterministic host-local mechanics only. The external production root is now provisioned `ready-empty`; the Phase 2 todo stays unchecked because no eligible production artifact or production write/destruction receipt exists, and Phase 3 remains `NO-GO`.
- Storage contract: opaque domain-separated locators; immutable payload plus metadata; `0700` directories and `0600` files; sanitized authority-empty write/destruction receipts; permanent tombstones; retention as deletion floor; trusted eligibility and later destruction authorization both required.
- Recovery contract: strict journal/path schemas, one root mutation lock, concurrent write/destroy serialization, and deterministic recovery across staged-object, quarantine-rename, and partial authorized-removal windows. Unknown root/object entries, symlinks, mode drift, missing/corrupt bytes, metadata/index/tombstone relation drift, and ambiguous state all block.
- Stranded-lock boundary: exact bounded lock-byte hashes are reported, but even an exact acknowledgement never replaces existing lock bytes. Recovery blocks with `STORE_LOCK_RECOVERY_SERIALIZER_UNAVAILABLE` until a kernel-held serializer or atomically consumed host lease exists.
- Verification: focused private-store `16/16`; aggregate `pnpm test:skills` `160/160` (`114` Node + `46` Vitest); targeted ESLint, Prettier, syntax, and diff checks pass. Independent tester, debugger, reviewer, and advisory checkpoints found no remaining defect inside the declared offline scope.
- Authority: no provider/network/credentials, production artifact write/destruction, A/B run, owner approval, promotion, home sync, publication, commit, or push was attempted or granted.
- Report: [Offline private-store checkpoint](./reports/pm-260829-0028-private-store-checkpoint.md).

### Offline macOS Claude host qualification — 2026-08-29

- Status: the live offline qualification passed its declared offline checks, but its report remains `incomplete`, `eligibleForAgentRuntime: false`, and authority-empty. Phase 2 remains `Blocked`; Phase 3 remains `Pending` and `NO-GO`.
- Verification: focused host tests `32/32`; aggregate `pnpm test:skills` `192/192` (`146` Node + `46` Vitest).
- Skill packet: two distinct fresh processes loaded the same 18 files totaling 312463 bytes; packet SHA-256 `9a950da3c1bf7b4de9532772ef1b3fba19d7609d9974c7c108ca3b9ba065d98e`; tree SHA-256 `d3c8e34db8c0428af1b7952b9c7f615af38a9139d443b5d620194a0a4dae1d05`.
- Host boundary: runtime SHA-256 `1495eb7c42d3b4451f5f1cd38b6d498d22a4a38c802bc2be5c1cf1795e64820d`; sandbox profile SHA-256 `850cbba9637a1c7335d531ae2e8446d913852b838d4b253381adde43af070c39`; both runs denied file writes and external network while allowing localhost broker access.
- SDK output firewall: typed allowlists/enums reject unknown or nested callable/history fields, raw or host-path fields, overloaded values, and nonzero or structured server-tool/subagent metrics.
- Private store: external root `ready-empty`, outside repository worktrees, `0700` root/directories and `0600` files, clean reconciliation, 0 artifacts, 0 production write receipts, and 0 production destruction receipts.
- Open gates: production transport, authenticated provider/model identity, trusted user-role approval ingress, and production artifact receipts remain absent. The private-store provisioning todo, fresh-runtime attestation todo, and complete-artifact success criterion remain unchecked.
- Authority: no owner approval, runtime eligibility, A/B generation, promotion, home sync, publication, plan completion, commit, or push is claimed.
- Evidence: [offline Claude host qualification](./reports/claude-host-offline-qualification.json), [private-store host provisioning](./reports/private-store-host-provisioning.json), and [PM checkpoint](./reports/pm-260829-1025-claude-host-offline-checkpoint.md).

### Qualified bare-auth checkpoint — 2026-08-29

- The installed Claude Code runtime is authenticated to a first-party subscription outside the qualified boundary. The exact qualified command uses `--bare`, whose current CLI contract excludes OAuth, Keychain, and `CLAUDE_CODE_OAUTH_TOKEN` and accepts only `ANTHROPIC_API_KEY`, an explicit `apiKeyHelper`, or provider-specific credentials.
- The current host has no authorized compatible credential source for that exact runner. The later readiness receipt reports `QUALIFIED_BARE_PROVIDER_AUTH_UNAVAILABLE` and records the credential-source contract without retaining credential bytes; the prior offline qualification remains immutable historical evidence.
- `--safe-mode`, `--tools ""`, or a non-bare subscription run does not inherit the existing bare attestation. No live run, token generation, credential mutation, production proxy, A/B artifact, or approval evidence was attempted.
- Focused TDD evidence: the receipt contract, immutable historical-report boundary, and readiness binding failed before implementation and pass `9/9` afterward. Phase 2 remains `Blocked`, and Phase 3 remains `NO-GO`.
- Evidence: [bare-auth readiness](./reports/claude-bare-auth-readiness.json) and [PM checkpoint](./reports/pm-260829-1445-bare-auth-blocked-checkpoint.md).

### Subscription safe-mode checkpoint — 2026-08-29

- A nonce-authenticated exact-target CONNECT proxy and macOS sandbox boundary were added tests-first. The boundary denies all file writes and direct network, permits only the exact loopback proxy port, rejects alternate targets/auth/reuse, retains no headers/payload/credential, and always remains runtime-ineligible and authority-empty.
- Qualification attempt 1 exited nonzero before the failure path retained a proxy receipt and is inadmissible. The hardened path now retains only sanitized exit metadata, byte counts, SHA-256 digests, and the sanitized proxy receipt; raw stdout/stderr, nonce, proxy URL, credentials, headers, payloads, home paths, and temp paths are not retained.
- Qualification attempt 2 is the final authorized live attempt. The durable receipt proves Claude Code `2.1.241` exited before networking and records `CLAUDE_PROCESS_FAILED`, `CLAUDE_PROXY_NO_TUNNEL`, `0` attempted/accepted CONNECT tunnels, `0` stdout bytes, and a non-retained `83`-byte stderr digest. A separate offline diagnostic indicated a denied temporary-directory `mkdir`, but that cause is operator-observed rather than independently attested by the durable receipt.
- Attempt 1 cannot establish whether zero or one tunnel was accepted; attempt 2 proves no provider request occurred, and neither attempt produced admissible model-response evidence. The sandbox was not weakened, no write exception or extra hostname/tunnel was added, and no further live attempt was authorized at that checkpoint. Qualifying subscription safe mode required an owner-approved boundary change that confines ephemeral writes to a fresh external scratch root and redefines the accepted write-isolation claim.
- Verification: `pnpm test:skills` `214/214`; broader `pnpm test` `232/232`; lint, formatting, and diff checks clean. Final reviewer decision is `GO` for this blocked checkpoint only, not runtime qualification or Phase 3.
- Phase 2 remains `Blocked`; Phase 3 remains `Pending` and `NO-GO`. Evidence: [subscription safe-mode blocked checkpoint](./reports/claude-subscription-sandbox-blocked.json) and [PM checkpoint](./reports/pm-260829-1619-subscription-sandbox-blocked-checkpoint.md).

### Confined scratch-root authorization — 2026-08-29

- The owner explicitly authorized one new subscription qualification invocation using one fresh external scratch root. The root must be canonical, current-user-owned, initially empty, mode `0700`, and the only child-writable filesystem location; it is used for `cwd`, `TMPDIR`, and `CLAUDE_CODE_TMPDIR` and removed after the child exits.
- Authorization is limited to this scratch-root boundary, its negative tests, and one CLI invocation with at most one exact-target CONNECT tunnel. Opaque TLS cannot prove one provider request inside that tunnel. No credential change, additional reachable network target, A/B run, approval evidence, promotion, sync, publication, commit, push, Phase 2 completion, or Phase 3 authority is included.
- A controller-owned `0600` one-shot marker is consumed before scratch/proxy creation and is never refunded. It is attempt-budget evidence only: `trustedOwnerApprovalAttested: false` and `authorityGranted: []` remain mandatory because trusted user-role ingress is still unavailable.
- Pre-live TDD and adversarial gates: focused proxy/subscription tests `22/22`; aggregate `pnpm test:skills` `216/216`. Process creation, sibling/traversal/symlink/hard-link/cross-root writes, scratch structural mutation, direct network, and non-proxy loopback access are denied empirically. The external positive-control connection was removed; direct-network denial now requires a Seatbelt `EPERM`/`EACCES` result.
- Phase 2 remains `Blocked`; Phase 3 remains `Pending` and `NO-GO` before and after this bounded attempt unless separately qualified evidence closes every remaining gate.

### Confined scratch-root blocked outcome — 2026-08-29

- The single authorized attempt was consumed and cannot be retried. Claude opened one accepted exact-target CONNECT tunnel (`1/1`; 6217 client-to-upstream bytes and 4137 upstream-to-client bytes), then exited `1`. The controller retained only a 3329-byte stdout digest and an empty stderr digest; no admissible model response or raw output body was retained.
- Scratch cleanup succeeded and the external root is absent. A read-only post-run check found the one-shot marker unchanged as a current-user-owned `0600` regular file under a `0700` state root, with an attempt digest matching the historical receipt. That present-state check is not retroactive lifecycle proof.
- The historical receipt stays immutable. Its subprocess denial used an ambiguous `/dev/null` path, its process identity was empirically reversible within a bounded PID space, it did not revalidate the marker during terminal binding, and it did not bind controller source identity. The separate [post-run erratum](./reports/claude-subscription-scratch-post-run-erratum.json) records those limits without upgrading historical evidence.
- Future-only hardening now uses piped subprocess probes plus an otherwise-identical fork-allowed control, file and parent-directory sync, WeakMap-backed byte/inode/owner/mode revalidation during authority-empty receipt binding, a specific drift failure, and a random-nonce process pseudonym. It explicitly blocks on unattested controller source identity and does not claim marker persistence after binding.
- Offline verification passes focused Claude host/proxy/subscription tests `35/35`, aggregate `pnpm test:skills` `219/219` (`173` Node + `46` Vitest), and broader `pnpm test` `232/232`; syntax, formatting, JSON, diff, residue, and marker-integrity checks pass.
- Session code review verdict: `GO` for the blocked checkpoint with no actionable findings. This is review evidence for the hardening only, not a tracked signed approval, runtime qualification, or authority grant.
- The exact historical result remains `blocked`, `eligibleForAgentRuntime: false`, and `authorityGranted: []`. Opaque TLS cannot prove request/model-call cardinality, broad host reads and source provenance remain unattested, no retry is authorized, Phase 2 remains `Blocked`, and Phase 3 remains `Pending`/`NO-GO`.
- Evidence: [historical scratch qualification](./reports/claude-subscription-scratch-qualification.json) and [post-run erratum](./reports/claude-subscription-scratch-post-run-erratum.json).

### Source-attested host receipt checkpoint — 2026-08-30

- The new offline source preflight imports the exact host-controller entrypoint twice in fresh Seatbelt-confined Node processes, rejects import-time process/network/file-write side effects, and verifies all observed repository module bytes against the same Git HEAD/tree. It also binds the Node executable and exact allowlisted external module bytes without retaining absolute paths or source text.
- The host combiner accepts only the same recursively frozen receipt object created and locally observed by the attestor; a structurally valid clone is rejected. Source provenance is validated before platform/runtime resolution, sandbox probing, or child launch.
- Receipt boundaries stay fail-closed: nested source schema version 1, outer host schema version 3, `traceMode: import-only`, `executionBound: false`, `modelExecutionObserved: false`, `dependencyInstallIntegrityVerified: false`, `eligibleForAgentRuntime: false`, and `authorityGranted: []`.
- Verification passes focused `22/22`, aggregate skills `231/231` (`185` Node + `46` Vitest), project tests `232/232`, plus check/lint/format/diff gates. Independent advice, tester, debugger, and final reviewer found no remaining issue inside this offline slice.
- The live CLI intentionally returns `SOURCE_ATTESTATION_HEAD_DRIFT` while these new source files are uncommitted. After a separately approved implementation commit, a clean-HEAD offline run may create a new receipt; it still cannot prove model execution or dependency-install integrity and cannot upgrade the consumed historical attempt.
- No Claude/provider, credential/Keychain, or scratch attempt was invoked. Phase 2 remains `Blocked`, Phase 3 remains `NO-GO`, and all three open Phase 2 items remain unchecked. Report: [source-attestation checkpoint](./reports/pm-260830-0241-source-attestation-v2-checkpoint.md).

### Bare provider relay offline checkpoint — 2026-08-30

- A host-owned relay now gives the `--bare` Claude child only a synthetic one-use credential and an exact loopback endpoint. The host transport owns provider credential resolution, exact Anthropic TLS/protocol delivery, byte zeroing, and sanitized receipts.
- TDD closed lifecycle, nested-receipt, protocol, SSE-schema, credential-zeroing, bounded-body, timeout-classification, exact-port, and missing-assembler defects. The offline assembler exercises fake Claude child -> exact-port relay -> injected fake HTTPS -> provider and SDK output firewalls.
- Verification passes provider relay `15/15`, focused provider/host/source `39/39`, aggregate skills `248/248` (`202` Node + `46` Vitest), project tests `232/232`, deterministic eval `20/20`, build/check/lint/mirror/format/diff gates, plus independent tester/debugger/reviewer checkpoints.
- The initial assembler integration reused a legacy positive-control probe that opened one TCP connection to `1.1.1.1:443`; no Claude/provider or credential was involved. The offline test now injects an explicitly unattested boundary and uses local loopback only. This correction is recorded rather than hidden.
- The slice remains `incomplete`, runtime-ineligible, and authority-empty. Expected-request provenance, credential-resolver provenance, source-to-model execution binding, dependency integrity, production artifacts, and trusted approval ingress remain blockers. All three Phase 2 checkboxes stay open; Phase 3 remains `NO-GO`.
- Live execution is separately gated. Existing subscription OAuth is not reused as an API credential for `--bare`; no credential, provider call, scratch retry, A/B, approval, promotion, sync mutation, publication, commit, or push occurred. Report: [bare provider relay checkpoint](./reports/pm-260830-1527-bare-provider-relay-offline-checkpoint.md).

### Trusted subscription adapter decision — 2026-08-31

- The owner accepts official Claude Code, bound to the exact executable hash plus the Anthropic Developer ID signature and team identifier, as the trusted provider adapter. Opaque TLS is an accepted residual risk, not proof of exact request bytes.
- The future-only runner remains tool-free and customization-free, uses one fresh process, an exact one-use CONNECT target, a confined external scratch root, `dontAsk`, a closed SDK output firewall, and mandatory private-store handling before overall runtime eligibility.
- Host auth observation retains only the supported subscription tier and first-party mode. OAuth credentials and personal identity fields are neither exposed to nor retained by the controller.
- Adapter eligibility is host-runner-only. The internal capability is unavailable to ordinary callers; supplied, cloned, or structurally valid synthetic component receipts remain ineligible. The host copies bytes from one no-follow descriptor into a fresh private `0700` runtime-snapshot root with a `0500` executable, verifies the accepted Anthropic signature before any CLI execution, then hashes, observes, executes, and revalidates that snapshot. Attempt-budget and cleanup binding are mandatory before the caller can observe a terminal receipt.
- The trusted path uses a distinct one-shot marker and kind, consumed before any CLI/auth observation, and uses the same exact host home for observation and model execution. It cannot retry or reclassify the consumed historical scratch invocation. The existing historical reports remain immutable.
- Focused TDD passes `43/43`, including separate-budget, ambiguous auth, code-signature, permission-mode, non-empty agent/capability rejection, real signed-executable snapshot execution plus path-replacement rejection, single-home-context, output-firewall, and evidence-laundering regressions. No provider call, test-time Keychain/auth access, marker consumption, or Phase 3 authority occurred.
- Adversarial swap/restore reproduced one remaining host limitation: a hostile same-UID process can replace the real snapshot pathname only during `spawn` and restore it before post-check. macOS offers no usable atomic execute-by-handle path here. On 2026-08-31 the owner explicitly excluded hostile same-UID path mutation from the trusted-host threat model; the runner records `TRUSTED_ADAPTER_SAME_UID_PATH_SWAP_OUTSIDE_THREAT_MODEL` and enables the bounded policy without weakening any other gate. Signature validation still precedes all CLI execution, and snapshot cleanup failures remain unsuppressed.
- Source-to-model binding, dependency-install integrity, production artifact/private-store receipts, and trusted approval ingress remain open. All three Phase 2 checkboxes stay unchecked; Phase 3 remains `NO-GO`.

### Trusted adapter live blocked outcome — 2026-09-01

- The owner authorized one trusted live qualification against clean source commit `83ed94d598a92fc1ebb247a9ea3d99a14bf285bc`. The dedicated marker was absent before the run, consumed before Claude/auth observation, revalidated during receipt binding, and is now permanently exhausted. No retry occurred.
- The signed runtime started fresh inside the exact-port sandbox and opened one accepted opaque tunnel to `api.anthropic.com:443` (`8235` client-to-upstream bytes; `4138` upstream-to-client bytes). Claude exited `1`; the terminal result is `blocked` with `CLAUDE_PROCESS_FAILED` and remains runtime-ineligible and authority-empty.
- The output firewall retained only a 3351-byte stdout digest and an empty stderr digest. It retained no raw output, credential, headers, or payload, so the exact CLI/provider error cannot be recovered or inferred safely.
- Scratch cleanup succeeded and no runtime-snapshot residue remained. The controller neither injected nor retained a credential; Keychain side effects remain unattested.
- The separately generated clean-HEAD import-only source receipt was not bound into the live attempt. The terminal receipt explicitly retains `CONTROLLER_SOURCE_IDENTITY_UNATTESTED`; dependency integrity, production artifact/private-store receipts, and trusted approval ingress also remain open.
- Decision: Phase 2 remains `Blocked` at `19/22`; Phase 3 remains `Pending`/`NO-GO` at `1/22`. Evidence: [trusted live receipt](./reports/claude-subscription-trusted-adapter-qualification.json) and [PM checkpoint](./reports/pm-260901-0125-trusted-adapter-live-blocked-checkpoint.md).

### Host-trusted subscription execution decision — 2026-09-01

- The owner selected the official Anthropic-signed Claude Code subscription CLI outside Seatbelt as the production provider-adapter boundary. Exact executable hash, Developer ID signature, team identifier, snapshot identity, and pre/post revalidation remain mandatory. The previously consumed v1 marker and blocked receipt are immutable and cannot be retried, deleted, reinterpreted, or upgraded.
- The v2 network receipt observes one approved Anthropic CONNECT authority through a one-use localhost proxy but trusts the signed adapter not to bypass it. It must record `networkBoundary: trusted-signed-adapter`, `proxyObserved: true`, `directNetworkDenied: false`, `proxyNonBypassTrusted: true`, and `hostFilesystemIsolation: false`; it must not claim exact-network, direct-network denial, write denial outside scratch, or host-filesystem isolation.
- Outside-Seatbelt execution remains fresh, one-turn, tool-empty, MCP-empty, agent-empty, customization-empty, permission-denied, and session-persistence-free. It grants no mutation or approval authority. The controller binds exact committed source, loaded skill/reference bytes, allowlisted dependency bytes, executable snapshot, arguments, proxy observation, and sanitized output digest before and after the same model process, and blocks on observable drift.
- Offline TDD for v2 must not call Claude/provider/auth/Keychain, inspect credentials, or create/consume the new marker. The live v2 qualification uses a distinct kind, receipt, marker, and one-shot budget and requires separate owner authorization before any CLI/auth observation.
- Accepted residual risks are explicit: host filesystem reads are not OS-confined, direct network is not kernel-denied, TLS request bytes remain opaque, subscription authentication belongs to the trusted CLI, and server policy is unattested. A production artifact/private-store receipt and trusted user-role approval ingress remain separate blockers after adapter qualification. Phase 2 remains `Blocked` at `19/22`; Phase 3 remains `NO-GO`.

### Trusted-host v2 attempt-terminal hardening — 2026-09-05

- Offline TDD closes the partial-consumption gap: after exclusive v2 marker creation, failures during marker write, marker `fsync`, state-root `fsync`, or marker `lstat` preserve the exhausted one-shot state and return fixed minimal terminal evidence. The receipt is always `blocked`, adapter/runtime-ineligible, and authority-empty; incomplete marker binding remains explicit rather than being upgraded or refunded.
- Recovery accepts only the locally observed, WeakMap-bound partial v2 budget. Arbitrary preflight, skill-packet, or invocation-shaped input cannot enter the terminal receipt. Fault injection against the default live state root is rejected before the callback can run.
- RED/GREEN and independent final gates pass: focused source/subscription `47/47`; `pnpm test:skills` `266/266` (`220` Node + `46` Vitest); `pnpm test` `232/232`; deterministic eval `20/20`; syntax, Prettier, diff, mirrors, Astro check, and lint pass. Astro reports `0` errors and `11` existing non-blocking hints. Tester, debugger, and reviewer verdicts are `GO`.
- No live qualification CLI, Claude/provider/network/auth/Keychain access, marker consumption, scratch retry, A/B, approval, promotion, sync, publication, commit, or push occurred. The v2 live marker remains absent and no scratch residue exists.
- Decision: this is offline fail-closed hardening only. Phase 2 remains `Blocked` at `19/22`; Phase 3 remains `Pending`/`NO-GO` at `1/22`. A real v2 qualification still requires separate owner authorization, and adapter qualification alone cannot close the production-artifact/private-store or trusted-approval gates. Report: [trusted-host v2 P1 offline finalize](./reports/pm-260905-0904-trusted-host-v2-p1-offline-finalize.md).
- Docs impact: completed. [README](../../README.md#shadow-skill-learning) now owns the public v2 command and signed-host residual-risk/authority boundary; this phase file remains checkpoint authority.

## Risk Assessment

| Risk                                     | Signal                                                        | Mitigation / response                                                                           |
| ---------------------------------------- | ------------------------------------------------------------- | ----------------------------------------------------------------------------------------------- |
| Controller becomes a second opaque agent | Reports cannot be reproduced without model reasoning          | Keep mechanics deterministic; human/LLM judgment enters only as hash-bound evidence             |
| Self-approval                            | Candidate and judge share one unreviewed verdict              | Require isolated audit plus nonce-bound trusted user-role approval; controller cannot create it |
| Prompt injection into rules              | Source text appears in proposed instructions without triage   | Treat source text as data; promotion requires classified root cause and allowlisted diff        |
| State tampering                          | Hash or base skill differs at review time                     | Fail closed and rerun evaluation from the new baseline                                          |
| Cost/latency growth                      | Every run invokes full corpus                                 | Focused case during iteration; full corpus only at proposal/promotion gates                     |
| Partial promotion/sync                   | Receipt shows mixed destination hashes or interrupted stage   | Reconcile transaction journal; restore verified snapshots; block new promotion                  |
| Wrong runtime/skill loaded               | Observed resolved path/tree hash differs from manifest        | Reject arm; start a fresh isolated process from the exact worktree                              |
| Reviewer learns mapping                  | Review process can read mapping, seed, Git diff, or raw names | Reject verdict; rematerialize opaque packet in an isolated reviewer process                     |
| Private artifacts disappear              | Referenced content hash cannot be reopened                    | Block promotion/monitoring; retain through rollback window; record explicit destruction         |

## Security Considerations

- Do not execute commands embedded in events, fixtures, articles, or audit prose.
- Resolve logical roots once, bind realpaths in receipts, and reject absolute/traversal paths, symlink escapes, permission drift, or writes outside the exact process-owned root.
- Treat Git ignore as anti-commit convenience only, never as confidentiality or retention. Complete artifacts must stay outside Git worktrees.
- Local JSON approval prevents candidate/agent self-approval only when host user-role provenance is available. It is not protection against a hostile local account/process; use signed Git/PR approval if that threat enters scope.
- Mutation authority remains outside the controller and requires current user authorization.

## Unresolved Questions

- The authoritative rollback-window closure record and trusted destruction-authorization ingress are not yet available on this host.
- Retention/disposal policy for abandoned or never-promoted candidates remains unspecified; their destruction stays blocked.
- Atomic stranded-lock recovery is unavailable without a kernel serializer or atomically consumed host recovery lease; exact lock detection therefore blocks rather than mutates.


### Trusted-host v2 authorized live result — 2026-09-05 23:25 +07

- Owner confirmed committing the reviewed offline checkpoint and exactly one live v2 qualification in the current task. Checkpoint commit: `bb9bb906123f913e6a273d7ec88c361a8307cbd1`; tree: `0a7f70ec65153c398f85c86984e4bd130418c18e`. Worktree was clean before execution. This conversational authorization is not a trusted user-role approval-ingress artifact.
- The v2 marker was absent before invocation and is now consumed, owner-owned, regular, mode `0600`, with its attempt digest matching the terminal receipt. Marker SHA-256: `bd57ac047aec87f809db6fb6d22f04872555f83a480a98b71a9df57d05310fec`. No retry occurred; this budget cannot be reused.
- Terminal result: `blocked`, `adapterEligible: false`, `eligibleForAgentRuntime: false`, `authorityGranted: []`. Failure: `CLAUDE_PROXY_TARGET_DENIED`; evidence: `CLAUDE_PROCESS_TIMEOUT` after the configured 120-second timeout. The proxy rejected a CONNECT authority unequal to its exact allowlisted authority; the sanitized receipt does not retain the rejected target. No accepted proxy tunnel or successful model execution was attested.
- Source, dependency bytes, and all three loaded skill packets remained stable across the process interval. Source is now execution-bound, while `modelExecutionObserved` remains false. Dependency installation integrity remains unverified.
- Output firewall retained stdout length/hash only (`2857` bytes); stderr was empty. No raw output or credentials were retained. Cleanup succeeded, scratch was removed, runtime-snapshot residue count was zero, and the launched qualification process exited.
- Phase 2 remains `Blocked` at `19/22`; Phase 3 remains `Pending` / `NO-GO`. Production artifact/private-store evidence and trusted user-role approval ingress are still missing. Any further live diagnostic or adapter attempt needs a separately approved scope; do not reset the v2 marker or silently widen the network allowlist.
- Evidence: [v2 terminal receipt](./reports/claude-subscription-trusted-host-adapter-v2-qualification.json), SHA-256 `99cc0c3d001de0ddd4f36217a27ca734e1f7c66b6cd5d0000ad0aedfb0852192`. Offline focused tests immediately before checkpoint approval passed `47/47`; plan validation and diff checks passed. No push, A/B, promotion, or skill installation occurred.


### Offline target diagnostics and completion design — 2026-09-06

- Added fixed-category, locally branded first-rejected-CONNECT diagnostics to blocked host terminal assembly. Existing proxy receipt schema, exact allowlist, eligibility, v2 marker and historical receipt are unchanged. Unknown targets are redacted; diagnostic labels do not authenticate the request origin.
- Validation: skill tests 269/269; unit tests 232/232; deterministic assertions 20/20; repo mirror, Astro, lint, build and diff checks pass. No live attempt occurred.
- Artifact sink/read-back, authenticated approval ingress, controller-ticket and home resolver integrations remain design work. Phase 2 remains Blocked at 19/22; Phase 3 remains Pending/NO-GO at 1/22.
- This host's implementation/design packet is `/Users/plateau/Project/nguyennlt.com/plans/260906-0016-learning-runtime-completion/`; it is stored in the primary project's plans directory under the current session's documentation-location constraint. Code changes are in this controller worktree.


### Validated artifact delivery implementation — 2026-09-06

- Shared strict SDK validation now supports final-text delivery to a host-owned sink. A local bridge writes via the existing provisioned private store, reads bytes back through a fresh resolver, and hashes output/storage evidence. Sink errors are sanitized and the old hash-only qualifier receipt is unchanged.
- Local delivery remains execution-unattested, runtime-ineligible and authority-empty; no production host runner is wired and no production artifact receipt exists. Authenticated owner ingress was not found among current runtime tools; fallback choice remains pending.
- Verification: focused SDK/store 39/39; skills 276/276; unit 232/232; deterministic 20/20; mirrors, Astro, lint, build pass. Consumed v2 marker and historical receipt remain byte-identical. No live invocation or retry.
- Primary-project implementation report: `/Users/plateau/Project/nguyennlt.com/plans/260906-0110-validated-artifact-delivery/verification.md`. Phase 2 stays Blocked 19/22 and Phase 3 stays Pending/NO-GO 1/22.


### Separate diagnostic runner preparation — 2026-09-06

- Reviewed pending target-diagnostic and artifact-delivery changes locally. Added `--diagnose-trusted-host` with one fixed diagnostic marker/kind and no CLI budget/runtime overrides. Shared host execution preserves source/skill binding, signed snapshot, exact allowlist and cleanup; diagnostic outcomes remain adapter/runtime-ineligible even after successful connectivity.
- Offline tests cover distinct budget/reuse refusal, partial marker failures, live-root fault-hook denial, override refusal and qualified-result demotion. Focused subscription/source 52/52; full skills 281/281; application unit 232/232; deterministic 20/20; mirrors, Astro, lint and build pass.
- Diagnostic live marker absent; consumed v2 marker and prior receipt unchanged. No live invocation, auth observation, retry, A/B, approval or promotion performed. Phase 2 remains Blocked 19/22; Phase 3 remains Pending/NO-GO 1/22.
- Primary-project scope/review packet: `/Users/plateau/Project/nguyennlt.com/plans/260906-1116-diagnostic-runner/`. The next live run requires separate owner confirmation on the committed checkpoint and fixed scope.


### Authorized diagnostic live result — 2026-09-06

- One owner-approved diagnostic ran on clean `5da7e5e01fc62d10a2e61a5aa5ae1e24a9083ca3`. Result blocked: `CLAUDE_PROXY_TARGET_DENIED` with `CLAUDE_PROCESS_TIMEOUT`. First rejected target category is `other-target-redacted`; actual target and authenticated origin remain unknown. No accepted proxy tunnel/model response attested.
- Source, dependencies and skill packet stable; cleanup succeeded and no runtime snapshot residue remained. The diagnostic marker is consumed and revalidated; old v2 marker unchanged. No retry or allowlist change occurred.
- [Diagnostic terminal receipt](./reports/claude-subscription-diagnostic-attempt-v1.json), SHA-256 `c5d8c239fbb1beb75bf9aaf494dbeb5db055efd668705106d6db287821aca050`. Adapter/runtime-ineligible and authority-empty. Phase 2 stays Blocked 19/22; Phase 3 stays Pending/NO-GO 1/22.


### Documented public-target classification — 2026-09-06

- Official network documentation identifies subscription authentication endpoints outside the API-only allowlist; this is a policy compatibility concern, not proof of the historical rejected target. Added finite diagnostic labels for five exact public service hosts, still denied with zero upstream dials.
- Focused tests 48/48 and full skills 281/281 pass; no live call or marker change. Actual denied hostname remains unknown. Main phase gates unchanged.
- Owner decision packet: `/Users/plateau/Project/nguyennlt.com/plans/260906-1146-public-target-diagnostics/findings-and-decision.md`. It proposes either retaining API-only policy for another separately approved diagnostic, or reviewing an authentication-aware bounded policy. No network scope change is implemented.


### Owner subscription-authentication constraint — 2026-09-06

- Owner clarified: use official Claude Code through Claude.ai subscription OAuth; direct API/API-key access is a fallback only if that approach is demonstrated infeasible. Current target denial/timeout is not such proof. No automatic API fallback on error.
- Code check confirms the selected runner requires Claude.ai Pro/Max status and uses explicit credential-free subprocess environments, leaving token handling inside the CLI. Four focused environment/attestation/routing tests plus the negative non-subscription-status test pass offline.
- An API hostname is a network destination, not a billing/authentication choice. Pending endpoint-policy proposals retain the subscription CLI path. No auth observation, network-policy change or live retry occurred in this check.


### Subscription connector isolation — 2026-09-06

- Explicitly disabled Claude.ai cloud MCP discovery in the constructed subprocess environment with `ENABLE_CLAUDEAI_MCP_SERVERS=false`, supplementing strict empty MCP config. Official MCP/environment documentation supports the switch; its key is present in installed CLI 2.1.251. Static presence is not runtime enforcement evidence.
- RED: environment-contract test failed before implementation. GREEN: focused subscription/proxy 48/48; aggregate skill tests 281/281. Both runtime launch callers use the environment directly; no credential inheritance or API fallback was introduced. Formatting and diff checks pass. Local review only.
- Old v2 and diagnostic consumed-marker digests remain identical. No live/auth invocation, attempt creation, network expansion, or promotion occurred. Main phase gates remain unchanged.
- Report and remaining network decision: `/Users/plateau/Project/nguyennlt.com/plans/reports/implementation-260906-1213-subscription-connector-isolation.md`.


### Approved subscription network policy — 2026-09-06

- Owner agreed to implement/test exact API, Claude.ai and platform TLS hosts: one reserved tunnel per host, three total. Added explicit subscription proxy entrypoint; 120-second tunnel ceiling, aggregate bytes, reservation before dialing, no retry after failure. Old API-only entrypoint and historical commands remain unchanged.
- Schema-2 transport receipts expose exact policy and per-host counts without payloads/credentials; runtime eligibility remains false. Integration into a new host runtime/attempt is still required. OAuth policy unchanged.
- Focused 53/53; aggregate skills 286/286; lint, mirrors, format/diff pass. Local review only. Both consumed markers unchanged. No live call, new budget, commit or promotion. Phase 2 remains Blocked 19/22; Phase 3 Pending/NO-GO 1/22.
- Primary report: `/Users/plateau/Project/nguyennlt.com/plans/reports/implementation-260906-subscription-network-policy.md`.


### Subscription network host integration — 2026-09-06

- Added explicit `--subscription-network-host --attempt-id <uuid>` mode. Shared signed-host lifecycle selects the approved three-host proxy, fixed 120-second process timeout and distinct nonrenewable marker. Legacy v2/diagnostic commands retain their old policy and budgets.
- Schema-2 transport validation checks exact policy/keys/counts; success requires the API tunnel and no failed/pending reservations. Schema-4 terminal identity binds policy and actual transport hash, including budget-failure and preterminal paths. OAuth, source/skill/runtime binding, output firewall and cleanup remain enforced; full runtime eligibility remains false.
- Offline: focused 68/68; skills 289/289; unit 232/232; deterministic 20/20; mirrors, lint, Astro (0 errors/warnings), build (39 pages), format/diff pass. Local review only. Live path is not yet qualified. New live marker absent; both old consumed markers byte-identical. No Claude/auth invocation.
- Main gates unchanged: Phase 1 16/16, Phase 2 Blocked 19/22, Phase 3 Pending/NO-GO 1/22. New runtime qualification still needs an explicitly authorized exact-source live attempt, followed by production artifacts/private-store and trusted user-role ingress.
- Primary report: `/Users/plateau/Project/nguyennlt.com/plans/reports/implementation-260906-1224-subscription-host-runner.md`.


### Authorized subscription network live result and offline diagnostics — 2026-09-06

- Owner authorized exactly one live invocation on clean `b66d6db6ef9c2c2bc0ae06fc185941a80a1cf615`, attempt `51e54d48-0e58-4150-898e-d5f8d597ac90`. Result `blocked`, `CLAUDE_PROCESS_FAILED`, exit 1, no signal. No timeout or recorded target rejection. Model success not attested; no conclusion that OAuth is impossible.
- [Terminal receipt](./reports/claude-subscription-network-host-attempt-v1.json), SHA256 `b3d9f8ed8f84d8ecae1dd83fb83fc15e28747d03e757d578463eb29e33761890`. stdout 2922 bytes hash-only, stderr empty. Actual error text and per-host counts were not retained. Source/dependencies/skill packet stable; cleanup succeeded; snapshots absent. Marker consumed, owner/mode/attempt verified, SHA256 `fcb5d63bf9984b7f00b1f3bdbae6736e4ac07831fb08a47bcdcfaa0d2debb388`. No retry.
- Continued offline: opt-in failed-process JSONL labels retain only fixed subtype/API-status categories, not messages. Malformed, oversized or ambiguous streams become unrecognized. New network terminals project validated per-host reservation/connection counts. Legacy collector diagnostics unchanged. Labels are not authenticated provider evidence. These changes cannot reconstruct the historical failure.
- Focused 82/82 and aggregate skills 291/291 pass; formatting/diff pass. Local review checked opt-in/default behavior, limits, redaction, actual proxy validation before count projection and unchanged authority. All three consumed markers unchanged after offline work. No new live budget created.
- Main checklist reconciliation: Phase 1 16/16, Phase 2 Blocked 19/22, Phase 3 Pending/NO-GO 1/22. Report: `/Users/plateau/Project/nguyennlt.com/plans/reports/implementation-260906-1233-live-failure-diagnostics.md`.


### Owner-approved direct CLI simplification — 2026-09-06

- Owner approved normal installed Claude CLI/OAuth as the preferred runner. New `pnpm skills:runtime:run` / `--direct` path omits CONNECT proxy, executable snapshot and one-shot network marker; old commands/markers remain historical and unchanged. This supersedes requiring proxy qualification before a direct CLI probe.
- Keep OAuth-only preflight, empty tool/MCP configuration, disabled hooks/session persistence, bounded process/output, source/skill/input/binary before-after hashes, actual-model/output evidence and host-owned sink. No OS isolation, promotion or publication authority is claimed. First run may use CLI default; paired comparisons must pin the observed full model ID.
- Main gates remain Phase 2 Blocked 19/22 and Phase 3 Pending/NO-GO 1/22 pending verified direct execution and production artifact/approval integration. Implementation report: `/Users/plateau/Project/nguyennlt.com/plans/reports/implementation-260906-1425-direct-cli-runner.md`.


### Direct CLI runner verified — 2026-09-06

- Preferred runner implemented at `231380a`, fixed at `041f281`: CLI auxiliary usage must not be mistaken for the primary generation model. Stream initialization and assistant messages now identify the primary model; auxiliary usage is recorded separately.
- [Successful smoke](./reports/claude-direct-runtime-smoke.json): completed, exit 0, stderr empty; output hash matches `OAUTH_CLI_OK`. Claude.ai Pro OAuth; primary `claude-opus-5`, auxiliary `claude-haiku-4-5-20251001`. Source, skill packet and executable stable. Receipt SHA256 `3555bd911e0b557c2b7dd2644d6e774af764f3d90d19674b43abad15bd5e55d0`. Initial parser-rejected receipt preserved separately.
- Final aggregate skill tests 295/295. Lint, Astro check, site build, formatting and diff checks passed during implementation. Local review only. Historical markers preserved. No raw output retained or publication authority granted.
- Simplified runner delivery complete. Main learning-loop gates remain Phase 1 16/16, Phase 2 19/22 Blocked, Phase 3 1/22 Pending. Paired runs must pin the observed primary model. Private production artifacts and trusted approval integration still required.


### Direct OAuth artifact persistence verified — 2026-09-06

- Source commit `8795b16c351acbad8d4bac7838251de615b90105` connects validated output to the existing private store. Preflight excludes all registered Git worktrees and approval/controller roots; storage mode cannot provision a new store or override its root. Immutable write plus fresh resolver read-back binds the storage receipt to the output hash.
- One live Claude.ai Pro OAuth smoke completed: primary `claude-opus-5`, exit 0, stderr empty, 12-byte output persisted. Source, skills and executable stable. A separate process reopened the stored bytes and confirmed the hash. [Sanitized receipt](./reports/claude-direct-artifact-smoke.json), SHA256 `1ed4da22e9dd572313710d27bb6df29054505de1e69ee04cc0769eb4ebff04df`. No output body is tracked.
- Retention floor: `2026-10-06T09:26:03.709Z`; expiry does not authorize deletion. No promotion or publication authority, API-key fallback, or automatic retry. Existing historical attempt markers were not changed.
- Offline validation: 251 Node tests plus 46 Vitest tests, total 297/297; formatting and diff checks pass. Local review checked preflight ordering, immutable metadata, replay/conflict handling, read-back binding and authority preservation.
- Phase 2 stays Blocked 19/22, Phase 3 Pending 1/22. This completes production storage wiring and a real smoke artifact, not complete paired A/B artifacts. Remaining work: comparable execution integration for the frozen corpus, trusted user-role approval ingress, and retention/deletion authorization integration. Do not require early deletion of the retained smoke to prove storage.


### Explicit arm skill sources — 2026-09-06

- Direct host callers can select a canonical skill-source root with an expected packet SHA256 and explicit model ID. Preflight rejects aliases, wrong arm bytes, stale hashes and mutable model labels; the same content lock is rechecked after execution. Receipt includes the sanitized file/hash inventory, and artifact storage excludes the selected source root. Default CLI smoke behavior remains available.
- RED: missing source-lock export; GREEN: focused direct/storage 7/7, aggregate skills 298/298 (252 Node + 46 Vitest). Final added storage-root exclusion assertion passes focused tests. Lint, Astro check (0 errors/warnings; 11 hints), 39-page build and diff checks pass. Local review only; no live model call, API fallback, skill edits, promotion or publication.
- All phases reconciled: 16/16, 19/22 Blocked, 1/22 Pending. This satisfies a prerequisite of exact arm execution, not the whole execution gate. Next: reconcile frozen execution-receipt schema and verifyShadowExecution with the already-approved direct-host boundary; their current literals require OS read-only/inference-only evidence and must not be fabricated from direct receipts. Then bind real paired manifests/artifacts and trusted approval ingress.
- Report: `/Users/plateau/Project/nguyennlt.com/plans/reports/implementation-260906-1825-direct-skill-source.md`.
