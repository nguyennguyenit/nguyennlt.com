# Phase 09 — Integrations (MailerLite / Giscus / CF Analytics / GSC / Bing)

## Context Links

- Research `integrations-setup.md` §§1–5, 8
- Brainstorm §4.1

## Overview

- **Priority:** P1
- **Status:** ✅ done (2026-04-22) — Kit + Turnstile; Giscus deferred to post-launch
- **Effort:** 7h (Worker-first from day one; no mid-plan architecture switch)
- **Brief:** Ship newsletter as a dedicated Cloudflare Worker (NOT Astro hybrid API route). Giscus comments wired with dark-mode sync (postMessage) + lazy mount after LCP + `vi` locale. Cloudflare Web Analytics beacon auto-injected (document). GSC + Bing WMT DNS TXT docs. Env var matrix finalized. Turnstile MANDATORY in production.

## Key Insights

- **Worker-first architecture** (locked): Astro stays `output: 'static'` throughout. Newsletter handler lives at `workers/newsletter/src/index.ts` from day one — no `src/pages/api/newsletter/subscribe.ts`. Shared handler logic extracted to `src/lib/newsletter/handler.ts` as a pure function `handleSubscribe(request, deps)` — imported by BOTH the worker entry AND Vitest unit tests. This reconciles phase-09/phase-10 into one architecture.
- Worker runs on `api.nguyennlt.com/newsletter/*`; Astro static site runs on `nguyennlt.com` → **CORS required**: worker must return `Access-Control-Allow-Origin: https://nguyennlt.com`, handle OPTIONS preflight.
- Turnstile is **mandatory in production**, auto-skipped in dev (`import.meta.env.DEV`). Handler verifies token in prod; dev short-circuits.
- Giscus theme sync: MutationObserver on `documentElement.class` → postMessage to `iframe.giscus-frame`. Defer mount until post-LCP via IntersectionObserver (threshold 0.1) → keeps comment iframe off the critical rendering path.
- CF Web Analytics auto-injects its beacon on Pages; nothing to code — just enable in dashboard (Phase 10 step). Document env toggle.
- GSC + Bing verification = DNS TXT records; Cloudflare DNS has `proxy: off` for TXT (non-issue — TXT never proxied).
- Giscus requires: public GH repo, Discussions enabled, `giscus` GH App installed. Repo `plateau/nguyennlt.com` already public per red-team user-decision — compatible.

## Requirements

**Functional**

- Worker `POST https://api.nguyennlt.com/newsletter/subscribe` accepts `{email, source, token}` → verifies Turnstile token (mandatory in prod) → calls MailerLite with `double_opt_in: true`.
- Worker handles CORS preflight (`OPTIONS`) + returns `Access-Control-Allow-Origin: https://nguyennlt.com` on actual response.
- Honeypot hidden field `website` triggers silent success on bot.
- `NewsletterSignup.astro` replaces homepage + sidebar placeholders; renders Turnstile widget in prod only (`!import.meta.env.DEV`).
- `GiscusComments.astro` mounted at bottom of `BlogLayout`, deferred until post-LCP via IntersectionObserver (threshold 0.1).
- `.env.example` lists every env var needed.

**Non-functional**

- Rate limit: Cloudflare WAF rule 5 req/min/IP on `api.nguyennlt.com/newsletter/*` (Phase 10 config).
- Giscus script deferred; no CLS below the fold; no impact on homepage LCP.

## Architecture

```
src/components/newsletter/
├── newsletter-signup.astro
└── turnstile-widget.astro        (rendered only when !import.meta.env.DEV)
src/components/comments/
└── giscus-comments.astro
src/lib/newsletter/
├── handler.ts                    (PURE fn: handleSubscribe(request, deps) — shared)
├── client.ts                     (MailerLite typed wrapper)
└── verify-turnstile.ts
workers/newsletter/
├── src/index.ts                  (worker entry: imports handler.ts + injects secrets)
└── wrangler.toml                 (route api.nguyennlt.com/newsletter/*; deployed Phase 10)
astro.config.mjs                  (output:'static' — NO hybrid, NO @astrojs/cloudflare)
.env.example
tests/unit/newsletter-handler.test.ts     (mock fetch; imports handler.ts directly)
tests/unit/verify-turnstile.test.ts
tests/e2e/newsletter-flow.spec.ts         (route interception of worker URL)
tests/e2e/giscus-mount.spec.ts
```

## Related Code Files

**Create:** files above.
**Modify:** `src/pages/index.astro` (mount real signup in homepage email-capture slot), `src/components/layout/footer.astro` (footer signup variant), `src/layouts/blog-layout.astro` (append `GiscusComments`), `.env.example`.
**Create (V1 update):** `src/pages/newsletter.astro` — dedicated newsletter subscription page with `NewsletterSignup` component, thank-you copy, privacy link. Contact page (`src/pages/contact.astro`) is NOT modified here — V1 locked it to mailto-only.
**Delete:** Phase 7 placeholder markup. (No `src/pages/api/newsletter/subscribe.ts` — never created.)

## Implementation Steps (TDD)

1. **Keep `astro.config.mjs` as `output: 'static'`** — NO hybrid, NO `@astrojs/cloudflare` adapter. The static site does not serve the newsletter API. (Reconciled with phase-10.)
2. **Test first — `tests/unit/verify-turnstile.test.ts`** (RED). Mock `fetch`; assert function returns true on `{success:true}`, false otherwise, handles network error. In dev mode (env flag), returns true without network call.
3. **Implement `src/lib/newsletter/verify-turnstile.ts`** — pure fn `(token, secret, fetcher=fetch)`. GREEN.
4. **Test first — `tests/unit/newsletter-handler.test.ts`** (imports handler directly from `src/lib/newsletter/handler.ts`):
   - Valid email + no honeypot + valid Turnstile token → 200 + calls MailerLite with `double_opt_in:true`.
   - Honeypot filled → returns 200 but MailerLite NOT called.
   - Invalid email → 400.
   - Missing Turnstile token in prod deps → 400.
   - Turnstile verify fails → 400.
   - MailerLite 422 (duplicate) → treat as 200 success.
   - OPTIONS request → 204 with CORS headers.
   - All responses include `Access-Control-Allow-Origin: https://nguyennlt.com`.
5. **Implement `src/lib/newsletter/client.ts`** — `addSubscriber({email, source, groupId, apiKey, fetcher})` → `{ok:boolean, reason?:string}`.
6. **Implement `src/lib/newsletter/handler.ts`** — pure fn:
   ```ts
   export interface HandlerDeps {
     mailerliteKey: string;
     mailerliteGroupId: string;
     turnstileSecret: string;
     skipTurnstile?: boolean; // dev only
     fetcher?: typeof fetch;
   }
   export async function handleSubscribe(request: Request, deps: HandlerDeps): Promise<Response> {
     // CORS preflight
     if (request.method === 'OPTIONS') return corsPreflight();
     // ... honeypot → validate email → verify turnstile (unless skipTurnstile) → mailerlite
     // all Response objects include CORS headers
   }
   function corsHeaders() {
     return {
       'Access-Control-Allow-Origin': 'https://nguyennlt.com',
       'Access-Control-Allow-Methods': 'POST, OPTIONS',
       'Access-Control-Allow-Headers': 'Content-Type',
     };
   }
   ```
   GREEN.
7. **Implement `workers/newsletter/src/index.ts`** — thin entry:
   ```ts
   import { handleSubscribe } from '../../src/lib/newsletter/handler';
   export default {
     async fetch(request: Request, env: Env): Promise<Response> {
       return handleSubscribe(request, {
         mailerliteKey: env.MAILERLITE_API_KEY,
         mailerliteGroupId: env.MAILERLITE_GROUP_ID,
         turnstileSecret: env.TURNSTILE_SECRET_KEY,
         skipTurnstile: false, // prod always verifies
       });
     },
   };
   ```
   Plus `wrangler.toml` with route `api.nguyennlt.com/newsletter/*` and secrets list (set via `wrangler secret put` in Phase 10).
8. **Implement `newsletter-signup.astro`** — client-side fetch to `import.meta.env.PUBLIC_NEWSLETTER_WORKER_URL + '/subscribe'`, honeypot `website` field hidden via `clip-path`, `aria-hidden`. Variants via prop `variant: 'hero'|'sidebar'|'footer'`. Renders `<TurnstileWidget/>` only when `!import.meta.env.DEV`.
9. **Test first — e2e `newsletter-flow.spec.ts`**: `page.route('**/api.nguyennlt.com/newsletter/subscribe', r => r.fulfill({status:200, headers:{'access-control-allow-origin':'https://nguyennlt.com'}}))`; fill email, submit, assert success visible. Also assert CORS preflight success.
10. **Giscus config checklist** (verify before implementing):
    - [ ] GH repo `plateau/nguyennlt.com` is PUBLIC (confirmed per red-team decision)
    - [ ] Repo → Settings → General → Features → Discussions ENABLED
    - [ ] Install `giscus` GitHub App on the repo
    - [ ] Visit giscus.app config page → paste repo → verify "the giscus app is installed"
    - [ ] Verify `vi` locale renders correctly in config preview (fallback to `en` with documented note if not)
    - [ ] Copy `repo-id` + `category-id` to `.env.example`
    - [ ] Author note: by default ANY authenticated GitHub user can comment — enforce moderation via GH repo settings if needed
11. **Test first — e2e `giscus-mount.spec.ts`**: open blog post, scroll to comments region, assert `iframe.giscus-frame` is eventually attached (lazy-mount via IntersectionObserver).
12. **Implement `giscus-comments.astro`** — IntersectionObserver (threshold 0.1) triggers script inject post-LCP; MutationObserver for theme sync; `data-lang="vi"`.
13. **CF Web Analytics** — no code. Document in `docs/deployment-guide.md`: "Pages dashboard → Metrics → Enable Web Analytics." Smoke in Phase 10.
14. **GSC + Bing WMT** — document DNS TXT steps in `docs/deployment-guide.md` (Phase 10 executes).
15. **`.env.example`** final content:
    ```
    PUBLIC_SITE_URL=https://nguyennlt.com
    PUBLIC_NEWSLETTER_WORKER_URL=https://api.nguyennlt.com/newsletter
    # Worker secrets (wrangler secret put — NEVER committed):
    #   MAILERLITE_API_KEY
    #   MAILERLITE_GROUP_ID
    #   TURNSTILE_SECRET_KEY     (required in prod)
    PUBLIC_TURNSTILE_SITE_KEY=   # required in prod; blank in dev
    PUBLIC_GISCUS_REPO=plateau/nguyennlt.com
    PUBLIC_GISCUS_REPO_ID=
    PUBLIC_GISCUS_CATEGORY=Post Comments
    PUBLIC_GISCUS_CATEGORY_ID=
    ```
16. **Verify** unit + e2e green, `pnpm build` still passes with static output.

## Todo List

- [x] Keep static output (Astro default; no hybrid switch or adapter)
- [x] Extract `handleSubscribe` pure fn in `src/lib/newsletter/handler.ts`
- [x] Unit tests for verify-turnstile + newsletter handler (incl. CORS preflight + headers)
- [x] Worker entry `workers/newsletter/src/index.ts` imports handler; `wrangler.toml` scaffold
- [x] Real NewsletterSignup component (3 variants) + Turnstile widget (prod-only render)
- [ ] Giscus component: lazy-mount (IntersectionObserver post-LCP) + theme sync + vi locale
- [ ] Giscus config checklist (GH Discussions, App install, vi locale, moderation policy)
- [x] e2e newsletter flow with worker URL interception
- [ ] e2e Giscus iframe mount
- [ ] `.env.example` complete (site key public, all secrets commented as worker-only)
- [x] Docs: CF WA, GSC, Bing WMT steps

## Success Criteria

- All unit + e2e integration tests green.
- Manual sandbox test (Phase 10): real email → double-opt-in email arrives.
- Giscus comments visible with theme toggle switching correctly (manual).

## Risk Assessment

| Risk                                                     | L   | I   | Mitigation                                                             |
| -------------------------------------------------------- | --- | --- | ---------------------------------------------------------------------- |
| Static build ↔ Worker CORS misconfig blocks prod signups | M   | H   | CORS unit test + Phase 10 prod smoke `curl -X POST` (not just OPTIONS) |
| MailerLite API v1 deprecation                            | L   | H   | Abstract via `client.ts`; swap to v2 if needed                         |
| Turnstile blocks legit users in VN region                | L   | M   | Monitor error rate post-launch; can swap to hCaptcha if >1% reject     |
| Giscus flash on dark mode                                | M   | L   | MutationObserver + initial theme on mount                              |
| Giscus `vi` locale fallback                              | L   | L   | Verified in step 10 checklist; document EN fallback if unsupported     |
| Leaking `MAILERLITE_API_KEY` via `PUBLIC_` prefix        | L   | H   | All secrets are Worker env only; `.env.example` documents this         |

## Security Considerations

- Only `PUBLIC_*` vars reach client bundle.
- API route validates email format server-side (defense in depth beyond HTML `type=email`).
- Honeypot + Turnstile + CF WAF rate limit layered.
- Giscus inherits GitHub's auth/spam protection.

## Next Steps

- Unblocks Phase 10: deploy needs worker secrets (`wrangler secret put`) + Pages `PUBLIC_*` env vars + DNS record for `api.nguyennlt.com`.
- File ownership note (V1 update): `src/pages/contact.astro` is owned EXCLUSIVELY by Phase 8 (mailto-only, no form). Phase 9 owns `src/pages/newsletter.astro` (new file, dedicated subscription page). No shared file between Phase 8 and Phase 9.

## Revision 1 (2026-04-22)

- **B1**: Newsletter deployed as Cloudflare Worker from Phase 9 (not phase-10 cutover). `src/pages/api/newsletter/subscribe.ts` NEVER created. Handler extracted to `src/lib/newsletter/handler.ts` pure fn, imported by both worker entry and Vitest unit tests. `astro.config.mjs` stays `output:'static'` throughout.
- **B2**: Worker returns full CORS headers (`Access-Control-Allow-Origin: https://nguyennlt.com`, `Methods: POST, OPTIONS`, `Headers: Content-Type`) + handles OPTIONS preflight. Unit test + phase-10 prod smoke `curl` enforce this.
- **M2**: Turnstile MANDATORY in production. `<TurnstileWidget/>` renders only when `!import.meta.env.DEV`. Handler verifies token in prod; dev skips via `skipTurnstile` flag.
- **M5**: Added Giscus config verification checklist (GH Discussions enabled, App installed, `vi` locale preview, public-repo comment moderation awareness).
- **H8**: Giscus mount deferred until post-LCP via IntersectionObserver threshold 0.1 — improves homepage + post LCP score.

## Revision 2 (2026-04-22 validation session 1)

- **V1**: Contact page ownership moved entirely to Phase 8 (mailto-only). Phase 9 no longer edits `src/pages/contact.astro`. Instead, Phase 9 creates a new `src/pages/newsletter.astro` page hosting the `NewsletterSignup` component. Homepage still mounts the signup in its email-capture slot. Footer signup variant unchanged.
