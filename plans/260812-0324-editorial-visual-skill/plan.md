---
title: "Editorial visual skill and article workflow integration"
description: "Create a NguyenNLT editorial-visual orchestration skill and connect writing, visual production, and final audit through explicit handoff contracts."
status: completed
priority: P2
effort: "11h"
branch: agent/goclaw-platform-engineering-article
tags: [feature, docs, experimental]
blockedBy: []
blocks: []
created: 2026-08-12
---

# Editorial visual skill and article workflow integration

## Overview

Create `nguyennlt-editorial-visuals` as the visual-director layer for NguyenNLT articles. Writing owns editorial intent, visual owns format/style/tool routing and asset handoff, and audit remains the independent final gate. Reuse the article `ogImage` as the homepage cover when it is suitable, with the existing category gradient as fallback. Context: [image-style research](../reports/research-260812-0311-ai-image-styles-editorial.md), [authoring brainstorm](../260711-ai-agent-authoring-brainstorm/brainstorm-report.md), and [design contract](../../docs/design-guidelines.md).

## Scope Challenge

- Existing code: reuse installed `imagegen`, the SEO-blog workflow, editorial audit, skill-creator scripts, article analysis, and current NguyenNLT brand tokens.
- Requested scope: build one visual skill, integrate it into writing, make audit the last gate, and carry approved article covers through to homepage/RSS presentation. No publishing or provider wrapper.
- Complexity: 3 sequential phases; 5 new skill files, 4 focused existing-skill modifications, and 14 focused site/content/docs/test modifications. Executable additions are limited to the manifest validator, cover resolver, and RSS MIME resolver.
- Selected mode: HOLD SCOPE. Standard planning, no `--deep`, no full `--tdd`; focused validator tests only.

## Goals

| # | Goal | Priority |
|---|---|---|
| 1 | Define non-overlapping ownership and machine-checkable handoff contracts | P1 |
| 2 | Build visual routing, style guidance, accessibility/provenance handling, and validator | P1 |
| 3 | Integrate writing → visual → audit and prove it on three article archetypes | P1 |
| 4 | Render suitable `ogImage` covers on homepage surfaces and emit their correct RSS MIME type | P1 |

## Phases

| # | Phase | Status | Effort | Dependency |
|---|---|---|---|---|
| 1 | [Define contracts and scaffold the skill](./phase-01-start.md) | Completed | 2h | — |
| 2 | [Build visual workflow and validator](./phase-02-build-visual-workflow-and-validator.md) | Completed | 4h | Phase 1 |
| 3 | [Integrate homepage covers and forward-test](./phase-03-integrate-and-forward-test.md) | Completed | 5h | Phase 2 |

## Architecture

```text
nguyennlt-seo-blog
  -> initial VisualBrief[]
  -> nguyennlt-editorial-visuals
       -> completed VisualAssetManifest[] + assets + limitations
       -> imagegen | SVG/HTML/diagram | verified screenshot/chart
       -> suitable hero asset becomes article ogImage
            -> homepage card + featured preview
            -> RSS enclosure with inferred MIME type
  -> nguyennlt-editorial-audit
       -> PASS | REVISE | BLOCK
  -> human preview and approval only after PASS
```

## Non-goals

- Do not duplicate `imagegen`, require image quotas, or establish category-specific identities before evidence justifies them.
- Do not introduce a separate `coverImage` field until a demonstrated crop/content conflict makes `ogImage` reuse insufficient.
- Do not synthesize screenshots, charts, UI, people, logos, metrics, or evidence.
- Do not auto-merge, publish, deploy, or turn `draft` off before audit passes.

## Success Criteria

- [ ] One “write a complete illustrated article” request runs writing → visual → audit without manual skill chaining.
- [ ] Visual briefs and completed manifests use explicit, documented contracts.
- [ ] Tool routing keeps exact data, topology, labels, and screenshots out of unsuitable raster generation.
- [ ] Validator tests and `quick_validate.py` pass for all three skills.
- [ ] Three fresh-context forward tests demonstrate correct routing, fallbacks, and stop conditions.
- [ ] Homepage cards and featured preview render a suitable `ogImage` with stable crop/layout, and preserve the category-gradient fallback when no cover is supplied.
- [ ] RSS enclosure MIME matches the actual image extension instead of always claiming PNG.
- [ ] Skill artifacts and repository code are staged, reviewed, and committed as separate allowlisted commits.
- [ ] No unresolved `BLOCKER` or `MAJOR`; final audit returns `PASS` before publication-candidate handoff.

## Dependencies

- Installed Codex skills, live NguyenNLT design/article contracts, and visual execution capabilities when available.
- Existing `ogImage` content schema, homepage card surfaces, RSS feed helper, and Playwright/Vitest suites.
- No cross-plan blocker; deterministic fallbacks remain available where accurate.

## Unresolved Questions

- None.

## Validation Log

### Verification Results

- **Tier:** Standard — Fact Checker + Contract Verifier
- **Claims checked:** 30
- **Verified:** 27 | **Failed:** 3 | **Unverified:** 0

#### Failures requiring confirmation

1. Plan inventory says 7 new skill files; phase inventories define 5 new files.
2. Phase 1 scaffold command omits the required explicit `--interface` values for the planned human-facing metadata.
3. Phase 3 raw `python3 quick_validate.py` commands fail because the active Python lacks PyYAML; verified replacement `uv run --with pyyaml python ...` succeeds for both existing skills.

### Session 1 — 2026-08-12

**Trigger:** User requested `/ak:plan validate` before implementation.
**Questions asked:** 6

#### Questions & Answers

1. **[Verification]** Anh xác nhận cho em sửa cả ba điểm này trong toàn bộ plan chứ?
   - Options: approve all corrections | reject and retain current plan
   - **Answer:** Ok
   - **Rationale:** Align file inventory, scaffold metadata, and executable validation commands with verified local behavior.
2. **[Architecture]** Anh xác nhận vẫn bắt buộc dùng Opus 5 để tạo prompt cuối cho mọi ảnh raster AI, còn SVG, HTML, diagram, chart và screenshot xác thực thì không cần qua Opus 5 — đúng không?
   - Options: yes, keep Opus 5 only for AI raster prompts | require Opus 5 for every visual route
   - **Answer:** Đúng
   - **Rationale:** Preserve the explicit raster-prompt quality gate without adding latency or an irrelevant dependency to deterministic visual production.
3. **[Data handling]** Full manifest là audit artifact không-public; PR chỉ nhận provenance summary đã sanitize — anh xác nhận theo hướng này nhé?
   - Options: private full manifest plus sanitized PR summary | publish the complete manifest with article assets
   - **Answer:** OK
   - **Rationale:** Preserve deterministic audit evidence without exposing prompts, local paths, private references, or unnecessary workflow internals.
4. **[Brand architecture]** Dùng một bộ core constants chung từ design system hiện tại, thay đổi 2–3 style family theo bài, và chưa tạo identity riêng cho từng chuyên mục — anh xác nhận hướng này chứ?
   - Options: shared core identity with article-level variation | category-specific identities now
   - **Answer:** OK
   - **Rationale:** Provide recognizable brand continuity while allowing editorial variety without premature category systems.
5. **[Scope]** Không bắt buộc số ảnh tối thiểu; visual manifest được phép kết luận `no visual needed` cho section hoặc cả bài — anh xác nhận không dùng image quota hoặc “bài nào cũng phải có ảnh” nhé?
   - Options: purpose-led visuals with no quota | require at least one visual per article
   - **Answer:** OK
   - **Rationale:** Prevent decorative filler and keep visual production tied to reader comprehension, evidence, comparison, or recall.
6. **[Scope/Delivery]** Bổ sung cover ngoài homepage bằng `ogImage`, giữ gradient fallback, sửa RSS MIME, và tách commit skill khỏi commit code website — đúng không?
   - Options: add homepage/RSS integration with separate commits | keep the plan skill-only
   - **Answer:** OK nhưng commit thì tách riêng skill với code nhé
   - **Rationale:** Complete the reader-facing visual workflow while preserving independent review and rollback boundaries for portable skill artifacts versus site behavior.

#### Confirmed Decisions

- Correct new-file count from 7 to 5.
- Pass explicit interface metadata during skill initialization.
- Run skill validation through ephemeral PyYAML with `uv`, avoiding a global Python mutation.
- Require Opus 5 for every final AI raster prompt; deterministic visual routes bypass this prompt pass.
- Keep the full manifest non-public; expose only a sanitized provenance summary in review metadata.
- Use one shared visual identity from current design constants; vary 2–3 style families per article when useful.
- Require a visual decision for complete-article workflows, but allow `no visual needed`; never enforce a minimum count.
- Reuse a suitable `ogImage` for homepage card and featured-post covers; retain the category gradient when absent or intentionally omitted.
- Keep `ogImage` as the single cover field for now and infer the correct RSS image MIME type.
- Produce separate allowlisted commits for skill artifacts and site code/tests; never stage unrelated dirty-worktree files.

#### Action Items

- [x] Correct plan inventory.
- [x] Correct Phase 1 scaffold command.
- [x] Correct Phase 3 validation commands.
- [x] Confirm prompt, manifest, brand, and no-quota contracts.

#### Impact on Phases

- Phase 1: scaffold command becomes reproducible and produces intended UI metadata.
- Phase 1: manifest contract gains an explicit persistence and redaction policy.
- Phase 1: brand constants become a shared live contract, not provisional category variants.
- Phase 2: prompt orchestration applies only to AI raster generation; validator accepts private file/stdin input and style routing preserves the shared identity.
- Phase 3: validation commands run in the verified local environment and test cross-style consistency plus valid no-visual outcomes.
- Phase 1: manifest records homepage suitability, focal point, safe area, and aspect information for cover reuse.
- Phase 3: add homepage/RSS integration, responsive visual checks, and an explicit two-commit delivery gate.

### Post-Decision Verification

- **Claims rechecked:** 30
- **Verified:** 30 | **Failed:** 0 | **Unverified:** 0
- Resolved the file-count mismatch, explicit interface metadata, and PyYAML execution environment.
- Verified existing SEO-blog and audit skills pass `quick_validate.py` through `uv run --with pyyaml python`.

### Supplemental Verification — Homepage and delivery scope

- **Claims checked:** 10
- **Verified:** 10 | **Failed:** 0 | **Unverified:** 0
- Verified `ogImage` already exists in the blog content schema and is consumed by article metadata and RSS.
- Verified homepage tile cards and the featured-post preview currently omit `ogImage`, while tile cards already provide the required category-gradient fallback.
- Verified RSS currently hard-codes `image/png` even for the live GoClaw article's WebP `ogImage`.
- Verified the named source and test files exist and the repository exposes the planned Vitest, Playwright, Astro check, and build commands.
- Verified skill files live outside this repository; the delivery plan therefore uses the approved skill-copy workflow before its independent skill commit and never assumes those working paths are directly tracked here.

### Whole-Plan Consistency Sweep

- Files reread: `plan.md`, `phase-01-start.md`, `phase-02-build-visual-workflow-and-validator.md`, `phase-03-integrate-and-forward-test.md`.
- Decision deltas checked: 11.
- Reconciled stale references: 1 (`provisional brand constants` → shared live brand constants).
- Unresolved contradictions: 0.
- Supplemental homepage/commit changes reconciled across overview, contracts, Phase 2 routing, Phase 3 files/tests, acceptance criteria, risks, and delivery boundaries.
- Plan structure validation: `ak plan validate` passed after the supplemental edits.
