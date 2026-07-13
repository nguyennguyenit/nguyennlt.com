---
phase: 1
title: "Baseline, media, and typed content"
status: pending
priority: P1
effort: "3h"
dependencies: []
---

# Phase 1: Baseline, Media, and Typed Content

## Context Links

- [Plan](./plan.md)
- [Approved brainstorm](../260713-2248-home-profile-projects-brainstorm/brainstorm-report.md)
- [Architecture research](./research/architecture-content-seo-report.md)
- [TDD research](./research/deep-tdd-accessibility-report.md)
- [Verified media manifest](./research/user-supplied-assets.md)

## Overview

Lock the current green baseline, add tests for authoritative profile/project/media contracts, then import/optimize five user-supplied assets and stage the approved four-project portfolio without changing the still-live legacy Projects route.

## Requirements

### Functional

- Author data supplies full identity, biography, avatar metadata, verified GitHub/LinkedIn, introduction, expertise, and topics from existing approved content.
- New `featured-projects.yaml` contains exactly GoClaw, MultiClaude, Sapo MCP, Pancake MCP in that order; legacy `projects.yaml` remains unchanged until its route is deleted.
- GoClaw/MultiClaude use approved GitHub destinations; Sapo/Pancake use supplied overview URLs.
- Every project has description, non-empty tags, and intrinsic image metadata.

### Non-Functional

- Project and author-social URLs validate as HTTPS at build time.
- Media paths match exactly one approved `/images/profile/` or `/images/projects/` WebP path with no protocol-relative, traversal, query, fragment, or backslash form; canonical files remain beneath `public/images`.
- Media is WebP, positive dimensions, non-empty, metadata-stripped, and optimized without destructive crop.
- Target encoded budgets: avatar ≤150 KiB, each project ≤250 KiB, total five assets ≤1 MiB; relax only with documented visual evidence.
- No fabricated status, location, title, metrics, or social profiles.

## Architecture

Create one small `MediaReference`/schema module shared by author and project types. Keep identity in `authors.ts`; put new homepage records in `featured-projects.yaml` behind `loadFeaturedProjects()` so the live legacy route stays green until Phase 4. Public paths plus explicit width/height prevent layout shift. Migrate `AuthorCard` to the structured avatar contract in this phase.

Data flow: user source PNG → deterministic WebP optimization → `public/images/{profile,projects}` → typed author/project records → later homepage components/schema.

## File Inventory

| File | Action | Rough change | Test impact |
|---|---|---:|---|
| `src/lib/media.ts` | Create | 25–40 lines | New media validation contract |
| `src/lib/authors.ts` | Modify | 25–45 lines | Author/profile assertions; blog/contact compatibility |
| `src/lib/projects.ts` | Modify | 10–25 lines | Stronger project schema |
| `src/content/pages/featured-projects.yaml` | Create | 45–70 lines | Exact homepage portfolio order/content |
| `src/components/blog/author-card.astro` | Modify | 5–15 lines | Structured avatar consumer compatibility |
| `public/images/profile/nguyen-nlt.webp` | Create | optimized binary | Profile media contract |
| `public/images/projects/{goclaw,multiclaude,sapo-mcp,pancake-mcp}.webp` | Create | optimized binaries | Project media contracts |
| `tests/unit/authors.test.ts` | Create | 35–55 lines | Author identity/media/profile |
| `tests/unit/homepage-assets.test.ts` | Create | 40–70 lines | Paths, formats, size/dimensions |
| `tests/unit/projects-data.test.ts` | Modify | 35–60 lines | Legacy loader plus exact featured records/schema/links |
| `tests/e2e/blog-post-render.spec.ts` | Modify | 5–15 lines | Rendered article avatar URL/dimensions |

## Function and Interface Checklist

- [x] `MediaReference` and `mediaSchema`: root-relative source, useful alt, positive integer dimensions.
- [x] `Author`: known author has complete profile/media data; `AuthorCard` consumes `.src/.width/.height` and retains fallback behavior.
- [x] `getAuthor()`: current fallback behavior stays unchanged.
- [x] Author/social parsing rejects malformed or non-HTTPS social destinations before build.
- [x] `featuredProjectSchema`: requires media metadata and an HTTPS URL while `projectSchema` remains compatible with the live legacy route.
- [x] `loadProjects()`: legacy route/data unchanged until Phase 4.
- [x] `loadFeaturedProjects()`: approved YAML sequence is display order; no sort/featured flag.

## Test Scenario Matrix

| Priority | Scenario | Expected evidence |
|---|---|---|
| Critical | Four project names/order and destinations | Unit exact equality; unique names/URLs |
| Critical | All five media references resolve | Files exist, non-zero, supported WebP, positive dimensions |
| High | Unsafe/malformed media or URL | Zod parse fails before render |
| High | Author authority/consumers | Exact full/name/HTTPS socials; blog author card renders structured avatar |
| Medium | Asset delivery budget | Deterministic byte totals within target; visual review after compression |
| Medium | Existing author consumers | Unit + Astro check keeps Contact/blog author card compatible |

## Tests Before

1. Confirm baseline: `pnpm test` (83/83 on 2026-07-13) and `pnpm check` (0 errors, 11 existing hints).
2. Add failing `authors`, `homepage-assets`, and strengthened project-data tests.
3. Run `pnpm exec vitest run tests/unit/authors.test.ts tests/unit/homepage-assets.test.ts tests/unit/projects-data.test.ts`; confirm failures are only missing typed records/assets.

## Refactor

1. Add shared media contract.
2. Preflight every attachment for existence, SHA-256, and dimensions against the manifest; if unavailable/mismatched, stop for reattachment.
3. Convert supplied PNG sources with a recorded deterministic command, metadata stripping, evidence-based quality, and resize only where source resolution materially exceeds render needs. Record output hashes.
4. Populate author and four featured-project records with approved text/URLs/media metadata; leave legacy project data untouched.
5. Inspect full-resolution pixels for private URLs, tokens, notifications, identifiers, or unintended personal data; verify output contains no EXIF/XMP/comments/profiles.
6. Keep raw clipboard/temp paths out of repository and docs.

## Tests After

1. Assert exact data order, unique HTTPS destinations, non-empty copy/tags, asset paths, intrinsic sizes, and byte targets.
2. Run `pnpm exec vitest run tests/unit/authors.test.ts tests/unit/homepage-assets.test.ts tests/unit/projects-data.test.ts tests/unit/schemas.test.ts`.
3. Run focused article rendering plus `pnpm check` to protect all author/project consumers.

## Implementation Steps

1. Write/observe red data/media tests.
2. Optimize and add approved media with descriptive kebab-case names.
3. Implement shared media schema/type and update author/project records.
4. Run focused/broad unit and type gates.
5. Inspect staged file names/stat/diff and binaries; scan for secrets/temp paths.
6. `$ak:git cp` checkpoint: `feat(content): add profile and featured project media`.

## Todo

- [x] Write failing typed author/project/media tests.
- [x] Add optimized avatar and four project screenshots.
- [x] Implement typed authoritative records.
- [x] Pass focused unit and Astro check gates.
- [x] Commit and push Phase 1 only.

## Success Criteria

- [x] All approved content/assets exist through typed source-of-truth records.
- [x] No placeholder/fabricated field enters the data model.
- [x] Unit and type gates pass with existing consumers intact.

## Dependency Map

Phase 1 has no implementation dependency. Its media/type outputs block Phases 2–4; the UI must not hard-code duplicate records.

## Risk Assessment

| Risk | Impact | Mitigation |
|---|---|---|
| Compression harms screenshot text | Portfolio unreadable | Compare optimized output at target rendered size; raise budget only with recorded evidence |
| Author shape breaks Contact/blog | Cross-page regression | Preserve existing fields/fallback; run Astro check and author-card/contact tests later |
| Conversation attachments unavailable or changed | Implementation blocked | Preflight against manifest hashes/dimensions; stop for reattachment on any mismatch |

## Rollback Notes

Revert Phase 1 checkpoint. The only intended rendered delta is the article author portrait; the legacy Projects route remains unchanged.
