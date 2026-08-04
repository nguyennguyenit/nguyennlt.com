---
date: 2026-08-04
session: mobile-webkit-prose-wrap-fix
---

# Journal: 2026-08-04 — Mobile WebKit Prose Wrapping Fix

## Context

Article body copy rendered with visibly narrow lines on mobile WebKit despite having sufficient horizontal space.

## What Happened

- Diagnosed WebKit's handling of `text-wrap: pretty`: it balanced prose lines instead of consistently using the available reading measure.
- Added a 393px mobile regression test that checks body copy uses `text-wrap: wrap` and that its widest line occupies more than 90% of the paragraph measure. The test failed against the prior global `pretty` rule.
- Removed `text-wrap: pretty` from paragraphs and list items while preserving balanced headings. The regression test then passed.
- Updated the typography guidance to make standard body wrapping the evergreen contract.
- Verified with lint, Astro check, 124 unit tests, build, and 111 E2E tests; all passed.

## Reflection

The browser-specific symptom came from a broad typography rule, not container geometry. Testing both computed style and rendered line usage made the regression check reflect the visible failure.

## Decisions

| Decision | Rationale | Impact |
|----------|-----------|--------|
| Use standard wrapping for body copy; keep balanced wrapping for headings. | Prevent WebKit from balancing prose into narrow mobile lines without changing heading composition. | Mobile articles use their available reading measure across browsers. |
| Keep the durable rule in `docs/design-guidelines.md`. | Journals preserve work history, not current product authority. | Future typography work has one evergreen source of truth. |

## Next

- No follow-up required; retain the cross-browser regression test in the E2E suite.

## Unresolved Questions

- None.
