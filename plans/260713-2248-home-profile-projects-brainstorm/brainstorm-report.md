---
type: brainstorm
title: "Homepage profile and featured projects"
date: 2026-07-13
status: approved
source: "nguyennlt NameThatUI Style.dc.html"
next: "/ak:plan --deep --tdd"
---

# Brainstorm: Homepage Profile and Featured Projects

## Summary

Extend the completed NameThatUI redesign with the updated reference header, homepage profile dashboard, and four featured technical projects. Homepage becomes the canonical personal/profile and portfolio surface. Remove the standalone `/about` and `/projects` Astro pages, preserve inbound traffic with permanent redirects to `/`, and move Person schema to homepage.

Approved direction: production-grade Astro components driven by real repository data and user-supplied media. Preserve the existing light/dark system, search, article grid, newsletter, content routes, and accessibility contracts.

## Requirements

### Expected Output

- Updated shared header matching the reference proportions and wordmark treatment.
- Homepage hero with personal profile card, introduction, expertise, and primary topics.
- Featured-project grid for GoClaw, MultiClaude, Sapo MCP, and Pancake MCP using supplied screenshots.
- Homepage Person schema plus existing Website and Organization schema.
- Removed `/about` and `/projects` pages with Cloudflare Pages `301` redirects to `/`.
- Semantic tokens for the newly introduced 20px panels and tile/search/chip depth.

### Acceptance Criteria

- Header navigation contains AI, SEO, Digital Marketing, and Contact; About and Projects are absent in desktop and mobile navigation.
- Header search, `Cmd/Ctrl+K`, theme persistence, skip navigation, focus flow, and 44px control targets remain functional.
- Profile content uses repository-authoritative identity and biography; no availability, location, social account, or expertise claim is fabricated.
- Supplied avatar renders with useful alternative text and a stable aspect ratio without layout shift.
- Featured projects render in this order: GoClaw, MultiClaude, Sapo MCP, Pancake MCP.
- Project cards use the supplied images without destructive cropping, expose safe external links, and remain readable in both themes.
- Project layout stacks to one column on narrow screens and has no horizontal overflow at 320px.
- `/about` and `/projects` no longer build as Astro pages and redirect permanently to `/` in Cloudflare Pages.
- Homepage emits exactly one Person entity whose canonical URL is the homepage.
- Existing post filtering, search, newsletter, SEO, Pagefind, article routes, and legal surfaces do not regress.
- Focused TDD tests, lint, Astro check, unit tests, build, and relevant/full Playwright suites pass.

### Scope Boundary

Out of scope:

- New blog content, CMS, route changes beyond `/about` and `/projects`, or newsletter/backend changes.
- Fabricated project metrics, availability status, location, testimonials, or social profiles.
- Literal inline-style duplication from the design-concept file.
- GoClaw, MultiClaude, Sapo, or Pancake application changes.
- Editing the supplied images beyond safe web-format/size optimization required for page delivery.

### Non-Negotiable Constraints

- Astro 6 static-first, TypeScript strict, Tailwind v4 CSS-first semantic tokens.
- Use current repository identity content plus explicit user project/media updates.
- Keep first-visit light mode and complete persisted dark mode.
- No runtime Google Fonts request; reuse self-hosted Be Vietnam Pro and system mono.
- WCAG-conscious contrast, semantic controls/links, visible focus, reduced motion, and responsive behavior.
- Preserve user-owned untracked files and unrelated worktree changes.

### Touchpoints

- `src/styles/tokens.css`
- `src/pages/index.astro`
- `src/pages/about.astro` (delete)
- `src/pages/projects.astro` (delete)
- `src/components/layout/header.astro`
- `src/components/layout/footer.astro`
- `src/components/about/social-links.astro`
- `src/components/projects/project-card.astro`
- `src/lib/authors.ts`
- `src/lib/projects.ts`
- `src/content/pages/about.md`
- `src/content/pages/projects.yaml`
- `public/_redirects`
- `public/images/**`
- route, schema, design-system, homepage, responsive, smoke, and project-data tests
- Lighthouse/deployment documentation that names removed routes

## Extracted Design Delta

| Role | Light | Dark |
|---|---|---|
| Tile shadow | `0 6px 20px rgb(0 0 0 / 6%)` | `0 6px 20px rgb(0 0 0 / 35%)` |
| Search shadow | `0 1px 3px rgb(0 0 0 / 5%), 0 8px 24px rgb(0 0 0 / 4%)` | `0 1px 3px rgb(0 0 0 / 40%), 0 8px 24px rgb(0 0 0 / 30%)` |
| Chip shadow | `0 1px 2px rgb(0 0 0 / 6%), 0 4px 12px rgb(0 0 0 / 5%)` | `0 1px 2px rgb(0 0 0 / 40%), 0 4px 12px rgb(0 0 0 / 30%)` |
| Panel radius | `20px` | `20px` |

Composition delta: 72px section rhythm; 360px profile column plus flexible dashboard column; 24px gaps; two-column project grid; project media/content split around 44/56; 240px media frame; mono chips; compact header search.

## Evaluated Approaches

### 1. Content-driven homepage adaptation — approved

Create focused Astro components for the profile dashboard and featured-project grid. Extend semantic tokens, load projects from typed content, and place schemas at the new canonical surface.

Pros: high reference fidelity, real content, testable semantics, maintainable data flow. Cons: intentional route removal touches SEO, tests, docs, and deployment configuration.

### 2. Inline reference transplant

Copy the HTML and inline styles directly into `index.astro`.

Pros: fastest visual approximation. Cons: duplicates tokens, imports fake content/handlers, breaks responsive and accessibility contracts, poor maintainability. Rejected.

### 3. Keep standalone About and Projects pages

Add only compact homepage teasers and retain current routes.

Pros: smaller route impact. Cons: contradicts the explicit user decision to remove both routes and weakens the updated homepage composition. Rejected.

## Approved Design

### Header

- Keep the 56px sticky/translucent contract.
- Apply reference wordmark spacing/accent treatment and desktop search proportions.
- Navigation: AI, SEO, Digital Marketing, Contact.
- Preserve accessible mobile disclosure, singleton search dialog, theme toggle, and keyboard behavior.

### Profile Dashboard

- Reference headline/composition, populated from the repository author and approved bio content.
- User-supplied portrait in the profile card; no fabricated availability badge or location.
- GitHub and LinkedIn links come from the author record; contact CTA routes to `/contact`.
- Expertise/topics are limited to claims already present in repository content unless explicitly supplied later.
- Responsive stacking: profile first, introduction/expertise second; avoid fixed heights on mobile.

### Featured Projects

- Four approved cards: GoClaw, MultiClaude, Sapo MCP, Pancake MCP.
- GoClaw and MultiClaude use their approved GitHub repositories; Sapo and Pancake use supplied overview URLs while retaining safe external-link behavior.
- Images use intrinsic dimensions and `object-fit: contain`; neutral semantic media surface fills unused aspect-ratio space.
- Two columns on wide screens, one column below the content-safe breakpoint.

### Route and SEO Migration

- Delete standalone Astro pages for About and Projects.
- Add `301` redirects from `/about` and `/projects` to `/` through the existing Cloudflare Pages redirects file.
- Remove stale header/footer/smoke/Lighthouse route references.
- Move Person JSON-LD to homepage and retain Website/Organization entities without duplication.
- Keep typed profile/project source files only when they remain the homepage source of truth; remove orphaned content.

## Red-Team Findings and Amendments

### Critical

- Removing authority routes can destroy inbound-link value and structured identity. Amendment: permanent redirects plus homepage Person schema and migrated content before page deletion.
- Reference content includes unverified identity, availability, location, expertise, and project data. Amendment: repository-authoritative profile plus only user-supplied project/media updates.

### High

- Mixed screenshot aspect ratios can crop meaningful UI/text. Amendment: contain, intrinsic dimensions, responsive frame, and dedicated alt text.
- Header route removal can strand Contact or keyboard/search behavior. Amendment: keep Contact, test both desktop/mobile nav, and preserve shell contracts.
- Replacing project records can silently break URL validation/referral behavior. Amendment: extend typed project data intentionally and test every external URL/protocol/rel contract.
- Schema migration can emit duplicate Person entities or retain `/about` canonicals. Amendment: assert entity count and homepage URL from rendered JSON-LD.

### Medium

- Fixed reference columns overflow at 320px. Amendment: content-driven breakpoints, `minmax(0,1fr)`, and automated overflow checks.
- New shadows may look muddy in dark mode. Amendment: theme-specific semantic shadow tokens and visual checks.
- Project image payloads can dominate LCP. Amendment: optimize once, set width/height, and lazy-load below-fold project media.
- Old tests/docs encode `/about` and `/projects` as mandatory. Amendment: update only claims intentionally changed; keep redirects covered separately.

## TDD Contract

1. Prove current baseline before changes.
2. Add failing token tests for panel radius and three light/dark depth tokens.
3. Add failing header tests for approved navigation and preserved shell behavior.
4. Add failing homepage profile/project/data/schema tests using real content and asset paths.
5. Add failing responsive/image/link tests at 320/768/1280px in both themes.
6. Add failing route-migration tests for absent Astro output and Cloudflare redirect rules.
7. Implement one coherent layer per checkpoint and run focused tests before broadening.
8. Finish with lint, check, unit, build, full Playwright, visual inspection, and code review.

## Success Metrics

- Updated homepage hierarchy clearly matches the approved reference.
- Four real projects and supplied media render without fabrication or destructive crop.
- Profile and Person schema remain authoritative after route consolidation.
- Removed routes preserve inbound traffic through permanent redirects.
- Both themes and all representative viewport widths remain coherent and overflow-free.
- No regression in search, theme, posts, filters, newsletter, SEO, or accessibility.

## Recommendations

1. Create `/ak:plan --deep --tdd` from this approved report.
2. Red-team and audit the plan against every acceptance criterion and current route contract.
3. Patch accepted findings before `/ak:cook --tdd`.
4. Use focused conventional checkpoint commits after each independently green part.

## Unresolved Questions

None.
