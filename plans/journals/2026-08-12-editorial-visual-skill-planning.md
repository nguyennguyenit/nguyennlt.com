---
title: Editorial visual skill planning
date: 2026-08-12
summary: "Defined a three-phase plan for visual orchestration, writing integration, and final editorial audit."
---

# Editorial visual skill planning

## What happened

Researched AI editorial visual styles, inspected the installed NguyenNLT writing and audit skills, and created `plans/260812-0324-editorial-visual-skill/`.

## Decision

Use a separate `nguyennlt-editorial-visuals` orchestration skill. Keep `imagegen` as raster executor, `nguyennlt-seo-blog` as article owner, and `nguyennlt-editorial-audit` as the final independent gate. Replace fixed image density with purpose-led visual planning.

Validation confirmed six decisions: Opus 5 remains mandatory only for final AI raster prompts; the full manifest stays non-public while PR metadata receives a sanitized provenance summary; one shared NguyenNLT visual identity governs article-level style variation; no category-specific identities yet; no image quota is allowed; and a suitable `ogImage` will also serve homepage cards/featured preview with the existing gradient as fallback. The plan also corrects RSS image MIME and requires separate allowlisted commits for skill artifacts and site code/tests. Initial verification finished at 30/30 claims; the homepage/delivery supplement verified another 10/10, with zero unresolved contradiction.

## Next steps

Implement the three sequential phases with focused validator tests, homepage/RSS tests, responsive visual inspection, fresh-context forward tests, and two independent commit boundaries.

> Historical work record — not durable authority. Prefer docs/specs/ADRs for current decisions.
