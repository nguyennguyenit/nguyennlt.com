---
phase: 1
title: "Establish green baseline"
status: complete
priority: P1
effort: "1h"
dependencies: []
---

# Phase 1: Establish Green Baseline

## Context Links

- [Approved brainstorm](../260713-1932-namethatui-site-redesign-brainstorm/brainstorm-report.md)
- [TDD research](./research/tdd-report.md)
- `tests/unit/newsletter-handler.test.ts:34-47`
- `src/lib/newsletter/client-kit.ts:30-46`

## Overview

Correct the sole stale Kit v4 test assertion and prove a green pre-redesign baseline. No production code changes.

## Requirements

- Functional: assert the actual Kit v4 subscriber request contract.
- Non-functional: isolate baseline repair from every redesign diff.
- Preserve `handleSubscribe` and `addSubscriber` runtime behavior.

## Architecture

`handleSubscribe()` delegates to `addSubscriber()`, which intentionally posts to Kit v4 `/subscribers`. The test still asserts the removed v3 form-subscribe path. Strengthen the mock request assertions instead of changing runtime code.

## File Inventory

| File | Action | Rough change | Test impact |
|---|---|---:|---|
| `tests/unit/newsletter-handler.test.ts` | Modify | 8–15 lines | Restores honest unit baseline |

Create: none. Delete: none.

## Test Scenario Matrix

| Priority | Scenario | Expected |
|---|---|---|
| Critical | Valid email | Exact `https://api.kit.com/v4/subscribers`, `POST`, API-key header, `email_address` body |
| High | Mock Kit returns 201 | Handler returns 200 with `{ ok: true }` |
| High | Full unit suite | 88/88 pass; no unrelated suppression |

## Function and Interface Checklist

- [x] `handleSubscribe(request, deps)` signature unchanged.
- [x] `addSubscriber(input)` implementation unchanged.
- [x] `HandlerDeps.kitFormId` remains accepted for compatibility.
- [x] Only test expectation changes.

## Dependency Map

No prerequisites. Blocks every redesign phase because TDD cannot start from a hidden red baseline.

## Tests Before

1. Run `pnpm exec vitest run tests/unit/newsletter-handler.test.ts`.
2. Record the single failure at the legacy `/forms/.../subscribe` assertion.
3. Run `pnpm test`; confirm no second baseline failure.

## Refactor

Update the valid-email test to inspect exact endpoint, request method, `X-Kit-Api-Key`, content type, and serialized `email_address`. Do not touch production code.

## Tests After

1. Run focused newsletter-handler unit spec.
2. Run `pnpm test`.

## Implementation Steps

1. Capture RED evidence.
2. Patch only stale assertions.
3. Capture focused and full GREEN evidence.
4. Review diff for production-code absence.
5. Stage only `tests/unit/newsletter-handler.test.ts`; review staged names/stat/diff/check/secrets, then checkpoint with `ak:git cp`.

## Todo

- [x] Record known failure.
- [x] Assert Kit v4 request contract.
- [x] Pass focused and full unit suites.
- [x] Commit and push isolated baseline checkpoint.

## Success Criteria

- [x] Newsletter handler spec passes 10/10.
- [x] Unit suite passes 88/88 or current discovered total with zero failures.
- [x] No `src/**` file changed.

## Regression Gate

`pnpm test` must exit 0. Stop redesign work if any failure remains.

## Risk Assessment

Risk: test accidentally weakens request coverage. Mitigation: assert URL, method, auth header, and body instead of only replacing one substring.

## Security Considerations

Use fake test keys only. Staged diff secret scan required.

## Unresolved Questions

None.
