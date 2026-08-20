---
phase: 3
title: "Integrate homepage covers and forward-test"
status: completed
priority: P1
effort: "5h"
dependencies: [2]
---

# Phase 3: Integrate homepage covers and forward-test

## Context Links

- [Plan overview](./plan.md)
- [Phase 2 workflow and validator](./phase-02-build-visual-workflow-and-validator.md)
- `/Users/plateau/.codex/skills/.system/skill-creator/scripts/quick_validate.py`

## Overview

Wire suitable article `ogImage` assets into homepage cards and the featured preview, correct RSS enclosure MIME, validate skill packaging, and prove the end-to-end writing → visual → audit chain in fresh contexts. Do not publish, merge, or contaminate later tests with expected answers.

## Requirements

- Functional: forward-test technical explainer, opinion/strategy, and tutorial-with-screenshot archetypes.
- Functional: exercise unavailable image-generation, missing evidence, and explicit no-visual fallbacks.
- Functional: confirm `REVISE` reruns affected work and `BLOCK` stops the workflow.
- Functional: render a homepage cover only when `ogImage` exists; otherwise retain the current category-gradient fallback.
- Functional: reuse `ogImage` for now and emit an RSS enclosure MIME derived from its image extension.
- Non-functional: pass raw briefs/artifacts to fresh contexts; do not leak intended routing or diagnoses.
- Non-functional: keep cover dimensions stable, use responsive cropping, lazy-load non-critical card imagery, and treat redundant thumbnail imagery as decorative (`alt=""`).
- Non-functional: commit portable skill artifacts separately from repository code/tests using exact file allowlists.

## Architecture

| Archetype | Critical behavior | Expected evidence |
|---|---|---|
| Technical explainer | Exact architecture/data flow uses deterministic diagram; generated imagery is non-semantic only | Ground-truth relationships, labels outside raster, equivalent text |
| Opinion/strategy | One strong conceptual hero plus useful recap if justified; coherent style families without quota | Reader job, caption connection, no fabricated authority |
| Tutorial/screenshots | Owned/current screenshots with deterministic annotation; generated UI blocked | Source/ownership, capture date/version, provenance |

Each test begins with writing-owned inputs, passes the produced manifest and assets to an independent audit context, and records only raw outputs and failures for iteration.

## Related Code Files

- Modify as needed after evidence: `/Users/plateau/.codex/skills/nguyennlt-editorial-visuals/SKILL.md`.
- Modify as needed after evidence: `/Users/plateau/.codex/skills/nguyennlt-editorial-visuals/references/editorial-visual-system.md`.
- Modify as needed after evidence: `/Users/plateau/.codex/skills/nguyennlt-editorial-visuals/scripts/validate-visual-manifest.mjs` and its test.
- Modify as needed after evidence: `/Users/plateau/.codex/skills/nguyennlt-seo-blog/SKILL.md` and `references/editorial-method.md`.
- Modify as needed after evidence: `/Users/plateau/.codex/skills/nguyennlt-editorial-audit/SKILL.md` and `references/audit-method.md`.
- Modify: `src/components/blog/post-card.astro` — render `ogImage` for tile covers and preserve the category-gradient fallback.
- Modify: `src/components/home/featured-post-preview.astro` — render the featured article cover when present.
- Modify: `docs/design-guidelines.md` — record cover reuse, tile preservation, audited featured cropping, and gradient fallback.
- Modify: `src/lib/seo/rss-feed.ts` — add a small image-extension-to-MIME resolver.
- Modify: `src/pages/rss.xml.ts` — use the resolver for enclosure MIME.
- Modify: `src/lib/content-schema.ts` — reject empty `ogImage` overrides so homepage and RSS fallback behavior remains consistent.
- Create: `src/lib/post-cover.ts` — normalize cover selection and preserve the category fallback as a directly tested decision.
- Modify: `src/content/blog/ai/2026-08-04-vi-sao-ai-agent-can-platform-thay-vi-prompt.md` — point the published article at its existing cover asset so the new homepage path is exercised immediately.
- Modify: `tests/unit/rss-feed.test.ts` — cover supported image MIME values and safe fallback behavior.
- Modify: `tests/unit/content-schema.test.ts` — cover the non-empty `ogImage` contract.
- Create: `tests/unit/post-cover.test.ts` — cover image selection and empty/whitespace fallback behavior.
- Modify: `tests/e2e/homepage.spec.ts` — verify cover and fallback rendering plus stable accessibility semantics.
- Modify: `tests/e2e/seo-endpoints.spec.ts` — verify the feed advertises the WebP article cover as WebP.
- Modify: `tests/e2e/blog-post-render.spec.ts` — verify article metadata uses the approved WebP cover.
- Create private audit artifact only: `plans/260812-0324-editorial-visual-skill/reports/ai-agent-platform-cover-manifest.json` — validate the legacy cover's evidence, provenance limitation, crop, accessibility, and homepage suitability; never stage it in either implementation commit.
- Create production article/assets: none; forward-test artifacts must stay isolated and must not be published.
- Delete: stale temporary forward-test artifacts after verifying exact ownership and path; preserve reports needed as evidence.

## Implementation Steps

1. Add failing focused tests for homepage cover/fallback behavior and RSS MIME inference before changing repository code.
2. Update tile and featured-preview components to use normalized `entry.data.ogImage` when present. Preserve the complete 3:2 asset in tile cards, crop the featured preview only inside its audited safe area, keep declared dimensions, use empty alt for the adjacent-title thumbnail, and retain the existing gradient when absent.
3. Add the pure MIME resolver in `src/lib/seo/rss-feed.ts`, use it in `rss.xml.ts`, and cover WebP/PNG/JPEG plus unknown-extension fallback in unit tests.
4. Run focused repository tests, then inspect homepage output at 320, 768, and 1280 CSS pixels in light/dark mode for crop, focal safety, layout shift, contrast, and fallback behavior.
5. Run focused manifest validator tests, then invoke `quick_validate.py` through `uv run --with pyyaml python` for visual, SEO-blog, and audit skill directories.
6. Start fresh-context forward tests using user-like prompts and raw briefs; do not describe expected answers to the test agent.
7. Test technical explainer routing, including exact relationships and long-description requirement.
8. Test opinion/strategy routing, including no-quota behavior, coherent visual rhythm, shared brand constants across different style families, and homepage cover suitability.
9. Test screenshot tutorial routing, including fabricated UI rejection and missing-source `BLOCK`.
10. Test explicit no-visual and image-generation-unavailable outcomes: accept `no visual needed` when justified; otherwise use an accurate deterministic alternative when possible or return a limitation and stop that visual.
11. Inspect trigger behavior, contracts, manifests, assets, rendered homepage, validator output, and audit verdict. Apply only evidence-backed corrections, then rerun every affected check.
12. After all checks are green, stage only skill-package/integration artifacts through the approved skill-copy workflow, inspect staged names/stat/diff/secrets, and create the skill commit `feat(skills): add editorial visual workflow`.
13. Verify the index is empty after the skill commit; if it is not, stop and inspect rather than altering unknown staged work. Then stage only the site, article, design-contract, and test files listed above, inspect staged names/stat/diff/check/secrets, and create the code commit `feat(blog): render article covers on homepage`. Never include plans, journals, the private manifest, `docs/deployment.md`, or unrelated untracked files in either commit.
14. Confirm final stop conditions and prepare implementation handoff. Do not merge, publish, or deploy unless separately authorized.

## Todo List

- [x] Pass all three skill validations.
- [x] Pass manifest validator tests.
- [x] Forward-test technical explainer.
- [x] Forward-test opinion/strategy article.
- [x] Forward-test tutorial with screenshots.
- [x] Exercise no-visual and unavailable-tool fallbacks.
- [x] Re-run corrected scenarios without leaked context.
- [x] Pass focused homepage cover/fallback and RSS MIME tests.
- [x] Inspect homepage cover behavior at 320/768/1280 in light/dark mode.
- [x] Create separate reviewed skill and site-code commits from exact allowlists.

## Success Criteria

- [x] All three skills pass `quick_validate.py`.
- [x] All validator tests pass after final edits.
- [x] Fresh-context outputs demonstrate correct ownership and routing in all three archetypes.
- [x] Every accepted visual has reader purpose, verified ground truth, safe path, provenance, and required equivalent text.
- [x] Render checks cover mobile/desktop, light/dark, crop, contrast, placement and loading.
- [x] Homepage cards and featured preview use a suitable `ogImage`; articles without one still render the existing category gradient.
- [x] RSS enclosure reports the real WebP/PNG/JPEG MIME and has a defined safe fallback for unknown extensions.
- [x] Final independent audit returns `PASS`; no unresolved fabricated evidence, copyright, accessibility, Trust, or human-evidence issue remains.
- [x] `draft` may become `false` only as a human-review publication candidate; merge and production remain user actions.

## Validation Commands

```bash
node --test /Users/plateau/.codex/skills/nguyennlt-editorial-visuals/scripts/validate-visual-manifest.test.mjs
uv run --with pyyaml python /Users/plateau/.codex/skills/.system/skill-creator/scripts/quick_validate.py /Users/plateau/.codex/skills/nguyennlt-editorial-visuals
uv run --with pyyaml python /Users/plateau/.codex/skills/.system/skill-creator/scripts/quick_validate.py /Users/plateau/.codex/skills/nguyennlt-seo-blog
uv run --with pyyaml python /Users/plateau/.codex/skills/.system/skill-creator/scripts/quick_validate.py /Users/plateau/.codex/skills/nguyennlt-editorial-audit
pnpm test -- tests/unit/rss-feed.test.ts
pnpm test:e2e -- tests/e2e/homepage.spec.ts tests/e2e/seo-endpoints.spec.ts
pnpm check
pnpm build
```

The homepage/RSS work changes repository-visible behavior, so the focused repository checks, `pnpm check`, and production build are required. Broaden further only when focused evidence exposes a shared regression.

## Risk Assessment

- **Leaked expectations:** tests merely reproduce the plan. Signal: wording mirrors expected routing without inspecting artifacts. Response: restart with fresh context and raw input only.
- **Tool availability:** image generation cannot run. Signal: capability/auth failure. Response: test deterministic fallback and limitation contract; do not substitute fake evidence.
- **Test contamination:** artifacts from one scenario influence another. Signal: reused files/prompts appear unexpectedly. Response: isolate paths and clean only verified temporary targets.
- **False completion:** package validates but orchestration fails. Signal: `quick_validate.py` passes while manifests/audit handoffs are missing. Response: require all three scenario traces before completion.
- **Commit contamination:** external skill work, site code, plan artifacts, or existing user changes are staged together. Signal: staged paths exceed the checkpoint allowlist. Response: stop, unstage non-allowlisted paths without discarding them, reinspect, and commit each boundary independently.

## Security Considerations

- Forward tests must not upload or publish private screenshots, sources, prompts, or user data.
- Inspect and validate cleanup targets; never delete broad directories or follow symlinks.
- Preserve human approval and production boundaries regardless of audit result.

## Next Steps

After plan approval, execute with `/ak:cook`. When implementation passes, review both boundaries, then create the skill commit and site-code commit separately before any push workflow.

<!-- Updated: Validation Session 1 - add homepage/RSS integration, responsive checks, and separate skill/code commits. -->
