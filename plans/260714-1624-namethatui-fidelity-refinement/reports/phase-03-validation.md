# Phase 3 Validation

Date: 2026-07-14

## Red Evidence

- Project unit tests: 4 intended failures, 4 passes before implementation.
- Failures proved absent categories, missing closed-category validation, and the protocol-relative URL refinement throwing instead of returning a `url` issue.
- Focused homepage/cross-browser run: 2 intended failures, 34 passes before the card change.
- Failures proved absent category UI and the old two-link anatomy.

## Green Evidence

- Focused project/schema/assets unit gate: 22/22 passed.
- Focused homepage/responsive/design/cross-browser Chromium gate: 43/43 passed before the 640px addition; independent final rerun: 44/44 passed.
- Production visual-evidence suite: 6/6 passed and produced 12 reviewed PNG artifacts.
- 640px reflow proxy: 1/1 passed.
- Full Vitest: 20 files, 118/118 tests passed.
- Astro check: 0 errors, 0 warnings, 10 pre-existing deprecation hints.
- Production build: 19 pages plus Pagefind/sitemap/LLM outputs generated.
- Full production-preview Playwright: 107 passed, 22 production-only smoke tests skipped by their existing environment guard; configured WebKit passed.
- ESLint, targeted Prettier, and `git diff --check`: passed.

The first full-E2E command used `pnpm test:e2e -- --config=...`; pnpm forwarded the separator as a filename and Playwright found no tests. The corrected `pnpm test:e2e --config=...` command ran the complete 129-test selection.

## Scope and Contract Review

- Categories are closed to `AI/ML | MCP`; YAML order remains GoClaw, MultiClaude, Sapo MCP, Pancake MCP.
- The HTTPS refinement now returns a normal validation failure for malformed/protocol-relative input, and negative tests assert the `url` issue path.
- Each card has one descriptive external CTA, one referral parameter, `target="_blank"`, `noopener`, a non-interactive 19px heading, 26px inset, and a 240px contained media frame.
- Cards stack at 320/640 and use a 44/56 split from 768px; six-cell internal-bound tests cover media/content/images/tags/links.
- Image metadata, alt text, lazy/async behavior, real destinations, and content remain authoritative.
- No dependency, runtime fetch, remote font, fake content, or test-only route was added.

## Visual Review

The initial dev-server captures were rejected because Astro's development toolbar appeared over the project section. All committed artifacts were recaptured from a fresh production preview. Desktop light/dark and mobile light/dark were inspected directly; tablet captures and desktop header/profile/project clips complete the evidence set. See [visual verification](./visual-verification.md).
