---
date: 2026-07-14
topic: author-identity-contact-fix
status: completed
---

# Author Identity and Contact Fix

## Context

The site still treated `Nguyễn NLT` from the original author fixture as the canonical public handle. That stale value propagated through the homepage, footer, content defaults, generated LLM text, and structured data, while contact destinations were incomplete or outdated.

## What happened

- Replaced the canonical public handle with `nguyennlt` while retaining the legal `fullName` value.
- Centralized `nguyennlt.ncc@gmail.com` in the author record and reused it for contact links.
- Published the requested Facebook, Substack, and GitHub profiles:
  - `https://facebook.com/nguyennguyen.uit`
  - `https://substack.com/@nguyennlt`
  - `https://github.com/nguyennguyenit`
- Removed LinkedIn intentionally because it is not part of the approved contact set.
- Preserved the SEO rule that `sameAs` contains HTTPS social profiles only; email remains a separate `mailto:` contact.
- Refined the homepage controls into ordered 44×44 icon-only links: Facebook, Email, Substack, then GitHub. Each control keeps an accessible name and matching tooltip while its SVG remains decorative. HTTPS profiles retain external-tab security attributes; email remains a same-tab `mailto:` action.
- Left the contact page, footer, and article text-link semantics unchanged.

## Reflection and decision

Identity and contact facts belong in the typed author record, not duplicated page constants. Keeping the public handle separate from the legal full name preserves accurate branding without weakening Person schema identity. Regression tests now lock the approved handle, email, social destinations, LinkedIn removal, generated LLM heading, JSON-LD output, control order, tooltips, decorative SVG behavior, and the external-versus-email security split.

No evergreen documentation update was warranted because this changed personal profile data, not setup, architecture, commands, or a maintainer-facing contract.

## Verification

- The new regression assertions failed against the stale fixture and passed after the author record and consumers were corrected.
- Full unit suite: 118/118 passed.
- Focused homepage and responsive browser coverage: 36/36 passed.
- Mobile visual inspection confirmed the icon-only controls retain clear spacing, order, and usable touch targets.
- Browser tests assert matching `title` labels, `aria-hidden` decorative SVGs, and the intended HTTPS-versus-`mailto:` target and `rel` behavior.
- Lint, build, and Astro check passed; Astro check retained 10 pre-existing hints.
- Reviewer score: 9.8/10 with no actionable findings.

## Next step

After publication, smoke-test the four production profile controls and confirm their final destinations.
