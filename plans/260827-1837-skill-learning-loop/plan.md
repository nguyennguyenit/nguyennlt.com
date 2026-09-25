---
title: 'Skill learning loop and ELI10 refactor'
description: 'Build a fail-closed outer learning loop, then A/B-test an ELI10 clarity refactor of the editorial writing and audit skills.'
status: paused
priority: P1
effort: '24h + model/review runtime'
branch: codex/skill-learning-loop
tags: [refactor, experimental, editorial, ai]
blockedBy: []
blocks: []
created: 2026-08-27
---

# Skill learning loop and ELI10 refactor

> **Paused 2026-09-25 by owner decision.** The skill refactor moved to the lightweight plan `plans/260925-loosen-blog-skills/` on branch `codex/loosen-blog-skills` (from `origin/main`). This plan's attestation, approval-ingress, and transactional-promotion infrastructure is not required for that work. Reusable pieces (corpus-v1 fixtures, deterministic eval, direct OAuth runner, private store) may be revisited in a separate, time-boxed learning-loop plan.

## Overview

Create a filesystem-backed outer learning loop for `blog-write`, `blog-audit`, and `blog-visuals`. Historical failures become sanitized eval cases, not immediate permanent rules. Refactor writing guidance only after blind A/B evidence shows that an adult-beginner audience with ELI10 clarity reads more naturally without weakening factual accuracy, Trust, approval, or publication contracts.

## Scope Challenge

- Existing code: reuse the three project skills, article analyzer, visual-manifest validator, Vitest, plan reports, and `scripts/sync-agent-skills.sh`.
- Requested scope: golden eval corpus, shadow learning events, fail-closed promotion policy, ELI10 candidate refactor, blind A/B, owner approval, and three-mirror sync.
- Complexity: 3 sequential phases; file-backed state only. No database, vector store, new standalone skill, automatic merge, or self-edit during a production run.
- Selected mode: HOLD SCOPE. Prior session review supplies the research baseline; implementation remains tests-first and approval-gated.

## Decisions

- Audience remains a capable adult beginner; ELI10 is a comprehension outcome, not a child persona.
- Say the literal meaning first, then analogy. Preserve adult dignity, qualifiers, uncertainty, and real terminology.
- Hard invariants remain hard. Deterministic checks move to scripts where practical. Style guidance remains outcome-based.
- Raw session logs and private prompts are not committed. Fixtures contain minimal sanitized excerpts and provenance identifiers. Complete A/B artifacts live in a stable user-private store outside every repository/worktree with `0700` directories, `0600` files, explicit retention, and deletion receipts.
- The frozen corpus is immutable for a candidate cycle and pinned to an owner-approved Git commit plus corpus hash. A case change creates a new corpus version in Phase 1 and invalidates every existing candidate and approval.
- Only reproduced `skill-gap` and tested `tool-bug` findings enter the learning candidate path. `human-preference` exits to a separately authorized owner-directed change; approval alone never reclassifies it.
- Baseline and candidate run in fresh Agent-runtime processes from exact worktrees through one approved adapter class: an OS-enforced isolated adapter or the owner-approved official signed Claude Code host adapter. Each process must attest its resolved skill/reference hashes and a comparable execution manifest; missing adapter qualification or attestation blocks evaluation.
- Blind mapping stays private until both independent verdicts are sealed. The independent auditor uses a frozen audit-skill hash, a different run ID, opaque inputs, and no write access to candidate, corpus, mapping, or approval state.
- Owner approval remains a local JSON artifact, but neither `capture` nor the candidate/controller may create it. A trusted orchestration boundary records a one-time nonce plus a user-role task event after the exact diff and evidence hashes are displayed. If the host cannot provide that boundary, promotion blocks or uses a separately approved signed Git/PR fallback.
- `promotion-check` remains evidence-only. A separate transactional promotion tool consumes the immutable approved candidate, revalidates hashes immediately before mutation, verifies destination hashes afterward, and records rollback/reconciliation receipts.
- Repository and user-level mirror installation are separate transactions. Sync is limited to the three declared skills, rejects symlinks/unexpected source entries, preserves unrelated mirror siblings, and supports dry-run, verification, rollback, and crash recovery.
- A production run is forbidden to modify its loaded skill. An OS-enforced adapter proves that boundary directly; the signed host adapter relies on the exact signed binary and tool/customization-empty contract, then compares bound source and dependency identities before and after the exact model process and blocks on observable drift. Controller, baseline, candidate, report, private-store, and host-owned approval-evidence roots retain explicit, non-overlapping controller-side write authority and are bound into every run manifest.
- Existing user-approved structure is not silently removed. Any proposal to relax `Trả lời nhanh` or sapo limits must show A/B evidence and obtain a separate owner decision.

## Phases

| #   | Phase                                                                                      | Status    | Effort | Dependency |
| --- | ------------------------------------------------------------------------------------------ | --------- | ------ | ---------- |
| 1   | [Freeze baseline and define eval contracts](./phase-01-baseline-and-eval-contracts.md)     | Completed | 6h     | None       |
| 2   | [Build the shadow learning controller](./phase-02-build-shadow-learning-controller.md)     | Blocked   | 10h    | Phase 1    |
| 3   | [Refactor for ELI10, run blind A/B, and promote](./phase-03-refactor-eli10-and-promote.md) | Pending   | 8h     | Phase 2    |

## Architecture

```text
owner-approved bootstrap commit -> immutable corpus/baseline
  -> isolated baseline + candidate runtimes -> private opaque artifacts
  -> deterministic import/assertions -> sealed blind review + independent audit
  -> nonce-bound owner approval -> promotion-check ticket
  -> transactional canonical apply -> repo mirror transaction
  -> separately authorized user-level install -> monitoring/reconcile/rollback
```

## Dependencies

- No semantic cross-plan blocker. The Security rewrite and prior editorial work are read-only fixture sources.
- Current plan files and one cited audit report are untracked. Before implementation, create `codex/skill-learning-loop` from an owner-approved `origin/main` SHA, transfer only the four approved plan files plus sanitized fixture evidence with recorded hashes, and commit that bootstrap. Do not create baseline/candidate worktrees until `git ls-files` proves every required source exists in the controller commit.
- Resolve stable `controllerRoot`, immutable `baselineRoot`, disposable `candidateRoot`, controller-owned `reportsRoot`, OS user-data `privateStoreRoot`, and host-owned `approvalEvidenceRoot`. The last two stay outside all Git worktrees and are mutually write-isolated. Only the controller writes tracked reports; generation roots are read-only except for a host-owned output channel into the private store; the controller consumes approval JSON read-only from `approvalEvidenceRoot`.
- Every runtime must prove a fresh process, exact loaded-skill hashes, an empty tool/customization surface, source/dependency binding around model execution, output-firewall handling, and user-role approval ingress. Filesystem and direct-network denial may be proved either by an OS-enforced adapter or replaced only by an owner-approved exact signed-host adapter receipt that names the residual host-read and direct-network risks without claiming enforcement. Missing evidence for the selected adapter class is `BLOCKED`.
- The owner approved removing the untracked `.cursor/skills/Skill SEO.zip` on 2026-08-27; it was moved to Trash and no longer contaminates mirror comparison.

## Success Criteria

- [x] At least five sanitized cases cover readability, complete thoughts, running-example continuity, Trust, and failure handling.
- [x] At least one additional visual case covers manifest validation, asset hashes, private-prompt exclusion, visible owner review, and unresolved `blocked` behavior before the controller claims support for `blog-visuals`.
- [x] Learning events distinguish `skill-gap`, `tool-bug`, `input-gap`, `execution-miss`, `model-variance`, `human-preference`, and `external-failure`.
- [x] Corpus and deterministic eval code are immutable after candidate creation; any change creates a new version and invalidates the cycle.
- [x] The controller refuses direct observation-to-promotion, stale hashes, mutable corpus, unapproved candidates, unverifiable execution receipts, forbidden paths, or hidden regressions.
- [ ] Every A/B arm proves its loaded skill/reference hashes and comparable execution manifest. Two predeclared counterbalanced pairs per case complete with zero material candidate regressions; no discretionary reruns.
- [ ] Complete A/B artifacts and mapping remain outside Git/worktrees with enforced permissions and retention through the monitoring/rollback window; tracked reports contain sanitized hashes, bounded rationale, and receipts only.
- [ ] Independent audit evidence proves a separate run, frozen auditor bytes, opaque input, and write isolation.
- [ ] Every owner approval binds the candidate, corpus, execution, paired review, independent audit, approval challenge, nonce, and user-role event; the later promotion ticket binds that approval and controller/candidate operations cannot manufacture either artifact.
- [ ] Transactional promotion applies exactly the approved bytes, verifies canonical/repo/home destinations, and can reconcile or roll back after interruption.
- [ ] ELI10 means teachable causal flow for an adult beginner, never childish voice or inaccurate analogy.
- [ ] Owner approves the candidate diff before `.agents/skills/` changes are promoted.
- [ ] Focused tests, `pnpm test`, `pnpm test:skills`, `pnpm skills:eval:deterministic`, `pnpm skills:check`, `pnpm check`, and `pnpm lint` pass locally and in CI without touching unrelated WIP.

## Unresolved Questions

- None.

## Validation Log

### Creation validation — 2026-08-27

- Initial planning pass sampled 10 representative paths/contracts; 10 verified, 0 failed, 0 unverified.
- `ak plan validate`: structurally valid.
- Cross-plan scan: no blocker; Security rewrite and editorial visual plans are completed, Editorial Studio excludes AI writing/audit/image generation.
- Whole-plan consistency sweep: all four plan files reread; 6 decisions checked; 0 stale references; the ZIP promotion blocker was resolved by owner-approved removal.

### Session 1 — 2026-08-27

**Trigger:** Owner invoked `ak:plan validate` before implementation.
**Questions asked:** 3

#### Verification Results

- **Tier:** Standard
- **Claims checked:** 30
- **Verified:** 28 | **Failed:** 1 | **Unverified:** 1
- **Failed:** Raw A/B storage had no concrete Git-ignored path; all sampled candidate locations were trackable.
- **Unverified:** The plan required same-model A/B without naming the execution boundary responsible for generation.
- **Resolution:** Both gaps are now explicit design contracts. They remain implementation work, not claims that the files or runner already exist.

#### Questions & Answers

1. **[Security / Privacy] Where should raw A/B outputs be stored?**
   - Options: Git-ignored local directory with only hashes and sanitized reports tracked (Recommended) | Store full outputs in plan reports | Do not retain raw outputs
   - **Answer:** Git-ignored local directory with only hashes and sanitized reports tracked.
   - **Rationale:** Preserves reproducibility without committing private prompts or complete draft artifacts.
2. **[Architecture] What should execute baseline and candidate generations?**
   - Options: Agent runtime runs each pair while the controller locks and evaluates evidence (Recommended) | Controller calls provider APIs directly | Reuse existing outputs only
   - **Answer:** Agent runtime runs each pair while the controller locks and evaluates evidence.
   - **Rationale:** Keeps provider credentials and nondeterministic model execution outside the deterministic controller.
3. **[Approval] How should owner approval be recorded?**
   - Options: Local hash-bound approval file created only after explicit owner confirmation (Recommended) | Signed Git commit or tag | GitHub pull-request approval
   - **Answer:** Local hash-bound approval file created only after explicit owner confirmation.
   - **Rationale:** Fits the single-owner local workflow while preventing a generic audit `PASS` from becoming approval.

#### Confirmed Decisions

- Private artifacts (superseded by Red Team Session 1): repo-local `.skill-learning-private/<run-id>/`; replacement is the permissioned external user-data store.
- Generation boundary: Agent runtime; controller performs deterministic evidence handling only.
- Approval evidence: local JSON bound to candidate, corpus, review, and audit hashes; no cryptographic identity claim.

> Superseded by Red Team Review Session 1: raw outputs move to a permissioned user-private store outside every repo/worktree. Local JSON approval remains, but only a trusted nonce-bound user-role ingress may create it; a hostile local OS account/process remains outside this non-cryptographic threat model.

#### Action Items

- [x] Superseded: do not use repo-local `.skill-learning-private/`; provision the external private store in Phase 2.
- [x] Expanded by Red Team Session 1: `evaluate` rejects missing or mismatched execution receipts, including loaded skill bytes, model/runtime identity, prompts, tools, network, sandbox, and isolation evidence.
- [x] Superseded: `capture` no longer accepts approval artifacts; trusted host ingress creates nonce-bound approval evidence.

#### Impact on Phases

- Phase 1: contracts gain private-artifact and approval provenance fields.
- Phase 2 (superseded by Red Team Session 1): controller boundary, repo-local ignored storage, import checks, and approval capture were made explicit; the red-team design replaces storage and approval ingress.
- Phase 3: paired execution and promotion gates use those exact contracts.

#### Whole-Plan Consistency Sweep

- Files reread: `plan.md`, `phase-01-baseline-and-eval-contracts.md`, `phase-02-build-shadow-learning-controller.md`, `phase-03-refactor-eli10-and-promote.md`.
- Decision deltas checked: 3 — private storage, Agent-runtime execution, hash-bound owner approval.
- Reconciled stale references: 4 — storage path, provider boundary, approval artifact path, and controller write allowlist.
- Unresolved contradictions: 0.

### Offline macOS host checkpoint — 2026-08-29

- Validation: focused host tests `32/32`; `pnpm test:skills` `192/192` (`146` Node + `46` Vitest); live offline qualification passed its declared offline checks.
- Runtime evidence: two distinct fresh processes loaded the same 18-file, 312463-byte packet (`9a950da3c1bf7b4de9532772ef1b3fba19d7609d9974c7c108ca3b9ba065d98e`; tree `d3c8e34db8c0428af1b7952b9c7f615af38a9139d443b5d620194a0a4dae1d05`) under runtime `1495eb7c42d3b4451f5f1cd38b6d498d22a4a38c802bc2be5c1cf1795e64820d` and sandbox profile `850cbba9637a1c7335d531ae2e8446d913852b838d4b253381adde43af070c39`.
- SDK output firewall: typed allowlists/enums reject unknown or nested callable/history fields, raw or host-path fields, overloaded values, and nonzero or structured server-tool/subagent metrics.
- Private-store evidence: the external root is `ready-empty`, outside repository worktrees, permissioned `0700`/`0600`, and reconciled cleanly; it contains 0 artifacts, 0 production write receipts, and 0 production destruction receipts.
- Decision: Phase 2 remains `Blocked`; Phase 3 remains `Pending` and `NO-GO`. Production transport, provider identity, trusted approval ingress, and production artifact receipts remain absent; no related unchecked item is closed.
- Authority: no owner approval, runtime eligibility, promotion, home sync, publication, plan completion, commit, or push is claimed.
- Evidence: [offline Claude host qualification](./reports/claude-host-offline-qualification.json), [private-store host provisioning](./reports/private-store-host-provisioning.json), and [PM checkpoint](./reports/pm-260829-1025-claude-host-offline-checkpoint.md).

### Qualified bare-auth checkpoint — 2026-08-29

- The host is logged in through a Claude subscription, but the exact qualified runtime uses `--bare`. Claude Code 2.1.241 documents that this mode never reads OAuth, Keychain, or `CLAUDE_CODE_OAUTH_TOKEN`; only `ANTHROPIC_API_KEY`, an explicit `apiKeyHelper`, or a separately qualified cloud-provider path can authenticate it.
- No `ANTHROPIC_API_KEY`, explicit helper for the qualified runner, or cloud-provider selection was present in the name-only host scan. No credential value, Keychain item, setup token, login state, or provider configuration was created, copied, or changed.
- A non-bare subscription run would be a new execution boundary and cannot produce admissible Phase 2 evidence without a separate qualification cycle. Production transport and authenticated model identity therefore remain blocked under `QUALIFIED_BARE_PROVIDER_AUTH_UNAVAILABLE`.
- Phase 2 stays `Blocked`; Phase 3 stays `Pending` and `NO-GO`. Generic continuation is not the later nonce-bound owner approval.
- Evidence: [bare-auth readiness](./reports/claude-bare-auth-readiness.json) and [PM checkpoint](./reports/pm-260829-1445-bare-auth-blocked-checkpoint.md).

### Subscription safe-mode checkpoint — 2026-08-29

- The exact-port macOS sandbox and one-use CONNECT proxy passed focused tests, but two bounded qualification attempts did not produce an eligible model run. Attempt 1 is inadmissible because the original error path discarded the proxy receipt. Attempt 2 retained a sanitized blocked receipt proving the process stopped before any CONNECT tunnel or provider/model call. A separate offline diagnostic indicated a denied temporary-directory creation, but the durable receipt does not independently attest that exact cause.
- The final receipt records `CLAUDE_PROCESS_FAILED`, `CLAUDE_PROXY_NO_TUNNEL`, `0` attempted/accepted tunnels, no raw stdout/stderr, no retained credentials/headers/payloads, `eligibleForAgentRuntime: false`, and `authorityGranted: []`. No further live attempt was authorized at that checkpoint.
- The owner later explicitly authorized one new qualification invocation with one fresh confined scratch root. The authorization is bounded to scratch-root write confinement, negative tests, and one exact-target tunnel attempt; it grants no credential change, request-envelope attestation, A/B, approval, promotion, sync, publication, Phase 2 completion, or Phase 3 authority.
- The one-shot attempt marker is consumed before scratch/proxy creation, cannot be refunded, and is not trusted approval evidence. Pre-live focused tests pass `22/22`; aggregate `pnpm test:skills` passes `216/216`. Phase 2 remains `Blocked` and Phase 3 remains `Pending`/`NO-GO` regardless of marker output until all remaining gates close.
- Verification: `pnpm test:skills` `214/214`; broader `pnpm test` `232/232`; lint, formatting, and diff checks clean. Final reviewer decision is `GO` for this blocked checkpoint only, not runtime qualification or Phase 3.
- Evidence: [subscription safe-mode blocked checkpoint](./reports/claude-subscription-sandbox-blocked.json) and [PM checkpoint](./reports/pm-260829-1619-subscription-sandbox-blocked-checkpoint.md).

### Confined scratch-root blocked outcome — 2026-08-29

- The one owner-authorized scratch-root attempt is consumed and cannot be retried. It opened one accepted exact-target CONNECT tunnel (`1/1`, 6217/4137 opaque bytes), then Claude exited `1`; no admissible model response or raw output body was retained. Scratch cleanup succeeded and the root is absent.
- The historical receipt remains immutable, blocked, runtime-ineligible, and authority-empty. A separate erratum records that its subprocess denial was ambiguous, its process identity was empirically reversible within a bounded PID space, terminal marker revalidation was absent, and controller source identity was not bound. Current marker integrity is only a post-run state check, not retroactive lifecycle proof.
- Future-only offline hardening passes focused Claude host/proxy/subscription tests `35/35`, `pnpm test:skills` `219/219` (`173` Node + `46` Vitest), and `pnpm test` `232/232`. Revalidation now occurs inside authority-empty binding, drift keeps its specific failure code, and receipts claim only revalidation during binding—not indefinite persistence.
- Session code review verdict is `GO` for the blocked checkpoint with no actionable findings. The review validates the post-live hardening within its stated scope; it is not a tracked signed approval and does not upgrade historical evidence or grant authority.
- No credential or Keychain change, retry, A/B generation, approval evidence, promotion, mirror/home sync, publication, commit, or push was performed or authorized. Opaque TLS, broad host reads, controller source provenance, production artifacts, and trusted user-role approval ingress remain open. Phase 2 stays `Blocked`; Phase 3 stays `Pending` and `NO-GO`.
- Evidence: [historical scratch qualification](./reports/claude-subscription-scratch-qualification.json) and [post-run erratum](./reports/claude-subscription-scratch-post-run-erratum.json).

### Source-attested host receipt checkpoint — 2026-08-30

- A deterministic offline preflight now imports the host controller twice in fresh macOS Seatbelt-confined Node processes and binds the exact committed repository modules, Node executable bytes, and allowlisted external module bytes. The preflight explicitly remains `import-only`, `executionBound: false`, `modelExecutionObserved: false`, and authority-empty.
- The existing outer host-receipt schema was already version 2, so the source-bound contract advances that outer receipt to schema version 3; the nested source-attestation receipt starts at schema version 1. Dependency install/lock integrity remains explicitly unverified even though the observed loaded bytes are bound.
- TDD and adversarial validation pass: focused source/host tests `22/22`; `pnpm test:skills` `231/231` (`185` Node + `46` Vitest); `pnpm test` `232/232`; check, lint, formatting, and diff gates pass. Final review is `GO` for this bounded offline slice.
- No Claude/provider call, credential or Keychain access, scratch-root retry, model execution, A/B generation, approval evidence, promotion, sync, publication, commit, or push occurred. The consumed scratch attempt and historical receipt remain unchanged; the historical receipt SHA-256 is `d1e739a5538a0784ebdca29e1879b94fbc2c1d24489d7a947ef9d8b792274d5e`.
- A live source receipt cannot be emitted from the current dirty implementation worktree: the CLI correctly fails closed with `SOURCE_ATTESTATION_HEAD_DRIFT`. It can be generated only after the implementation is separately approved and committed, against that clean committed HEAD.
- Decision: Phase 2 remains `Blocked`; Phase 3 remains `Pending` and `NO-GO`. No open Phase 2 item is closed. Evidence: [source-attestation checkpoint](./reports/pm-260830-0241-source-attestation-v2-checkpoint.md).

### Bare provider relay offline checkpoint — 2026-08-30

- The `--bare` path now has an offline-tested exact-port host relay, exact Anthropic TLS/protocol transport, closed provider-response firewall, synthetic child credential, bounded request lifecycle, and a callable host runner. Injected test boundaries are explicitly unattested and blocked.
- Verification passes focused provider/host/source `39/39`, `pnpm test:skills` `248/248` (`202` Node + `46` Vitest), `pnpm test` `232/232`, deterministic eval `20/20`, build/check/lint/mirror/format/diff gates, and independent tester/debugger/reviewer checkpoints.
- One legacy positive-control TCP connection to `1.1.1.1:443` occurred during the first assembler integration test and was removed from the offline path; it carried no credential/provider payload. The corrected test is local-only and receipt claims were narrowed accordingly.
- No live Claude/provider call, real credential/Keychain access, scratch retry, A/B, approval, promotion, sync mutation, publication, commit, or push occurred. Expected-request and credential-resolver provenance plus existing execution/artifact/approval gates remain open.
- Decision: Phase 2 remains `Blocked` at `19/22`; Phase 3 remains `Pending`/`NO-GO` at `1/22`. Evidence: [bare provider relay checkpoint](./reports/pm-260830-1527-bare-provider-relay-offline-checkpoint.md).

### Trusted subscription adapter decision — 2026-08-31

- Owner decision: accept the official Claude Code CLI, bound to its exact binary hash and Anthropic Developer ID signature, as the trusted provider adapter. The TLS request remains opaque by design; tool-free execution, exact-network confinement, a fresh process, the output firewall, and the external private-store gate remain mandatory.
- The future-only subscription path uses `--safe-mode`, `--restricted`, an explicit empty tool/MCP surface, `dontAsk`, one turn, and no session persistence. The controller never injects, reads, or retains an OAuth credential; personal fields from `claude auth status` are validated transiently and discarded.
- A trusted-adapter receipt can be assembled only inside the host runner after binary/auth/signature observation plus the sandbox, one-use proxy, output-firewall, attempt-budget, and cleanup lifecycle. The host copies bytes from one no-follow descriptor into a fresh private `0700` runtime-snapshot root with a `0500` executable, verifies the accepted Anthropic signature before any CLI execution, then hashes, observes, executes, and revalidates that snapshot. Supplied or cloned component receipts cannot claim adapter eligibility.
- This contract has its own fixed one-shot marker and receipt kind, consumed before any CLI/auth observation. Host observation and model execution share the exact host home context. The path does not retry, reinterpret, or upgrade the consumed scratch attempt or its immutable historical receipt.
- Accepted residual risks are recorded rather than hidden: the trusted CLI owns subscription authentication and its host-read surface, TLS request bytes are not observable, and server-managed policy remains unattested. On 2026-08-31 the owner explicitly excluded hostile same-UID path mutation from this trusted-host threat model; the reproducible swap/restore race remains documented as `TRUSTED_ADAPTER_SAME_UID_PATH_SWAP_OUTSIDE_THREAT_MODEL`, not silently claimed away. The policy flag is now enabled, while signature-before-execution, snapshot revalidation, cleanup, exact-network, output-firewall, and one-shot gates remain mandatory. Source-to-model binding, dependency integrity, a production artifact receipt, and trusted user-role approval ingress also remain blockers.
- Offline focused tests pass `43/43`, including non-empty agent/capability rejection, a real signed-executable snapshot execution plus codesign/path-replacement regression, pre-observation budget order, and single-home-context regressions. No Claude/provider call, auth/Keychain access from tests, new attempt-marker consumption, A/B run, approval evidence, promotion, sync, publication, commit, or push occurred. Phase 2 remains `Blocked` at `19/22`; Phase 3 remains `Pending`/`NO-GO` at `1/22`.

### Trusted subscription adapter live blocked outcome — 2026-09-01

- The owner authorized exactly one live qualification against clean source commit `83ed94d598a92fc1ebb247a9ea3d99a14bf285bc`. The dedicated marker was consumed before Claude/auth observation, revalidated during terminal binding, and cannot be retried.
- The signed runtime started in a fresh process under the exact-port sandbox and opened one accepted opaque TLS tunnel to `api.anthropic.com:443`, then exited `1`. The sanitized receipt records `CLAUDE_PROCESS_FAILED`, runtime ineligibility, and empty authority.
- Cleanup succeeded with no scratch or runtime-snapshot residue. No raw output, credential, headers, or payload were retained; the exact process error is therefore unavailable by design.
- The clean-HEAD import-only source receipt remained separate and was not execution-bound. Dependency integrity, production artifact/private-store receipts, and trusted approval ingress also remain open.
- Decision: Phase 2 remains `Blocked` at `19/22`; Phase 3 remains `Pending`/`NO-GO` at `1/22`. Evidence: [trusted live receipt](./reports/claude-subscription-trusted-adapter-qualification.json) and [PM checkpoint](./reports/pm-260901-0125-trusted-adapter-live-blocked-checkpoint.md).

### Host-trusted subscription execution decision — 2026-09-01

- Owner decision: complete the plan through the official Anthropic-signed Claude Code subscription CLI outside macOS Seatbelt. The exact executable hash, Anthropic Developer ID signature, team identifier, and pre/post snapshot identity form the trusted provider-adapter boundary. This decision supersedes exact-network confinement as a mandatory property for this adapter class; it does not alter the immutable v1 result or authorize its consumed marker to be reused.
- The replacement network claim is deliberately narrower: a host-owned one-use localhost CONNECT proxy must observe the approved Anthropic authority and bounded tunnel lifecycle, but the receipt must not claim kernel-enforced direct-network denial. The signed adapter is trusted not to bypass the proxy. Residual host filesystem read access, possible direct network access, opaque TLS request bytes, server-managed policy, and subscription authentication remain explicit accepted risks.
- Running outside Seatbelt grants no controller or skill authority. The exact CLI argument vector remains one-turn, fresh-process, tool-empty, MCP-empty, agent-empty, customization-empty, permission-denied, and session-persistence-free. Slash commands and model-created promotion, approval, Git, publication, or external-action authority remain prohibited. Controller-side source drift checks, the closed output firewall, private-store import, independent audit, owner approval, transactional promotion, and rollback gates remain mandatory.
- The next protocol uses a distinct v2 marker, receipt kind, and attempt budget. Offline TDD may construct and reject synthetic receipts but must not call Claude/provider/auth/Keychain, inspect credentials, or create/consume the live marker. A real v2 qualification requires a later, separately recorded owner authorization and consumes its marker before any CLI/auth observation.
- A successful adapter receipt must bind the exact committed controller, loaded skill/reference bytes, allowlisted dependency bytes, executable snapshot, CLI arguments, proxy observation, and sanitized output digest before and after the same model process. It records precise properties such as `networkBoundary: trusted-signed-adapter`, `proxyObserved: true`, `directNetworkDenied: false`, `proxyNonBypassTrusted: true`, and `hostFilesystemIsolation: false`; it must never emit `exactNetwork: true` or an equivalent enforcement claim.
- Adapter qualification alone cannot open Phase 3. Overall Agent-runtime eligibility additionally requires a production artifact receipt proving output-firewall acceptance and external private-store persistence, plus trusted user-role approval ingress. Phase 2 stays `Blocked` at `19/22` and Phase 3 stays `Pending`/`NO-GO` until a separately authorized live v2 receipt and every remaining gate close.

### Trusted-host v2 attempt-terminal hardening — 2026-09-05

- Offline TDD now preserves terminal evidence when exclusive v2 marker consumption fails during marker write, marker `fsync`, state-root `fsync`, or marker `lstat`. The marker remains exhausted; the fixed minimal receipt remains `blocked`, adapter/runtime-ineligible, authority-empty, and explicit about incomplete attempt-budget binding.
- Only the locally observed partial v2 budget can be recovered. Arbitrary preflight/invocation evidence cannot be laundered into the terminal result, and fault injection is denied against the default live state root.
- Final gates: focused source/subscription `47/47`; skills `266/266` (`220` Node + `46` Vitest); project tests `232/232`; deterministic eval `20/20`; syntax, Prettier, diff, mirrors, Astro, and lint pass; Astro has `0` errors and `11` existing hints. Independent tester, debugger, and reviewer verdicts are `GO`.
- No live qualification CLI, Claude/provider/network/auth/Keychain access, v2 marker consumption, scratch residue/retry, commit, push, A/B, approval, promotion, sync, or publication occurred. Phase 1 stays complete at `16/16`; Phase 2 stays `Blocked` at `19/22`; Phase 3 stays `Pending`/`NO-GO` at `1/22`.
- Docs impact: completed. [README](../../README.md#shadow-skill-learning) now documents the v2 qualification command, official signed-host boundary, residual lack of kernel direct-network denial and host-filesystem isolation, one-shot behavior, and separate live authorization. Evidence: [trusted-host v2 P1 offline finalize](./reports/pm-260905-0904-trusted-host-v2-p1-offline-finalize.md).

## Red Team Review

### Session 1 — 2026-08-27

**Raw findings:** 26  
**Deduplicated findings:** 15 (15 accepted, 0 rejected)  
**Severity breakdown:** 6 Critical, 7 High, 2 Medium  
**Owner decision:** Apply all accepted findings; move private artifacts outside repo/worktrees; retain local JSON approval behind nonce-bound user-role ingress.

| #   | Finding                                                                    | Severity | Disposition | Applied To           |
| --- | -------------------------------------------------------------------------- | -------- | ----------- | -------------------- |
| 1   | Candidate could mutate its frozen corpus                                   | Critical | Accept      | Phases 1, 3          |
| 2   | Untracked evidence and fixed paths break worktree isolation                | Critical | Accept      | Plan, Phases 1, 2, 3 |
| 3   | Runtime did not prove loaded skill bytes or comparable model execution     | Critical | Accept      | Phases 2, 3          |
| 4   | Agent-callable approval was forgeable                                      | Critical | Accept      | Phases 1, 2, 3       |
| 5   | Approval was not bound to installed canonical bytes                        | Critical | Accept      | Phases 2, 3          |
| 6   | Candidate runtime retained excessive authority                             | Critical | Accept      | Phases 2, 3          |
| 7   | Sync could delete WIP or leave partial repo/home state                     | High     | Accept      | Phase 2, 3           |
| 8   | Reviewer could recover blind mapping                                       | High     | Accept      | Phases 2, 3          |
| 9   | Repo-local ignored artifacts lacked privacy and durable replay             | High     | Accept      | Phases 1, 2, 3       |
| 10  | Audit hash did not prove independent audit                                 | High     | Accept      | Phases 1, 2, 3       |
| 11  | Finding classification routes contradicted each other                      | High     | Accept      | Phases 1, 2          |
| 12  | Skill-local tests and mirror gates were absent from normal CI              | High     | Accept      | Phases 1, 2, 3       |
| 13  | Lifecycle lacked promotion, monitoring, rollback, and crash reconciliation | High     | Accept      | Phases 2, 3          |
| 14  | Discretionary rerun policy introduced optional-stopping bias               | Medium   | Accept      | Phase 3              |
| 15  | Claimed three-skill scope lacked a visual-domain eval case                 | Medium   | Accept      | Phases 1, 3          |

### Applied Security Boundaries

- The threat model blocks candidate/prompt-driven mutation, stale or forged workflow evidence, and accidental cross-worktree/sync damage. It does not claim protection from a hostile local OS account with write access to both the private store and project.
- Missing runtime attestation, sandbox/tool denial, trusted user-role event provenance, artifact bytes, destination receipts, or recovery state is fail-closed.
- Candidate generation, independent audit, owner approval ingress, deterministic controller, and mechanical promotion are separate principals/processes with non-overlapping write permissions.

### Whole-Plan Consistency Sweep

- Files reread: `plan.md`, `phase-01-baseline-and-eval-contracts.md`, `phase-02-build-shadow-learning-controller.md`, and `phase-03-refactor-eli10-and-promote.md`.
- Decision deltas checked: all 15 accepted findings, including the owner-selected external private store and nonce-bound local approval boundary.
- Reconciled stale references: repo-local storage, approval creation and write ownership, approval/ticket ordering, runtime identity, mutable corpus, fixed paths, blind mapping, audit independence, classification, CI coverage, lifecycle operations, rerun policy, and visual scope.
- Unresolved contradictions: 0. Bootstrap tracking, runtime isolation/attestation, and trusted user-role ingress remain explicit fail-closed implementation gates rather than assumed capabilities.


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


### Direct subscription OAuth CLI confirmed — 2026-09-06

- Owner explicitly requested running the normal Claude CLI outside runner/proxy. Sanitized auth status confirmed Claude.ai Pro/firstParty. Direct default-model prompt returned `OAUTH_CLI_OK`, exit 0, stderr empty. No API key injected or marker reset.
- OAuth is viable on this host. This is a connectivity diagnostic, not qualified source/skill execution; the differing model/settings/environment/prompt/snapshot/proxy remain candidates for the prior runner failure. Main gates unchanged. Report: `/Users/plateau/Project/nguyennlt.com/plans/reports/diagnostic-260906-1242-direct-oauth-cli.md`.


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
