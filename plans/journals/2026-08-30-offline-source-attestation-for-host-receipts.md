---
title: Offline source attestation for host receipts
date: 2026-08-30
summary: 'Added fail-closed import-only source provenance without invoking Claude, credentials, or the consumed scratch attempt.'
---

# Offline source attestation for host receipts

## What happened

Phase 2 remained blocked after the consumed scratch-root attempt because the historical host receipt did not bind the controller source that produced it. This session added an offline-only source preflight before any host runtime or child launch.

## Changes

- Trace the host-controller import graph twice in fresh macOS Seatbelt-confined Node processes.
- Verify loaded repository bytes against one clean committed Git HEAD/tree and bind the Node executable plus allowlisted external module bytes.
- Reject import-time writes, network, subprocess execution, duplicate identities, path escapes, source drift, trace drift, and cloned source receipts.
- Advance the already-existing outer host receipt schema from v2 to v3; start the nested source-attestation schema at v1.
- Keep dependency installation integrity and model execution explicitly unattested.

## Verification

Focused tests passed 22/22. Aggregate skill tests passed 231/231, project tests passed 232/232, and check, lint, format, and diff gates passed. Independent advice, adversarial testing/debugging, and final review returned GO for this bounded offline slice.

The live offline CLI intentionally returns SOURCE_ATTESTATION_HEAD_DRIFT until these files are committed against a clean HEAD. The historical receipt hash remains unchanged.

## Decision

Phase 2 remains Blocked and Phase 3 remains NO-GO. No Claude/provider call, credential or Keychain access, scratch retry, authority grant, A/B run, promotion, sync, publication, commit, or push occurred.

## Next step

Request approval for the exact implementation and documentation manifest. After that commit, generate a clean-HEAD offline source receipt as a separate evidence step.

> Historical work record — not durable authority. Prefer docs/specs/ADRs for current decisions.
