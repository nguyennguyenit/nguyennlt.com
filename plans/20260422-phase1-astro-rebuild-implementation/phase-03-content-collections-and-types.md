# Phase 03 — Content Collections & Types

## Context Links
- Research `astro-tailwind-setup.md` §3 (content collections + Zod)
- Brainstorm §4.3 (repo structure), §7.1 (pillar categories)

## Overview
- **Priority:** P1
- **Status:** ✅ done (2026-04-22)
- **Effort:** 3h
- **Brief:** Define Zod schema for `blog` collection matching Editorial Minimal metadata needs + pillar categorization. Produce 3 fixture posts (one per pillar) for later tests. Blocks: Phase 5 (schema-driven SEO) + Phase 7 (listing pages).

## Key Insights
- Astro 5 uses `src/content.config.ts` (not legacy `src/content/config.ts`) with `glob` loader.
- Category enum `AI | SEO | DigitalMarketing` locks pillar URLs `/ai`, `/seo`, `/digital-marketing` (NO `/blog/` prefix per V7 validation).
- `draft: boolean` gate excludes from build listings + sitemap.
- Typed `getCollection('blog')` autocomplete carries through to all pages.
- **Fixture file naming pitfall**: underscore-prefixed files (`_sample.md`) are silently EXCLUDED from `getCollection()` by Astro's glob loader. Use plain names (`sample-*.md`) for working fixtures.
- **Slug convention (V6)**: filename uses date prefix `YYYY-MM-DD-<slug>.md` for chronological file ordering in Obsidian/IDE. URL slug strips date prefix. Implemented via `slug` transform in collection config.

## Requirements
**Functional**
- `getCollection('blog')` returns entries with fully typed `data`.
- Schema fields: `title`, `description` (≤160), `pubDatetime`, `modDatetime?`, `category` enum, `tags[]`, `ogImage?`, `draft` default false, `featured` default false, `author` default `"Nguyễn NLT"`.
- 3 fixture posts in `src/content/blog/{ai,seo,digital-marketing}/` usable by tests.

**Non-functional**
- Invalid frontmatter fails `astro build` loudly.
- Schema file < 120 lines; self-documenting with `.describe()` on each field.

## Architecture
<!-- Updated: Validation Session 1 - date-prefix filenames + slug transform -->
```
src/
├── content.config.ts       (Zod schema + defineCollection + slug transform)
└── content/
    └── blog/
        ├── ai/2026-05-01-sample-ai-trends-2026.md           → URL: /ai/sample-ai-trends-2026
        ├── seo/2026-05-01-sample-technical-seo.md           → URL: /seo/sample-technical-seo
        └── digital-marketing/2026-05-01-sample-funnel-basics.md  → URL: /digital-marketing/sample-funnel-basics
tests/unit/content-schema.test.ts
tests/unit/slug-transform.test.ts
tests/fixtures/valid-frontmatter.md
tests/fixtures/invalid-frontmatter.md
```

## Related Code Files
**Create:** `src/content.config.ts`, 3 sample MD files, `tests/unit/content-schema.test.ts`, fixtures.
**Modify:** `tsconfig.json` only if path alias needed for `@content/*`.
**Delete:** none.

## Implementation Steps (TDD)

1. **Test first — `tests/unit/content-schema.test.ts`** (RED). Import the Zod schema directly (export it separately from `defineCollection` wrapper) and assert:
   - Valid object passes `.parse()`.
   - `description` length 161 throws.
   - `category: "crypto"` throws.
   - `draft` defaults to false; `author` defaults.
   ```ts
   import { blogSchema } from '@/content.config';
   import { describe, it, expect } from 'vitest';
   describe('blogSchema', () => {
     const valid = { title:'x', description:'y', pubDatetime:new Date('2026-04-22'), category:'AI' };
     it('parses valid', () => expect(blogSchema.parse(valid).draft).toBe(false));
     it('rejects long description', () =>
       expect(() => blogSchema.parse({...valid, description:'a'.repeat(161)})).toThrow());
     it('rejects bad category', () =>
       expect(() => blogSchema.parse({...valid, category:'crypto'})).toThrow());
   });
   ```
2. **Implement `src/content.config.ts`**:
   ```ts
   import { defineCollection, z } from 'astro:content';
   import { glob } from 'astro/loaders';

   export const blogSchema = z.object({
     title: z.string().min(1).max(120),
     description: z.string().max(160),
     pubDatetime: z.coerce.date(),
     modDatetime: z.coerce.date().optional(),
     category: z.enum(['AI','SEO','DigitalMarketing']),
     tags: z.array(z.string()).default([]),
     ogImage: z.string().optional(),
     draft: z.boolean().default(false),
     featured: z.boolean().default(false),
     author: z.string().default('Nguyễn NLT'),
     lang: z.enum(['vi', 'en']).default('vi'),
   });

   const blog = defineCollection({
     loader: glob({
       pattern: '**/*.{md,mdx}',
       base: './src/content/blog',
       // V6: strip YYYY-MM-DD- date prefix from filename to produce clean URL slug
       generateId: ({ entry }) => {
         const base = entry.replace(/\.(md|mdx)$/, '');
         return base.replace(/(^|\/)\d{4}-\d{2}-\d{2}-/, '$1');
       },
     }),
     schema: blogSchema,
   });

   export const collections = { blog };
   ```
   GREEN.
3. **Add `@astrojs/mdx`** (`pnpm astro add mdx`) so sample posts may contain MDX.
4. **Write 3 fixture posts** — minimal body, valid frontmatter, one per pillar. Filenames MUST use date prefix: `src/content/blog/ai/2026-05-01-sample-ai-trends-2026.md`, `src/content/blog/seo/2026-05-01-sample-technical-seo.md`, `src/content/blog/digital-marketing/2026-05-01-sample-funnel-basics.md`. Used by Phase 4/5/7 tests.
4b. **Test first — `tests/unit/slug-transform.test.ts`**: the `generateId` lambda (export it from `src/lib/slug.ts`) strips `YYYY-MM-DD-` prefix. Assert: `'ai/2026-05-01-post'` → `'ai/post'`; `'ai/post'` (no prefix) → `'ai/post'` (idempotent).
5. **Test first — build-level check**: `tests/unit/collection-load.test.ts` mocking `astro:content` is overkill; instead add a Node script `scripts/validate-content.mjs` that imports `getCollection` via a small Astro endpoint — OR simply rely on `astro check && astro build` in CI to catch invalid frontmatter. Document the invalid fixture path so Phase 10 CI can toggle a failure test.
6. **Category slug helper** — `src/lib/category.ts` (V7: returns URL PATH, not bare slug):
   ```ts
   export type Category = 'AI' | 'SEO' | 'DigitalMarketing';
   const CATEGORY_SLUG = {
     AI: 'ai',
     SEO: 'seo',
     DigitalMarketing: 'digital-marketing',
   } satisfies Record<Category, string>;
   export const categorySlug = (c: Category): string => CATEGORY_SLUG[c];
   export const categoryUrl = (c: Category): string => `/${CATEGORY_SLUG[c]}`;    // e.g., /ai
   export const postUrl = (c: Category, slug: string): string => `/${CATEGORY_SLUG[c]}/${slug}`;  // e.g., /ai/my-post
   export const CATEGORY_SLUGS_ARRAY = Object.values(CATEGORY_SLUG);  // ['ai','seo','digital-marketing'] — used by [category] getStaticPaths in Phase 7
   ```
   `satisfies` ensures exhaustive keys while preserving literal types.
   + unit tests (RED→GREEN) for `categoryUrl`, `postUrl`.
7. **Verify** `pnpm check && pnpm test && pnpm build`.

## Todo List
- [x] Red unit tests for schema parsing
- [x] Implement `blogSchema` + collection
- [x] `@astrojs/mdx` integration installed
- [x] 3 fixture posts (one per pillar)
- [x] `categorySlug` helper + test
- [x] `astro build` passes with fixtures

## Success Criteria
- `pnpm test` green.
- `pnpm build` compiles fixtures without schema errors.
- A deliberately broken fixture (kept in `tests/fixtures/invalid-frontmatter.md`, NOT in `src/content/blog/`) throws when parsed in a unit test.

## Risk Assessment
| Risk | L | I | Mitigation |
|---|---|---|---|
| Schema drift vs Obsidian templates | M | M | Provide Obsidian template snippet in README (Phase 10) |
| `glob` loader path typo | L | H | Covered by `astro build` smoke in CI |
| Future fields requiring migration | M | L | Use `.default()` for all new fields to keep old posts valid |

## Security Considerations
- `draft: true` posts must be excluded from sitemap + RSS + pagefind (enforced in Phase 5/6/7).
- No user-submitted content; all MD files are author-authored.

## Next Steps
- Unblocks Phase 4 (BlogLayout reads `CollectionEntry<'blog'>`, uses `entry.data.lang ?? 'vi'` for `<html lang>`), Phase 5 (schema composers take `data`), Phase 7 (listing filters by `category`/`draft`).

## Revision 1 (2026-04-22)
- **H6**: Fixture files renamed from `_sample-*.md` to `sample-*.md`. Underscore prefix caused silent exclusion from `getCollection()`.
- **L2**: Added optional `lang: 'vi' | 'en'` field (default `'vi'`) to blog Zod schema. BlogLayout reads it for `<html lang>`.
- **L3**: `categorySlug` now uses `satisfies Record<Category, string>` for exhaustiveness checking.

## Revision 2 (2026-04-22 validation session 1)
- **V6**: Fixture filenames adopt `YYYY-MM-DD-<slug>.md` convention. `generateId` in `glob` loader strips date prefix → clean URL slug. Added `slug-transform.test.ts`.
- **V7**: `src/lib/category.ts` exports `categoryUrl` (returns `/ai`, `/seo`, `/digital-marketing`) and `postUrl` (returns `/ai/<slug>`). NO `/blog/` prefix. Also exports `CATEGORY_SLUGS_ARRAY` for Phase 7 `[category]` `getStaticPaths`.
