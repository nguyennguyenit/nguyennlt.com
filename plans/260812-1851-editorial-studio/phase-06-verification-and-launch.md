---
phase: 6
title: 'Verification and Launch'
status: pending
priority: P1
effort: '4-6 days'
dependencies: [2, 3, 4, 5]
---

# Phase 6: Verification and Launch

## Overview

Exercise the complete threat model and authoring journey, configure live Cloudflare/GitHub resources, document operations and launch through a reversible read-only-to-write rollout.

## Requirements

- Functional: live `studio.nguyennlt.com`, Access policy, GitHub App and workflows operate end-to-end.
- Non-functional: security, accessibility, responsive, cross-browser and production regression gates pass.
- Operational: secrets, rotation, incident, rollback and disable procedures are documented and verified.

## Architecture

Provision external state only after code tests pass: DNS/custom domain, Access application/policy, Worker secrets and GitHub App installation. Start read-only, then draft writes, then exact previews, then production publish. Keep an emergency kill switch by removing the Access allow policy or GitHub App installation without affecting the public site.

## Related code files

- Create: `tests/e2e/studio-auth.spec.ts`
- Create: `tests/e2e/studio-mobile-publish.spec.ts`
- Create: `tests/e2e/studio-security.spec.ts`
- Create: `tests/e2e/studio-production-smoke.spec.ts`
- Modify: `playwright.config.ts`
- Modify: `docs/deployment-guide.md`
- Modify: `docs/system-architecture.md` if present, otherwise the owning architecture doc discovered during implementation
- Modify: `docs/design-guidelines.md`
- Modify: `.github/workflows/ci.yml`
- Modify: `.github/workflows/deploy-studio.yml`

## Implementation steps

1. Add integration fixtures with fake GitHub/Access transports; never use production secrets in tests.
2. Cover auth bypass, replay/idempotency, path traversal, stale SHA, malformed Markdown, XSS preview, media bombs, rate limits and rollback scope.
3. Test desktop and mobile authoring in Chromium/WebKit at 320, 390, 768 and 1280 widths, keyboard-only, touch-equivalent controls, dark mode and reduced motion.
4. Run complete public-site regression suite, including article/RSS/sitemap/Pagefind/LLMs/OG outputs after a content update.
5. Confirm current Cloudflare DNS and Pages state, create `studio.nguyennlt.com`, configure Access and deploy the Worker without write secrets first.
6. Register/install the GitHub App with exact permissions; add Worker secrets through secure tooling and document rotation.
7. Perform staged live exercises: read list, save draft, validate preview, optional PR, publish disposable draft, update published article, rollback.
8. Verify audit logs and failure UX; document emergency disable and recovery procedures.
9. Enable owner production publish and monitor five real edits before considering AI or multi-author expansion.

## Success criteria

- [ ] Unauthorized live requests receive Access denial and Worker API denial.
- [ ] No secret appears in source, frontend bundle, CI artifacts or logs.
- [ ] Desktop and mobile end-to-end publish/update/rollback paths pass.
- [ ] Public site regression suite remains green and content-only commits deploy.
- [ ] Exact preview and production URLs correspond to recorded commit SHAs.
- [ ] Emergency disable removes Studio write ability without taking down `nguyennlt.com`.
- [ ] Deployment, secret rotation, GitHub App permission and rollback runbooks are current.
- [ ] Five real edits complete without manual Git/PR work for normal updates.

## Risk assessment

Live DNS, Access and GitHub App setup cannot be proven from repository tests. Treat each as a launch gate with read-only verification first. Stop if ownership, account IDs or permission scope differ from the plan.

## Security considerations

Use separate Cloudflare API tokens for Studio deployment versus public Pages where feasible. Review GitHub App permissions after installation. Redact all screenshots/logs used as evidence.

## Validation

```bash
pnpm lint
pnpm check
pnpm test
pnpm launch:content-check
pnpm build
pnpm studio:build
pnpm test:e2e
```
