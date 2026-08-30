# Source-attested host receipt v2 checkpoint

Date: 2026-08-30  
Plan: [Skill learning loop and ELI10 refactor](../plan.md)  
Phase: [Build the shadow learning controller](../phase-02-build-shadow-learning-controller.md)  
Status: `Blocked`  
Phase 3: `NO-GO`

## Outcome

The offline host-controller boundary now has a deterministic source-attestation preflight. It imports the host entrypoint in two fresh, macOS Seatbelt-confined Node processes, observes exact loaded bytes, and fails closed unless both traces match the same clean committed Git HEAD/tree.

The requested source-attested host-receipt revision cannot reuse outer schema version 2 because that version is already a committed public contract. The combined host receipt therefore advances to schema version 3, while the new nested source-attestation receipt starts at schema version 1.

This is preflight evidence only. It is explicitly import-only, not bound to model execution, does not verify dependency installation or lockfile integrity, is not eligible for Agent-runtime use, and grants no authority.

## Bound evidence

- Git HEAD commit and tree before and after both traces.
- Exact committed bytes for the package manifest, lockfile, host qualification entrypoint, source trace bootstrap, and host coordinator.
- Exact loaded repository module bytes, verified against HEAD.
- Exact Node executable bytes before and after tracing.
- Exact loaded bytes and package manifest for the allowlisted external package `zod@4.3.6`.
- Two fresh trace processes with identical canonical source graphs.
- No absolute paths, raw source bytes, credentials, environment values, provider payloads, or model output in the receipt.

## Fail-closed boundaries

- Import tracing runs with file writes, network, and subprocess execution denied; only the initial exact Node executable is allowed.
- Import-time process, network, filesystem-write, and global `fetch` paths are guarded, including `ChildProcess.prototype.spawn`.
- The host combiner accepts only the exact recursively frozen receipt object created and observed by the current attestor process; JSON clones are rejected.
- Source validation occurs before host platform/runtime resolution, sandbox probing, or any host child launch.
- Unknown fields, duplicate identities, outside-root modules, source drift, trace drift, and dependency allowlist drift block receipt creation.

## Verification

| Gate                            | Result                                                                        |
| ------------------------------- | ----------------------------------------------------------------------------- |
| Focused source/host TDD         | `22/22` passed                                                                |
| `pnpm test:skills`              | `231/231` passed (`185` Node + `46` Vitest)                                   |
| `pnpm test`                     | `232/232` passed                                                              |
| `pnpm check`                    | `0` errors; `11` existing hints                                               |
| `pnpm lint`                     | Passed                                                                        |
| Prettier and `git diff --check` | Passed                                                                        |
| Final bounded code review       | `GO`; no remaining finding                                                    |
| Historical receipt SHA-256      | `d1e739a5538a0784ebdca29e1879b94fbc2c1d24489d7a947ef9d8b792274d5e`, unchanged |

The standalone offline CLI correctly returns `SOURCE_ATTESTATION_HEAD_DRIFT` in the current dirty worktree because the new attestor files are not yet committed. This is the expected safe result, not a failed qualification.

## Scope and authority

No Claude/provider invocation, network model call, credential or Keychain access, scratch-root retry, A/B generation, owner-approval evidence, promotion, mirror/home sync, publication, commit, or push occurred.

Phase progress is unchanged:

- Phase 1: `16/16` complete.
- Phase 2: `19/22` complete; three items remain open.
- Phase 3: `1/22` complete.
- Phase-only total: `36/60` complete (`60%`).

The remaining Phase 2 gates are still:

1. Production private-store artifact and retention/deletion receipts.
2. Exact loaded skill bytes plus comparable execution envelopes from eligible fresh isolated runtimes.
3. Complete A/B artifacts outside all repositories/worktrees.

## Next gate

Obtain explicit approval for the exact implementation/documentation manifest and commit it. Only then may the offline attestation CLI run against a clean committed HEAD to create a HEAD-bound source receipt. Any resulting evidence receipt would require a separate tracked-evidence decision and would still leave Phase 2 blocked on execution binding, dependency-install integrity, production artifacts, transport/model identity, and trusted approval ingress.
