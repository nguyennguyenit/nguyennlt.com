---
title: 'Editorial Studio'
description: 'Git-backed authoring and direct publishing at studio.nguyennlt.com for desktop and mobile'
status: pending
priority: P1
effort: '4-6 weeks'
tags: [editorial, studio, cloudflare, github, astro]
created: 2026-08-12
brainstorm: '../260812-1837-editorial-studio-brainstorm/brainstorm-report.md'
---

# Editorial Studio

## Outcome

Deliver a secure online editor at `studio.nguyennlt.com` where Nguyễn NLT can create, preview, save, publish, update and roll back Git-backed Markdown articles from desktop or mobile. Normal edits do not require a pull request; optional review still can create one. GitHub remains the content source of truth and Cloudflare Pages remains the production host.

## Constraints

- Preserve Astro 6, current routes, `blogSchema`, Markdown/MDX and Git history.
- Keep all credentials server-side in a dedicated Cloudflare Worker.
- Restrict writes to `src/content/blog/**` and `public/images/blog/**`.
- Use Cloudflare Access plus server-side JWT validation and an explicit owner allowlist.
- Validate a Studio branch before committing the reviewed tree to `main`.
- Never force-push or rewrite history; rollback creates a forward commit.
- Full authoring must work at 320px, 768px and desktop widths with keyboard and touch access.

## Non-goals

- Multi-author roles, collaboration, scheduling, analytics and page-builder UX.
- Database/headless-CMS migration.
- AI writing, audit or image generation inside Studio.
- Rich-text WYSIWYG; Markdown remains the authoring format.

## Architecture

```text
Cloudflare Access
  -> studio.nguyennlt.com
     -> Worker static assets: Preact/Vite Studio
     -> /api/*: Access JWT verification + owner allowlist
        -> KV: nonce/idempotency/status correlation only
        -> GitHub App installation token
        -> draft branch commits
        -> workflow_dispatch validation + exact Pages preview
        -> expected-head atomic commit to main
        -> CI / production Pages deployment status
```

The UI and API share one origin, so the MVP needs no cross-origin write API. Instant preview uses sanitized Markdown in the browser; exact preview comes from the validated branch build. Article and image changes publish together through GitHub's expected-head commit mutation, preventing silent overwrite when `main` moved after review.

## Key decisions

| Decision            | Choice                                                         | Reason                                                            |
| ------------------- | -------------------------------------------------------------- | ----------------------------------------------------------------- |
| Studio host         | `studio.nguyennlt.com`                                         | Isolates Access policy, CSP and deployment from the public site   |
| UI runtime          | Preact + Vite static assets served by Worker                   | Small interactive SPA; independent from public Astro output       |
| Editor              | CodeMirror 6 Markdown editor                                   | Mobile/desktop support, keyboard access and no React-only wrapper |
| Authentication      | Cloudflare Access JWT + one-owner allowlist                    | Edge protection plus application-level identity verification      |
| GitHub auth         | Repository-scoped GitHub App                                   | Short-lived installation tokens and least privilege               |
| Operational state   | Cloudflare KV with short TTLs                                  | Claims nonces/idempotency keys without moving content out of Git  |
| Draft storage       | `studio/<article-key>` branch                                  | Saves without changing production                                 |
| Pre-publish gate    | Dispatched validation workflow on draft branch                 | No PR required, but checks run before main changes                |
| Publish concurrency | Expected `main` head required                                  | Fails on conflict instead of overwriting newer content            |
| Media               | Browser converts to WebP; Worker verifies bytes, size and path | Avoids a separate image service in MVP                            |
| Rollback            | Forward commit restoring prior tree                            | Preserves audit history                                           |

## Dependencies

- Cloudflare zone access to create `studio.nguyennlt.com`, an Access application and Worker secrets.
- A GitHub App installed only on `nguyennguyenit/nguyennlt.com`.
- Repository permissions: Contents read/write, Actions read/write and Deployments read; Pull requests read/write is enabled only with optional review.
- Existing Cloudflare Pages credentials for exact branch preview and production deployment.

## Phases

| #   | Phase                                                                      | Priority | Dependencies | Status  |
| --- | -------------------------------------------------------------------------- | -------- | ------------ | ------- |
| 1   | [Foundation and delivery contracts](./phase-01-start.md)                   | P1       | None         | Pending |
| 2   | [Secure Studio platform](./phase-02-secure-studio-platform.md)             | P1       | 1            | Pending |
| 3   | [Git content workflow](./phase-03-git-content-workflow.md)                 | P1       | 2            | Pending |
| 4   | [Responsive editor experience](./phase-04-responsive-editor-experience.md) | P1       | 1, 3         | Pending |
| 5   | [Review, status and rollback](./phase-05-review-status-and-rollback.md)    | P1       | 3, 4         | Pending |
| 6   | [Verification and launch](./phase-06-verification-and-launch.md)           | P1       | 2, 3, 4, 5   | Pending |

## Cross-phase contracts

- `src/lib/content-schema.ts` remains the authoritative frontmatter schema.
- Studio API returns typed problem responses and never exposes upstream tokens or raw GitHub errors.
- Every mutation carries an idempotency key and the reviewed base SHA.
- Validation and publish confirmation bind both draft SHA and base `main` SHA; any moved base invalidates the operation.
- Publish state is `draft -> validating -> ready -> publishing -> deployed|failed|conflict`.
- A content write is not reported as deployed until the matching production workflow succeeds.
- Uploaded media belongs to one article directory and is committed with the article when publishing.

## Success criteria

- [ ] Create and publish a valid new article from desktop without a PR.
- [ ] Edit and republish an existing article from a 320px mobile viewport without a PR.
- [ ] Save draft changes without changing `main` or production.
- [ ] Preview instant Markdown and an exact validated branch deployment.
- [ ] Reject unauthorized access, invalid paths, invalid frontmatter, stale SHAs and invalid media.
- [ ] Show commit, validation and production deployment states in Studio.
- [ ] Optional **Gửi duyệt** creates a PR from the draft branch.
- [ ] Rollback restores the previous article/media tree through a new commit.
- [ ] Content-only Markdown changes trigger production deployment.
- [ ] All unit, integration, accessibility, responsive and production smoke gates pass.

## Validation commands

```bash
pnpm lint
pnpm check
pnpm test
pnpm launch:content-check
pnpm build
pnpm studio:build
pnpm test:e2e
```

## Rollout

1. Deploy Studio behind Access with read-only repository access.
2. Enable draft branch saves and exact previews.
3. Test direct publish against a disposable draft article.
4. Enable production update for the owner allowlist.
5. Run five real edits across desktop and mobile; review failures and audit logs.

## Open questions

Operational values—not architecture choices—must be supplied during launch: approved Access identity, GitHub App ID/installation ID/private key, Cloudflare account/project identifiers and final upload size limit. Defaults in the phase plan keep implementation testable without committing secrets. KV is operational coordination only; article content remains exclusively in Git.
