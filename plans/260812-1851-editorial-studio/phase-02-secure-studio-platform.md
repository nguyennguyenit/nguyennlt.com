---
phase: 2
title: 'Secure Studio Platform'
status: pending
priority: P1
effort: '4-5 days'
dependencies: [1]
---

# Phase 2: Secure Studio Platform

## Overview

Protect the Studio UI and API with Cloudflare Access, verify identity again in the Worker and add a least-privilege GitHub App client using short-lived installation tokens.

## Requirements

- Functional: only the configured owner identity may read or mutate Studio data.
- Functional: Worker can mint a short-lived installation token and read repository content/workflow state.
- Non-functional: no long-lived GitHub credential reaches the browser, logs or Git history.
- Non-functional: same-origin API, strict headers, request limits and typed errors.

## Architecture

Cloudflare Access protects `studio.nguyennlt.com`. For every `/api/*` request, the Worker verifies `Cf-Access-Jwt-Assertion` against the Access JWKS, validates issuer/audience/expiry and checks an immutable owner subject or approved email. GitHub App private key, app ID and installation ID are Worker secrets. API handlers call an injected GitHub transport rather than becoming a generic GitHub proxy.

## Related code files

- Create: `src/lib/studio/access-auth.ts`
- Create: `src/lib/studio/github-app-auth.ts`
- Create: `src/lib/studio/github-client.ts`
- Create: `src/lib/studio/http.ts`
- Create: `src/lib/studio/audit-log.ts`
- Create: `src/lib/studio/operation-store.ts`
- Create: `tests/unit/studio-access-auth.test.ts`
- Create: `tests/unit/studio-github-auth.test.ts`
- Create: `tests/unit/studio-http.test.ts`
- Modify: `workers/studio/src/index.ts`
- Modify: `workers/studio/wrangler.toml`
- Modify: `package.json`
- Modify: `pnpm-lock.yaml`

## Implementation steps

1. Define environment bindings without values: Access team domain/audience, owner identity, GitHub App metadata and private key secret.
2. Implement cached JWKS verification and deny missing, invalid, expired or wrong-audience assertions.
3. Apply the same authorization boundary to static Studio access through Access policy and to API access in Worker code.
4. Sign the GitHub App JWT server-side, exchange it for an installation token, cache only within its validity window and retry once on token expiry.
5. Implement explicit repository methods only: list/read article, read refs/commits, dispatch/list workflow runs and later mutation primitives.
6. Add method/content-type/body-size checks, security headers, same-origin checks for state-changing requests, rate limiting and structured audit metadata.
7. Add a KV-backed operation store for one-use nonces, idempotency results and short-lived validation correlation. Apply explicit TTLs and never store article bodies, image bytes or credentials.
8. Return sanitized problem responses; preserve detailed upstream diagnostics only in redacted server logs.

## Success criteria

- [ ] Anonymous, wrong-audience and non-owner requests receive 401/403.
- [ ] Static assets and API are inaccessible without the Access application policy.
- [ ] Frontend bundle contains no GitHub App or Cloudflare secret.
- [ ] GitHub installation tokens are short-lived and repository-scoped.
- [ ] API cannot request arbitrary repository owner/name, URL or filesystem path.
- [ ] Audit records include actor, action, path, old/new SHA, request ID and outcome without content/token values.
- [ ] Concurrent requests cannot claim the same publish nonce or create duplicate commits for one idempotency key.

## Risk assessment

Access at the edge alone is insufficient if routing/configuration changes. Worker-side JWT validation is the durable application boundary. Key parsing and clock skew need explicit tests.

## Security considerations

Use `jose` or an equivalent maintained verifier; never hand-roll JWT cryptography. Pin a CSP appropriate for the actual editor dependencies and avoid third-party runtime scripts. Store secrets with `wrangler secret`, not `[vars]` or GitHub files. KV contains coordination metadata only and uses short retention.

## Validation

```bash
pnpm test -- studio-access-auth studio-github-auth studio-http
pnpm studio:build
pnpm lint
pnpm check
```
