---
phase: 3
title: 'Git Content Workflow'
status: pending
priority: P1
effort: '6-8 days'
dependencies: [2]
---

# Phase 3: Git Content Workflow

## Overview

Implement article parsing, draft saves, media staging, validation previews and conflict-safe publication to `main` without requiring a PR.

## Requirements

- Functional: list/read/create/update draft and published Markdown/MDX articles.
- Functional: save article and media on an isolated Studio branch.
- Functional: validate the exact draft commit and produce an exact branch preview before publish.
- Functional: publish the reviewed article/media set atomically only if `main` still matches the reviewed SHA.
- Non-functional: preserve unknown valid frontmatter fields and Markdown body formatting where possible.

## Architecture

Parse/serialize with `gray-matter`, validate with `blogSchema` and retain `.md` versus `.mdx`. Draft saves commit to `studio/<article-key>`. A `workflow_dispatch` validation checks out the draft ref, runs all repository quality gates and deploys an exact non-production Pages preview. Its unique validation ID appears in the workflow run name; the workflow records the Cloudflare URL as a GitHub Deployment for the validated commit. Publish uses GitHub GraphQL `createCommitOnBranch` with `expectedHeadOid` and a bounded file-change set, so article and images land together or fail on a moved head.

## Related code files

- Create: `src/lib/studio/article-codec.ts`
- Create: `src/lib/studio/article-service.ts`
- Create: `src/lib/studio/media-service.ts`
- Create: `src/lib/studio/git-publish-service.ts`
- Create: `src/lib/studio/validation-service.ts`
- Create: `tests/unit/studio-article-codec.test.ts`
- Create: `tests/unit/studio-article-service.test.ts`
- Create: `tests/unit/studio-media-service.test.ts`
- Create: `tests/unit/studio-git-publish.test.ts`
- Create: `tests/unit/studio-validation-service.test.ts`
- Create: `.github/workflows/studio-validate.yml`
- Modify: `workers/studio/src/index.ts`
- Modify: `.github/workflows/deploy-pages.yml`

## Implementation steps

1. Implement repository article discovery for both `.md` and `.mdx`, deriving stable article keys without trusting user paths.
2. Parse frontmatter/body, round-trip supported fields and apply explicit date rules: keep `pubDatetime`; set `modDatetime` only at production update.
3. Implement create/edit validation, duplicate slug prevention and immutable category/filename migration rules; treat rename/move as an explicit operation or exclude it from MVP UI.
4. Accept staged media only under the selected article directory; verify WebP magic bytes, dimensions and size after browser conversion.
5. Create/reuse the Studio draft branch from current `main`; commit draft file/media with idempotency keys.
6. Dispatch `studio-validate.yml` for the exact draft SHA with a unique validation ID in `run-name`; run schema, content, type, lint, test and site checks, then deploy a branch preview when they pass.
7. Create/update a GitHub Deployment for that draft SHA and record the exact Cloudflare preview URL and success/failure state; query it with bounded polling.
8. Issue a short-lived publish confirmation bound to actor, article key, draft SHA, validation ID/run and reviewed `main` SHA.
9. Publish article plus staged media with an expected-head atomic commit; return `409 conflict` when `main` moved or the validation base no longer equals current `main`.
10. Ensure the main push starts CI and production Pages deployment; correlate status through the GitHub Deployment tied to the returned commit SHA.

## Success criteria

- [ ] Existing article Markdown/frontmatter round-trips without semantic drift.
- [ ] Draft save never changes `main`.
- [ ] Invalid schema, duplicate slug, path escape, non-WebP or oversized uploads are rejected.
- [ ] Exact preview URL maps to the validated draft commit.
- [ ] MDX remains editable, but final review requires exact branch preview whenever instant preview cannot render MDX faithfully.
- [ ] Publish cannot proceed without a successful validation tied to the same draft SHA.
- [ ] Article and all staged images publish as one commit.
- [ ] A moved `main` returns conflict and does not overwrite either version.
- [ ] Content-only publish triggers CI and Pages deployment.

## Risk assessment

Direct `main` publication cannot make GitHub Actions run before the commit. The draft validation workflow minimizes this risk by testing the exact content tree first; validation is bound to both draft and base-main SHAs, and the expected-head check prevents unrelated main changes between review and publish. Production remains on the previous successful deployment if the later deploy fails.

## Security considerations

Cap file count and total encoded payload for one commit. Never accept a raw branch, repository or path from the client. Confirmation tokens must be signed, short-lived, one-use and bound to the owner and exact SHAs.

## Validation

```bash
pnpm test -- studio-article studio-media studio-git-publish studio-validation
pnpm launch:content-check
pnpm build
pnpm studio:build
```
