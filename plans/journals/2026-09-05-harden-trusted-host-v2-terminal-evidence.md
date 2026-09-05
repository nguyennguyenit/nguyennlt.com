---
title: Harden trusted-host v2 terminal evidence
date: 2026-09-05
summary: Closed partial one-shot marker and evidence-laundering gaps with offline TDD while Phase 3 remains blocked.
---

# Harden trusted-host v2 terminal evidence

## What happened

A post-implementation debugger found that v2 marker creation could partially succeed, then fail during write, marker fsync, state-root fsync, or final lstat without returning terminal evidence. Follow-up adversarial review also found that the first test seam could accept arbitrary receipt builders or preflight/invocation-shaped input.

## Changes

- Record partial marker consumption as locally observed incomplete evidence without refunding or deleting the one-shot marker.
- Terminalize every post-create failure as a fixed minimal blocked, adapter/runtime-ineligible, authority-empty receipt.
- Remove arbitrary builder and preflight/invocation inputs from the partial-marker terminal path.
- Reject fault injection against the default live state before invoking the callback.
- Add RED/GREEN regressions for four filesystem stages, evidence laundering, missing terminal receipt, and live-state guard behavior.
- Document the public v2 command and signed-host residual-risk boundary in README.

## Verification

- Focused source/subscription: 47/47.
- Skill aggregate: 266/266 (220 Node and 46 Vitest).
- Project tests: 232/232.
- Deterministic eval: 20/20.
- Syntax, Prettier, diff, mirrors, Astro, and lint pass; Astro reports 0 errors and 11 existing hints.
- Independent tester, debugger, and code reviewer: GO.
- No live qualification, Claude/provider/network/auth/Keychain activity, marker consumption, scratch retry, commit, push, A/B, promotion, sync, or publication.

## Decision

The offline checkpoint is finalized only. Phase 2 remains Blocked at 19/22 and Phase 3 remains Pending/NO-GO at 1/22. A live v2 qualification requires separate explicit owner authorization and cannot by itself close production artifact/private-store or trusted user-role approval gates.

## Next steps

1. Commit the finalized offline checkpoint only after separate user approval.
2. Separately authorize at most one live v2 qualification if desired.
3. Reassess Phase 2 only from the resulting receipt and remaining production/approval evidence.

## Unresolved questions

- Whether and when to authorize the one-shot live v2 qualification.

> Historical work record — not durable authority. Prefer docs/specs/ADRs for current decisions.
