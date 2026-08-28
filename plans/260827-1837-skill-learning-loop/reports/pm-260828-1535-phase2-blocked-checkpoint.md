# Phase 2 blocked checkpoint

| Field     | State                                    |
| --------- | ---------------------------------------- |
| Plan      | Skill learning loop and ELI10 refactor   |
| Phase     | 2 — Build the shadow learning controller |
| Delivery  | Code-ready; not complete                 |
| Checklist | 19/22 complete                           |
| Phase 3   | `NO-GO`                                  |

## Verified

- Controller lifecycle, content-addressed evidence, blind mapping, approval/promotion checks, transactional promotion/sync, reconciliation, and historical shadow capture implemented fail-closed.
- Monitoring resolves exact article-production records and binds receipt/tree, execution/artifact, roots, outcomes, timestamps, unique host identities, and a required trusted consecutiveness verifier.
- Tests: skill suites 144/144; repository tests 232/232; deterministic eval 20/20; portable and live-worktree freeze checks, lint, Astro check, build, repository mirrors, and diff checks pass. The broker and runtime-guard focused suites are 10/10 and 16/16.
- Independent reviewer and debugger: request-profile, response-schema, bounded-copy, callback-hash, and sanitized-getter findings were converted into regressions and fixed before final review.
- No candidate edit, A/B generation, owner approval, promotion, home installation, or Phase 3 action occurred.

## Session-observed prequalification

- A bounded Docker/Colima session probe observed non-root execution, read-only root/input, zero effective capabilities, `no-new-privileges`, no external network interface, absent forbidden host paths, and one writable output mount.
- This is non-durable prequalification evidence, not an independently replayable receipt and not Agent-runtime attestation.
- The official Linux ARM64 `codex-cli 0.149.0` binary ran inside the isolated container against an adapter-owned offline broker. The deterministic guard hashed the captured request and returned exit `2`, `BLOCKED_NONEMPTY_TOOL_CATALOG`, `eligibleForAgentRuntime: false`, and no granted authority.
- The guard also returns non-success for an empty catalog, rejects duplicate JSON keys plus unknown top-level or nested catalog-like schema, requires valid UTF-8, bounds file reads and request structure, constrains public runtime identities, and sanitizes failures without exposing private paths.
- The separately approved offline slice transformed the exact captured request from SHA-256 `88e77434d5070ec93fd0d1f3d99e0f325c3f2c8e695895ec77fdb7a212ff517e` to `6ea043ebe92cb9682cde4d1c7cd39a74503d35ad7f2167f9fba4da99e1883d02`. It removed one three-entry top-level catalog plus the locked `auto` and parallel controls while preserving the retained request tree.
- The fake upstream and Agent sink reported matching consumed-byte hashes. The firewall buffered and validated one 401-byte SSE response, SHA-256 `fffd28f31aa69badc6beb38c8783538c05943ce418a44f9a4a77f30d42e66c08`, against the exact `created -> output_item.done -> completed` profile before delivery. All receipts stayed `incomplete`, `eligibleForAgentRuntime: false`, and authority-empty.
- A fake-sink hash mismatch is detected only after that callback returns. It prevents a successful exchange receipt but cannot prove production zero-delivery, rollback sink consumption, or attest a sole trusted output channel.

## Blockers

1. The offline broker is not a production-qualified inference boundary. It has no provider credentials or network transport and cannot attest immutable upstream model identity or the authenticated real-provider response profile.
2. The fake callback hash handshake is deterministic test evidence, not trusted transport attestation or proof that a production runtime has exactly one output channel.
3. Trusted user-role approval ingress remains unavailable and cannot be supplied by container isolation.

Generic Docker probes do not satisfy any of these Agent-runtime requirements. All five capability blockers remain unchanged. See [runtime qualification](./phase-02-runtime-qualification.json).

## Governance resolution

- Owner approved dual attestation on 2026-08-28.
- Historical aggregate `e6aaf4488289228fb0667f4ea70db6bd27951c064f9bfcfef34c52b245715a53` remains bound to all 14 paths at commit `8c84bf988489534eef11bc3e79516b8494502a94`.
- Operational aggregate `c42a76a7f61e1909a920ffb2db37a78ce9c66ebd6e73a37775191cb5511b7df9` binds all 13 unchanged behavior-bearing paths; current checkout matches 13/13.
- Exact record: [freeze governance attestation](./phase-02-freeze-governance-attestation.json), SHA-256 `06d86a5be2951f671564c5521d21635c19339a6828454fd77b2f23076261e58c`.
- Approval scope is governance-only and grants no candidate, A/B, promotion, sync, publication, or Phase 3 authority.

## Next step

For the Docker path, separately qualify a trusted production transport with immutable provider/model identity, an authenticated real-response profile, exact consumed-byte receipts, and a sole output channel. A different platform-neutral boundary remains acceptable if it independently satisfies the same contracts. Provide trusted user-role approval ingress separately. Host authentication state must not be copied or mounted into the sandbox. Phase 2 remains blocked and Phase 3 must not start.

## Unresolved questions

- None. Remaining work is blocked on host capability, not an owner decision.
