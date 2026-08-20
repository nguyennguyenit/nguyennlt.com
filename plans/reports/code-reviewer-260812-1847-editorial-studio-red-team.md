---
title: 'Red-team review — Editorial Studio plan'
date: 2026-08-12
status: complete
reviewer: primary-agent-fallback
---

# Red-team review — Editorial Studio plan

The delegated reviewer could not start because the Codex account reached its usage limit. The primary agent completed the adversarial review directly so the planning gate would not silently pass.

## Findings

### High — One-use confirmations and idempotency have no durable state owner

**Evidence:** `plan.md` requires idempotency keys; phase 3 requires signed, one-use publish confirmations; phase 5 promises duplicate-request suppression. The architecture contains only Worker logs and Git history. Neither can atomically claim a nonce before a concurrent write.

**Correction:** add a small Cloudflare KV namespace for operational state only: nonce claims, idempotency results, short-lived validation correlation and last Studio publication metadata. Content remains Git-only. Define TTLs and never store article bodies or credentials. A future multi-user system may need Durable Objects; one owner plus Git expected-head concurrency keeps KV sufficient for MVP request deduplication.

### High — Preview/deployment URL and status correlation is underspecified

**Evidence:** phase 3 deploys an exact Pages preview; phase 5 shows exact URLs. `workflow_dispatch` does not return a run ID, and normal Actions job outputs are not a stable API for Studio. The current Pages workflow does not create GitHub deployment statuses with environment URLs.

**Correction:** give validation requests a unique ID, include it in workflow `run-name`, and have validation-preview and production workflows create/update GitHub Deployments with the commit SHA and Cloudflare URL. Add GitHub App `Deployments: read`; workflows use scoped `GITHUB_TOKEN` `deployments: write`. Studio correlates by validation ID and commit SHA with bounded polling.

### Medium — MDX instant preview must not claim full fidelity

**Evidence:** repository accepts `.mdx`, while browser preview uses a Markdown renderer. MDX components cannot be safely or equivalently rendered by that path.

**Correction:** support editing `.mdx`, label instant preview as Markdown-only where MDX syntax is present, and require exact branch preview for final review. Do not execute arbitrary MDX in the browser.

### Medium — Direct-main safety depends on exact-tree validation

**Evidence:** `main` may move after a draft branch was validated. The plan requires an expected head but must explicitly invalidate validation when the reviewed main SHA changes.

**Correction:** bind the validation record and publish confirmation to both draft SHA and base main SHA. A moved `main` returns conflict; user reloads/rebases and validates again.

### Medium — Production deploy status needs a workflow-owned contract

**Evidence:** the production workflow deploys Pages but does not expose URL/status as a GitHub Deployment. Studio cannot infer success from a commit alone.

**Correction:** create a production deployment before Wrangler upload and mark it success/failure with the production URL. Studio reports `deployed` only from that status.

### Low — Stage optional PR permission

Pull requests write is needed for **Gửi duyệt**, but should only be granted when that feature is enabled.

## Rejected abstract concerns

- A database CMS is not needed: Git remains the durable content and revision store.
- A role system is not needed: the MVP has one owner identity.
- A separate image service is not required: browser conversion plus server byte/path validation meets the requested WebP workflow.

## Result

Status: DONE_WITH_CONCERNS

Summary: Architecture remains viable after adding operational KV state and an explicit GitHub Deployment status contract.

Concerns/Blockers: Live Cloudflare Access/DNS and GitHub App identifiers remain launch-time inputs; no implementation blocker exists in the repository plan.
