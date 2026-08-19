---
phase: 5
title: 'Review, Status and Rollback'
status: pending
priority: P1
effort: '4-5 days'
dependencies: [3, 4]
---

# Phase 5: Review, Status and Rollback

## Overview

Complete the safety loop with diff confirmation, optional PR review, workflow/deployment tracking and forward-only rollback.

## Requirements

- Functional: show article/frontmatter/media diff before every production mutation.
- Functional: optional PR creation from the current Studio draft branch.
- Functional: track validation, CI and Pages deployment for the exact commit.
- Functional: roll back the latest Studio publication through a new commit.
- Non-functional: dangerous actions require explicit confirmation and remain idempotent.

## Architecture

Generate structured metadata/media summaries server-side and a line diff client-side from server-provided old/new content. Optional review creates or updates one PR for the draft branch. Status polling uses bounded GitHub Actions queries keyed by unique validation ID, workflow and commit, while exact URLs and deploy states come from GitHub Deployments created by the workflows. Rollback reconstructs the previous article/media tree from the recorded parent commit and publishes it with the current expected head.

## Related code files

- Create: `src/lib/studio/review-service.ts`
- Create: `src/lib/studio/status-service.ts`
- Create: `src/lib/studio/rollback-service.ts`
- Create: `apps/studio/src/components/diff-review.tsx`
- Create: `apps/studio/src/components/deployment-status.tsx`
- Create: `apps/studio/src/components/rollback-dialog.tsx`
- Create: `tests/unit/studio-review-service.test.ts`
- Create: `tests/unit/studio-status-service.test.ts`
- Create: `tests/unit/studio-rollback-service.test.ts`
- Create: `tests/e2e/studio-publish.spec.ts`
- Modify: `workers/studio/src/index.ts`
- Modify: `apps/studio/src/app.tsx`
- Modify: `.github/workflows/deploy-pages.yml`
- Modify: `.github/workflows/studio-validate.yml`

## Implementation steps

1. Build review model showing frontmatter field changes, line diff, added/removed media and resulting public URL/status.
2. Require title/path/base SHA/validated SHA confirmation; use a second confirmation for rollback.
3. Implement optional create/update Draft PR with a stable branch and concise validation/preview metadata.
4. Correlate validation runs through their unique validation ID/run name and commit SHA; apply bounded polling/backoff and manual refresh.
5. Have validation and production workflows create/update GitHub Deployments with the Cloudflare environment URL and success/failure state; require only scoped `deployments: write` for workflow tokens.
6. Persist minimal publication audit metadata in Worker logs/KV and derive durable content history from Git commits rather than a content database.
7. Implement rollback preview, conflict check and atomic forward commit restoring only the article-owned paths.
8. Surface recovery actions for failed validation, conflict, failed deploy and expired Access session.

## Success criteria

- [ ] Production mutation is impossible without reviewing a diff tied to exact SHAs.
- [ ] Repeated publish request with the same idempotency key does not create duplicate commits.
- [ ] **Gửi duyệt** creates/updates one Draft PR and does not modify `main`.
- [ ] Studio never labels a write `deployed` before the matching workflow succeeds.
- [ ] Failed deployment leaves the prior Pages deployment serving.
- [ ] Rollback restores article and owned images, creates a new commit and runs deployment.
- [ ] Rollback refuses stale-head or unrelated-path restoration.

## Risk assessment

Workflow dispatch does not directly return a run ID. Put the unique validation identifier in `run-name`, then correlate by workflow, commit and identifier; use GitHub Deployments as the URL/status contract. Test ambiguous results and timeouts. Do not poll indefinitely.

## Security considerations

Pull request bodies and commit messages use server-owned templates. Rollback path sets come from trusted Git history plus allowlist validation, never directly from browser input.

## Validation

```bash
pnpm test -- studio-review studio-status studio-rollback
pnpm test:e2e -- studio-publish
pnpm lint
pnpm check
```
