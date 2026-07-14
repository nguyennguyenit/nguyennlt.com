---
title: 'Footer and newsletter fidelity'
description: 'Align the homepage newsletter band and shared footer with the supplied NameThatUI reference while preserving Cloudflare verification and public links.'
status: completed
priority: P1
effort: '2h'
branch: feature/namethatui-site-redesign
tags: [footer, newsletter, accessibility]
created: 2026-07-14
---

# Footer and Newsletter Fidelity

## Phase

| Phase | Status    | Detail                                                   |
| ----- | --------- | -------------------------------------------------------- |
| 1     | Completed | [Footer and newsletter](./phase-01-footer-newsletter.md) |

## Dependencies

- Existing author/social records and legal routes remain authoritative.
- Existing newsletter Worker, honeypot, live status, and Cloudflare Turnstile contracts remain unchanged.

## Acceptance Criteria

- [x] Homepage newsletter matches the reference two-column rhythm and compact form geometry.
- [x] Shared footer matches the reference hierarchy while retaining privacy, terms, and disclosure links.
- [x] Cloudflare Turnstile and Worker integration behavior remain intact.
- [x] 320px, 768px, and 1280px layouts work in light and dark themes without overflow.
- [x] Focused tests, lint, Astro check, unit suite, build, and visual review pass.
