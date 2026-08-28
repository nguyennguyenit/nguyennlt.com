---
title: Qualify offline private artifact store
date: 2026-08-29
summary: TDD-qualified private artifact mechanics while preserving production and stranded-lock blockers.
---

# Qualify offline private artifact store

## What happened

Implemented the Phase 2 private artifact store as a narrow offline slice: external-root binding, opaque content-addressed artifacts, private modes, sanitized receipts, retention/deletion evidence, strict journals and inventories, serialized mutations, and deterministic recovery for tested journal fault windows.

TDD added regressions for journal traversal, concurrent mutation, corrupt idempotency/tombstones, malformed and live locks, rename/unlink crash windows, metadata/tombstone relation drift, and unknown root/object inventory. Focused tests reached 16/16; `pnpm test:skills` reached 160/160.

## Decision

Removed hash-acknowledged stranded-lock replacement after debugger reproduction and Kongming review proved an inter-process TOCTOU gap. A pre-existing lock is now identified by bounded byte hash but preserved; exact retry blocks with `STORE_LOCK_RECOVERY_SERIALIZER_UNAVAILABLE`. No PID/age guess or filesystem-only takeover is allowed.

Reviewer initially blocked resolver reads that ignored unknown inventory. Root and exact target-object inventory now gate every resolve; independent tester, debugger, reviewer, and project-manager checks passed.

## Boundaries

This is offline mechanics only. It grants no same-UID role isolation, trusted time or destruction ingress, physical erasure, provider/runtime eligibility, A/B execution, approval, promotion, home sync, Phase 2 completion, or Phase 3 authority.

## Next steps

1. Owner reviews the exact checkpoint before commit.
2. Keep Phase 2 blocked until a production runtime boundary and kernel-held serializer or atomically consumed host recovery lease exist.
3. Do not begin Phase 3 from this evidence.

> Historical work record — not durable authority. Prefer docs/specs/ADRs for current decisions.
