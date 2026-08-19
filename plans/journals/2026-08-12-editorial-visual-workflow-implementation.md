---
title: Editorial visual workflow implementation
date: 2026-08-12
summary: "Built and audited the editorial visual skill, homepage cover integration, and separate delivery commits."
---

# Editorial visual workflow implementation

## What happened

Implemented `nguyennlt-editorial-visuals`, connected it to the SEO writing and independent audit workflows, and added a strict manifest validator. Review probes exposed underspecified screenshots, unsafe paths, invalid crop geometry, a malformed-manifest crash, and an overly broad Opus 5 rule; each was fixed with focused regression coverage.

Integrated audited `ogImage` covers into homepage cards and the featured preview, retained category-gradient fallback, preserved the full 3:2 tile asset, and inferred RSS enclosure MIME from the real extension.

## Decision

Opus 5 is required only to normalize final AI raster prompts. Exact diagrams, HTML/SVG, verified charts, and verified screenshots remain deterministic. Visual count is purpose-led: `no-visual` is valid, while missing evidence produces a truthful `blocked` decision. Full manifests stay private; only sanitized summaries are review-safe.

## Verification

Three fresh-context scenarios covered technical diagrams, conceptual raster imagery, no-visual decisions, unavailable tools, and missing screenshot evidence. The final independent audit returned PASS. Skill commit `f59ce847bbf04735f86261a72ac92e3e2747e8b6` was pushed to `origin/main`; site commit `325834c4a44c26a75c9f2047989612a8d7217d76` remains local on the article branch.

## Next steps

Push or open a PR for the site branch only when requested. Keep the private manifest and forward-test reports outside implementation commits.

> Historical work record — not durable authority. Prefer docs/specs/ADRs for current decisions.
