---
title: Confined scratch-root qualification ended blocked
date: 2026-08-29
summary: One bounded Claude subscription attempt reached one opaque tunnel but produced no admissible model response; post-run TDD fixed future evidence without upgrading history.
---

# Confined scratch-root qualification ended blocked

## What happened

The owner authorized one confined scratch-root qualification invocation. The one-shot marker was consumed before startup. Claude opened one exact-target CONNECT tunnel (1 attempted, 1 accepted; 6217/4137 opaque bytes), exited with status 1, and produced no admissible model response. Scratch cleanup succeeded; no raw output body, credential, header, or payload was retained.

Post-run adversarial review found three historical limits: the fork-denial probe could fail while opening `/dev/null`, the process identity digest was reversible within a bounded PID space, and the marker/source identity was not revalidated or bound at terminal receipt creation. The historical receipt stayed immutable. A separate erratum records the limits.

## Changes

Future-only code now uses a piped fork probe plus an otherwise-identical fork-allowed control, syncs both marker file and parent directory, revalidates WeakMap-backed marker bytes and identity during authority-empty receipt binding, preserves a specific drift failure, and creates process pseudonyms with an unretained random nonce. It claims revalidation only during binding, not indefinite persistence. The changed host receipt contract advances to schema v2 while the historical v1 report remains unchanged.

## Evidence and decision

Focused host/proxy/subscription tests pass 35/35; `pnpm test:skills` passes 219/219; broader `pnpm test` passes 232/232. Syntax, formatting, JSON, diff, residue, and marker-integrity checks pass. Independent review is GO for this blocked checkpoint only.

Phase 2 remains Blocked and Phase 3 remains NO-GO. The opaque TLS tunnel does not prove request or model-call cardinality; broad host reads, controller source provenance, production artifacts, and trusted user-role approval ingress remain open. No retry, credential change, A/B run, promotion, sync, publication, commit, or push is authorized by this checkpoint.

## Next step

Design a separately approved boundary that binds controller source identity and narrows or attests the provider request/read surface. Do not retry the consumed qualification or start Phase 3 from this evidence.

> Historical work record — not durable authority. Prefer docs/specs/ADRs for current decisions.
