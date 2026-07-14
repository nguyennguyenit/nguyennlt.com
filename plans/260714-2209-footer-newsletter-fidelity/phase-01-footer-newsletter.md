---
title: 'Footer and newsletter'
status: completed
created: 2026-07-14
---

# Footer and Newsletter

## Context

- Reference markup: `nguyennlt NameThatUI Style.dc.html`, newsletter/footer lines 278–313.
- Existing contracts: `docs/design-guidelines.md`, newsletter and footer sections.
- Source: `newsletter-signup.astro`, `turnstile-widget.astro`, `footer.astro`, `index.astro`, `tokens.css`.

## Requirements

- Use the existing 1240px shell, 64px/24px section spacing, 48px desktop gap, and semantic theme colors.
- Limit the reference layout to `NewsletterSignup variant="footer"` on the homepage; do not change the primary `/newsletter` form composition.
- Encode the 54px form shell, 14px radius, 40px visual button, and 44px semantic target as reusable tokens or existing roles.
- Render the mail and assurance check as decorative SVGs; keep the programmatic Email label and live status.
- Order primary footer links as RSS, Giới thiệu, Liên hệ, Facebook, Substack, divider, GitHub; keep privacy, terms, and disclosure as a subordinate legal group.
- Preserve exact social destinations, external-link security, footer route availability, and responsive wrapping.
- Preserve `TurnstileWidget`, `PUBLIC_TURNSTILE_SITE_KEY`, worker URL, skip flag, honeypot, `cf-turnstile-response`, request body, and live submit feedback.

## Files

- Modify `src/components/newsletter/newsletter-signup.astro`.
- Modify `src/components/layout/footer.astro`.
- Modify `src/pages/index.astro`.
- Modify `src/styles/tokens.css` only for justified semantic geometry.
- Update `tests/e2e/homepage.spec.ts`, `tests/e2e/shared-shell.spec.ts`, and focused newsletter/layout tests.
- Update `docs/design-guidelines.md` only after behavior is verified.

## Implementation and Validation

- [x] Add failing geometry, hierarchy, link, accessibility, and Cloudflare-preservation assertions.
- [x] Implement the isolated footer newsletter variant and shared footer layout.
- [x] Verify 320/768/1280 light/dark layout, focus order, 44px targets, and no overflow.
- [x] Run newsletter flow, Turnstile/handler unit tests, shared shell, lint, check, full unit suite, and build.
- [x] Compare a production-preview capture with the supplied screenshot.

## Risks and Rollback

- Multiple forms can select the wrong Turnstile token; keep the homepage-only placement and do not duplicate it in the shared footer.
- Compact desktop geometry can overflow on mobile; stack copy/form and footer groups below the desktop breakpoint.
- Roll back the newsletter variant, footer markup, related tokens, and tests as one focused unit; backend Worker code requires no rollback.

## Success Criteria

- [x] Visual hierarchy materially matches the reference without removing legal or verification contracts.
- [x] Automated and manual checks pass in both themes and all target widths.
