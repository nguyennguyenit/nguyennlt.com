# Bare provider relay offline checkpoint

- Date: 2026-08-30
- Plan: [Skill learning loop and ELI10 refactor](../plan.md)
- Phase: [Build the shadow learning controller](../phase-02-build-shadow-learning-controller.md)
- Status: `Blocked`
- Phase 3: `NO-GO`

## Outcome

The `--bare` Claude path now has an offline-tested host relay and a callable host runner. The Claude child receives only a random synthetic credential and an exact loopback relay URL. The host transport alone resolves provider credential bytes, sends one exact Anthropic Messages request over verified TLS, zeroes the resolver-owned source bytes, and retains no credential value in receipts.

The assembler test exercises the complete local path: fake Claude child -> exact-port relay -> injected fake HTTPS transport -> fully buffered provider response firewall -> Claude SDK output firewall. Both injected boundaries are labeled `injected-unattested`, add explicit blockers, and cannot grant runtime eligibility.

This slice does not close a Phase 2 checkbox. Caller-supplied expected-request provenance, host credential-resolver provenance, source-to-model execution binding, dependency-install integrity, production artifact receipts, and trusted user-role approval ingress remain unqualified.

## Fail-closed contract

- Child command remains `--bare`, tool-free, MCP-empty, no session persistence, and no OAuth/Keychain path.
- Child environment contains only a synthetic `ANTHROPIC_API_KEY`; no provider credential reaches the child.
- Provider route, hostname, port, SNI, TLS authorization, protocol version, beta, request envelope, model ID, output marker, SSE event sequence, and nested schemas are exact.
- Relay and transport are one-use. Wrong child credentials do not consume the valid request; replay is rejected.
- Request and response bodies are bounded. Stalled and oversized child bodies settle sanitized blocked receipts without upstream exchange.
- Provider response is fully buffered and validated before any response byte is delivered to Claude.
- Nested receipt fields are exact and reconstructed canonically before embedding.
- Credential evidence claims only `sourceBytesZeroed: true` and `receiptContainsCredential: false`; it does not claim process-wide memory erasure.
- Provider sandbox permits only the bound relay port. A local-only empirical test proves another loopback port is denied.
- All success receipts remain `incomplete`, `eligibleForAgentRuntime: false`, and `authorityGranted: []`.

## TDD and review

| Gate                             | Result                                                        |
| -------------------------------- | ------------------------------------------------------------- |
| Provider relay focused           | `15/15` passed                                                |
| Provider + host + source focused | `39/39` passed                                                |
| `pnpm test:skills`               | `248/248` passed (`202` Node + `46` Vitest)                   |
| `pnpm test`                      | `232/232` passed                                              |
| Deterministic evaluation         | `20/20` passed                                                |
| `pnpm check`                     | `0` errors; `11` existing hints                               |
| `pnpm lint`                      | Passed                                                        |
| `pnpm build`                     | Passed; `39` pages                                            |
| Repo skill mirror check          | Passed                                                        |
| Prettier and `git diff --check`  | Passed                                                        |
| Independent tester               | `DONE`; hardened focused snapshot GREEN                       |
| Independent debugger             | Prior receipt/protocol/liveness findings reproduced and fixed |
| Final reviewer                   | No remaining functional or fail-closed defect after fixes     |

RED regressions caught and closed: close-before-receipt hang; nested receipt-field leak; invalid credential bytes not zeroed; unlocked Anthropic protocol headers; open SSE event schemas; stalled/oversized request-body liveness; provider timeout misclassification; wildcard loopback access; and the missing host-runner assembler.

## Scope correction

During the first assembler integration test, the reused legacy boundary probe opened one unsandboxed positive-control TCP connection to `1.1.1.1:443`. It did not call Claude or a provider and carried no credential or payload, but it violated the declared offline-only scope. The test was corrected to inject an unattested boundary contract, record `HOST_BOUNDARY_PROBE_INJECTED`, and use only local loopback probes. No later test in this slice used the external control connection.

## Live-attempt manifest — not authorized

A later live provider qualification must be a separate approval and must satisfy all items before launch:

1. Commit the exact implementation and rerun source attestation from a clean HEAD.
2. Bind the caller-supplied expected request to a fresh offline observation/replay receipt; the current runner deliberately records `EXPECTED_REQUEST_PROVENANCE_UNATTESTED`.
3. Use the default exact-port host boundary and Node HTTPS transport; injected implementations are test-only and blocked.
4. Provide a separately authorized host credential resolver that returns one-use `Uint8Array` credential bytes. Claude subscription OAuth is not an Anthropic API credential for `--bare` and will not be extracted or reused.
5. Lock one model, one output marker, one provider exchange, no retry, and no widening after failure.
6. Retain only sanitized hashes/booleans/counts; no credential, prompt, raw provider body, account identifier, or host path.
7. Keep the result `incomplete`, runtime-ineligible, and authority-empty until every remaining Phase 2 gate independently closes.

No live Claude/provider invocation, real credential/Keychain access, historical scratch retry, A/B generation, approval artifact, promotion, skill sync mutation, publication, commit, or push was performed.

## Progress

- Phase 1: `16/16` complete.
- Phase 2: `19/22` complete.
- Phase 3: `1/22` complete.
- Phase-only total: `36/60` complete (`60%`).

## Next gate

Review and approve this offline implementation/documentation manifest for commit. After a clean-HEAD source receipt exists, implement and review the expected-request provenance binding before asking for any real credential or provider attempt.
