---
title: Claude subscription sandbox stopped before transport
date: 2026-08-29
summary: Hardened the subscription qualification boundary and recorded a fail-closed pre-network blocker without granting Phase 3 authority.
---

# Claude subscription sandbox stopped before transport

## What happened

Claude Code 2.1.241 was exercised through a macOS sandbox that denies file writes and direct network, with one exact-port loopback CONNECT proxy for `api.anthropic.com:443`. The first attempt was inadmissible because its failure path discarded the proxy receipt. After tests-first instrumentation hardening, the final authorized attempt exited with `CLAUDE_PROCESS_FAILED` and `CLAUDE_PROXY_NO_TUNNEL`: zero CONNECT attempts, zero accepted tunnels, zero upstream bytes, and no admissible model response.

## Changes

- Added exact-target, nonce-authenticated CONNECT proxy and sandbox boundary tests.
- Added bounded process-failure diagnostics: exit/signal category, byte counts, and SHA-256 only.
- Enforced exact success/blocked receipt schemas, semantic tunnel coherence, positive controls, managed-policy reconstruction, and authority-empty output.
- Preserved primary, proxy, output, and cleanup failure sources without retaining raw stderr, credentials, headers, payloads, or host paths.
- Recorded a blocked Phase 2 checkpoint and synchronized the full plan at 36/60 tasks.

## Decision

No third live retry, writable scratch exception, additional hostname, credential change, A/B run, or Phase 3 authority was granted. An offline diagnostic indicated a denied temporary-directory creation, but the durable receipt attests only that the process stopped before transport.

## Verification

`pnpm test:skills` passed 214/214, broader tests passed 232/232, focused subscription/host/proxy suites passed 30/30, and lint, formatting, diff, privacy, plan validation, debugger, tester, and reviewer gates passed. Reviewer GO applies only to the blocked checkpoint.

## Next steps

Owner must explicitly choose whether to revise the boundary to allow a fresh confined scratch root and run a new qualification cycle. Phase 2 remains Blocked and Phase 3 remains NO-GO until an eligible runtime envelope and production artifact receipts exist.

> Historical work record — not durable authority. Prefer docs/specs/ADRs for current decisions.
