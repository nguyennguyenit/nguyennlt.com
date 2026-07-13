# Phase 08 — E-E-A-T Pages (About / Projects / Legal)

## Context Links

- Brainstorm §6 (E-E-A-T strategy)
- Research `integrations-setup.md` §7 (Privacy Policy, Decree 13/2023, Affiliate Disclosure)

## Overview

- **Priority:** P1
- **Status:** ✅ done (2026-04-22)
- **Effort:** 4h (reduced — contact form removed V1)
- **Brief:** Ship `/about` (bio + Person schema + `sameAs` social verify), `/projects` (portfolio: guvadental.com, kienthucnhakhoa.com, langtuyen.vn), `/privacy` (Decree 13/2023 compliant), `/terms`, `/contact` (mailto + social links, NO FORM — V1), `/disclosure`. Legal pages drafted via Claude CLI + author review (V2). Establishes Trust + Authority signals required before launch.

> Superseded route note (2026-07-13): this completed phase remains the historical implementation record. The homepage now owns the Person schema, approved bio claims, and featured technical portfolio; `/about` and `/projects` are retired with permanent redirects to `/`. Contact and legal outputs remain live.

## Key Insights

- `Person` schema `sameAs` must list LinkedIn, GitHub, Twitter/X, Facebook — cross-verified domains boost E-E-A-T.
- Vietnam Decree 13/2023: privacy notice must list data categories, purpose, 3rd-party processors, user rights. Draft via Claude CLI using Decree 13/2023 context + common personal-blog patterns; author reviews and customizes (V2).
- **Contact (V1)**: `mailto:` link only + social links (LinkedIn, GitHub, Twitter/X) + optional office hours. NO FORM. NO API endpoint. NO Worker route. Simpler by design.
- `/projects` links must use `rel="noopener"` + `ref=nguyennlt.com` query param for referral tracking analytics.
- **Legal disclaimer**: Every legal page footer includes `"Tài liệu này không phải tư vấn pháp lý"` to flag author-drafted, AI-assisted content.
- **URL policy (V7)**: all static pages at root — `/about`, `/projects`, `/contact`, `/privacy`, `/terms`, `/disclosure`, `/newsletter`. Category names `ai | seo | digital-marketing` are reserved — do NOT name new static pages matching these slugs.

## Requirements

**Functional**

- `/about` content MD with `Person` JSON-LD injected.
- `/projects` lists projects with screenshot, stack tags, outbound link.
- `/privacy`, `/terms`, `/disclosure` render legal MD with `Last Updated` prominent + disclaimer footer (`Tài liệu này không phải tư vấn pháp lý`).
- `/contact` (V1): shows `mailto:nguyennlt.ncc@gmail.com` link, social links (LinkedIn, GitHub, Twitter/X), optional office hours. NO form. NO Newsletter slot here (newsletter has dedicated `/newsletter` page from Phase 9).
- All pages inherit BaseLayout SEO.

**Non-functional**

- Pages authored in Markdown under `src/content/pages/` OR directly as `.astro` — pick `.astro` + imported `.md` fragments for flexibility.
- Privacy/terms content versioned in git; `Last Updated` auto-derived from git log OR frontmatter.

## Architecture

```
src/content/
└── pages/
    ├── about.md
    ├── privacy.md
    ├── terms.md
    ├── disclosure.md
    └── projects.yaml            (structured list)
src/pages/
├── about.astro
├── projects.astro
├── privacy.astro
├── terms.astro
├── disclosure.astro
└── contact.astro
src/components/about/
├── bio-hero.astro
├── credentials.astro
└── social-links.astro
src/components/projects/
└── project-card.astro
tests/unit/projects-data.test.ts
tests/e2e/about-schema.spec.ts
tests/e2e/legal-pages.spec.ts
```

## Related Code Files

**Create:** files above.
**Modify:** `src/content.config.ts` (add `pages` collection with `pageSchema`), `src/components/layout/footer.astro` (link legal pages).
**Delete:** none.

## Implementation Steps (TDD)

1. **Extend content config** — add `pages` collection with schema `{title, description, lastUpdated: date}`.
2. **Test first — `tests/unit/projects-data.test.ts`**: YAML loader returns array of `{name, url, description, tags[], image}`; validate `url` starts with `https://` and `image` exists in `public/`.
3. **Implement `src/lib/projects.ts`** reading `src/content/pages/projects.yaml` via Vite glob / direct import.
4. **Test first — e2e `about-schema.spec.ts`**: `/about` HTML contains `"@type":"Person"`, `"name":"Nguyễn"`, `"sameAs"` with ≥3 URLs.
5. **Implement `about.astro`** — BaseLayout + Prose rendering `about.md` + `SchemaPerson` (from Phase 5) with sameAs array.
6. **Implement `projects.astro`** — iterate projects.yaml, render `ProjectCard` with screenshot (`astro:assets` `<Image>`), stack tags, CTA.
7. **Draft legal MD via Claude CLI + author review (V2)**
   - Run `claude` CLI with prompt: "Draft a Vietnamese privacy policy for a personal blog (nguyennlt.com) compliant with Nghị định 13/2023 + common personal-blog patterns. Author = Nguyễn NLT. Data collected: newsletter email (via MailerLite), analytics (Cloudflare Web Analytics, no PII), comments (via Giscus/GitHub). 3rd-party processors: MailerLite, Cloudflare, GitHub. User rights: access/rectify/erase via email."
   - Produce drafts for `privacy.md`, `terms.md` (copyright, disclaimers, governing law: Vietnam), `disclosure.md` (affiliate disclosure — FTC + VN Advertising Law).
   - **Author reviews and customizes each draft — no unreviewed AI output ships.**
   - Every legal page MD ends with disclaimer: `> Tài liệu này không phải tư vấn pháp lý. Nội dung được hỗ trợ soạn thảo bởi AI và đã được tác giả rà soát.`
8. **Test first — e2e `legal-pages.spec.ts`**: visit `/privacy`, `/terms`, `/disclosure` → status 200, `h1` present, `Last Updated` element contains a YYYY-MM-DD.
9. **Implement legal pages** as `.astro` each reading their MD via `getEntry('pages', ...)`.
10. **Contact page (V1 — mailto only, NO FORM)** — `src/pages/contact.astro`:
    - `<a href="mailto:nguyennlt.ncc@gmail.com">nguyennlt.ncc@gmail.com</a>`
    - Social links section: LinkedIn, GitHub, Twitter/X (each with `rel="noopener me"`).
    - Optional office hours block (e.g., "Phản hồi trong 24–48h").
    - NO form, NO JS, NO API endpoint, NO Worker route.
    - Links to `/newsletter` for subscription (separate page per Phase 9).
11. **Footer link update** — add Privacy / Terms / Disclosure / Contact.
12. **Add `rel="me"` sameAs** on social links so Mastodon-style verification works.
13. **Verify** `pnpm check && pnpm test && pnpm build && pnpm test:e2e`.

## Todo List

- [x] `pages` collection schema + projects YAML schema
- [x] `about.astro` + Person schema + social verify
- [x] `projects.astro` with 3 real projects
- [x] Privacy/terms/disclosure MD authored
- [x] Contact page — mailto + social links ONLY (no form — V1)
- [x] Legal MDs drafted via Claude CLI + author reviewed + disclaimer appended
- [x] Footer updated
- [x] All e2e pages 200 + schema present

## Success Criteria

- Google Rich Results Test passes Person schema (manual, Phase 10).
- Mastodon `rel="me"` verification works (optional).
- Legal pages have `Last Updated` visible above the fold.

## Risk Assessment

| Risk                                 | L   | I   | Mitigation                                         |
| ------------------------------------ | --- | --- | -------------------------------------------------- |
| Copy-paste legal text mis-fit for VN | M   | M   | Use research template as base, have author review  |
| Project screenshots too heavy        | M   | L   | `astro:assets` Image auto-WebP + lazy + responsive |
| `sameAs` includes inactive accounts  | L   | M   | Audit each URL returns 200 before ship             |

## Security Considerations

- No form submission endpoints yet (Phase 9 introduces).
- Contact page mailto reveals email — acceptable (already public on LinkedIn).
- Affiliate disclosure mandatory per Vietnam Advertising Law + FTC (if US audience).

## Next Steps

- Unblocks Phase 10 (launch checklist expects `/privacy` etc live). Works in parallel with Phase 9 (separate file ownership: Phase 8 owns `src/pages/{about,projects,privacy,terms,disclosure,contact}.astro`; Phase 9 owns `src/pages/newsletter.astro` and `src/components/newsletter/*` + `workers/newsletter/`).

## Revision 2 (2026-04-22 validation session 1)

- **V1**: Contact page simplified to mailto link + social links ONLY. No form, no stubbed form, no Phase 9 mount point. Newsletter signup moved to dedicated `/newsletter` page (Phase 9 ownership).
- **V2**: Legal pages drafted via Claude CLI with Decree 13/2023 + personal-blog context. Author reviews each draft. Every legal MD ends with disclaimer `"Tài liệu này không phải tư vấn pháp lý"`.
- Effort reduced 5h → 4h (contact simplification saves ~1h of form wiring + stub).
