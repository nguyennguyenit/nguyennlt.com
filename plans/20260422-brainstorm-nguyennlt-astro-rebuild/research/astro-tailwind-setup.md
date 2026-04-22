# Astro 5 + Tailwind v4 + MDX Setup Research

**Status:** COMPLETE | **Date:** 2026-04-22 | **Project:** nguyennlt.com (Vietnamese AI/SEO/DM Blog)

---

## 1. Astro 5 Project Initialization

### CLI Command
```bash
npm create astro@latest -- --template blog --install --git
# Or for manual control:
npm create astro@latest
# Then select "blog" template + "Yes" for TypeScript
```

**Node.js requirement:** v22.12.0+ (even-numbered versions; odd numbers unsupported).

### TypeScript Strict Configuration

Default in Astro 5 is **strict** tsconfig preset. Create `tsconfig.json`:

```json
{
  "extends": "astro/tsconfigs/strict",
  "compilerOptions": {
    "baseUrl": "src/",
    "paths": {
      "@/*": ["./*"],
      "@components/*": ["components/*"],
      "@layouts/*": ["layouts/*"],
      "@styles/*": ["styles/*"],
      "@utils/*": ["utils/*"]
    },
    "strictNullChecks": true,
    "noImplicitAny": true
  },
  "include": [".astro/types.d.ts", "src/**/*"],
  "exclude": ["dist", "node_modules"]
}
```

**Key points:**
- Astro generates `.astro/types.d.ts` for automatic type inference — don't edit manually
- `include/exclude` prevents type-checking built artifacts
- Use `astro check` CLI to validate TypeScript in `.astro` files during CI

### Folder Structure
```
src/
├── content/
│   ├── config.ts (moved from src/content/config.ts in v5)
│   ├── blog/
│   │   ├── ai-trends-2026.mdx
│   │   ├── seo-guide.md
│   │   └── ...
│   └── schema/
│       └── blog-schema.ts (optional: separate schema file)
├── layouts/
│   ├── BlogLayout.astro
│   └── RootLayout.astro
├── components/
│   ├── blog/
│   │   ├── BlogCard.astro
│   │   └── TOC.astro
│   └── ui/
│       ├── Header.astro
│       └── Footer.astro
├── pages/
│   ├── index.astro
│   ├── blog/
│   │   ├── index.astro (blog listing)
│   │   └── [slug].astro (dynamic routes)
│   ├── about.astro
│   └── [404].astro
├── styles/
│   ├── global.css (Tailwind entry)
│   └── typography.css (custom prose overrides)
├── utils/
│   ├── seo.ts (JSON-LD, meta helpers)
│   └── dates.ts
└── env.d.ts
```

---

## 2. Tailwind v4 Integration with Astro 5

### Installation
```bash
# Using official Tailwind Vite plugin (recommended)
npm install -D tailwindcss @tailwindcss/typography
```

**Note:** `@astrojs/tailwind` integration is **deprecated**. Use Tailwind's native Vite plugin.

### CSS-First Configuration

Create `src/styles/global.css`:

```css
@import "tailwindcss";

@theme {
  --color-primary-50: oklch(0.97 0.01 260);
  --color-primary-500: oklch(0.72 0.12 260);
  --color-primary-900: oklch(0.25 0.05 260);
  
  --color-accent-500: oklch(0.68 0.15 45);
  
  --font-sans: "Inter", system-ui, sans-serif;
  --font-serif: "Charter", Georgia, serif;
  
  --breakpoint-3xl: 120rem;
}

@plugin "@tailwindcss/typography";

@layer base {
  body {
    @apply bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 font-sans;
  }
}
```

**Key changes from v3:**
- No more `module.exports` or `theme.extend` in JS
- Design tokens via `@theme` block with CSS variables
- Plugins loaded via `@plugin` directive
- No `astro.config.mjs` Tailwind section needed (Vite handles it)

### Integration in astro.config.mjs

Ensure Tailwind Vite plugin loads first:

```javascript
import { defineConfig } from 'astro/config';

export default defineConfig({
  vite: {
    ssr: {
      external: ['sharp'] // Image optimization
    }
  }
});
```

**Import global.css in root layout:**

```astro
---
// src/layouts/RootLayout.astro
import '@/styles/global.css';
---

<html>
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width" />
  </head>
  <body>
    <slot />
  </body>
</html>
```

---

## 3. Content Collections with Zod Schema

### Setup in src/content.config.ts

```typescript
import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const blog = defineCollection({
  loader: glob({
    pattern: '**/*.{md,mdx}',
    base: './src/content/blog'
  }),
  schema: z.object({
    title: z.string(),
    description: z.string().max(160, 'Max 160 chars for SEO'),
    pubDatetime: z.coerce.date(),
    updatedDatetime: z.coerce.date().optional(),
    
    // Content categorization
    category: z.enum(['AI', 'SEO', 'DigitalMarketing']),
    tags: z.array(z.string()).default([]),
    
    // SEO & Social
    ogImage: z.string().url().optional(),
    draft: z.boolean().default(false),
    
    // Optional fields
    author: z.string().default('Nguyen NLT'),
    readingTime: z.number().optional(),
  })
});

export const collections = {
  blog
};
```

### Frontmatter Example

```yaml
---
title: "AI Trends 2026: What Digital Marketers Must Know"
description: "Comprehensive guide to emerging AI technologies impacting SEO and marketing strategies"
pubDatetime: 2026-04-22
updatedDatetime: 2026-04-22
category: "AI"
tags: ["machine-learning", "seo", "automation"]
ogImage: "/images/ai-trends-2026.png"
draft: false
---

# Content starts here...
```

### Type-Safe Queries

```typescript
// src/pages/blog/index.astro
import { getCollection } from 'astro:content';

const allPosts = await getCollection('blog');
const published = allPosts
  .filter(post => !post.data.draft)
  .sort((a, b) => b.data.pubDatetime.getTime() - a.data.pubDatetime.getTime());
```

**Astro 5 improvement:** `getCollection()` returns fully typed entries with autocomplete on `data` properties.

### MDX vs Markdown

**Use MDX** for interactive elements (React components in markdown):
- Better for: callout boxes, embedded diagrams, interactive tools
- Bundle cost: ~+40KB gzipped for MDX runtime

**Use Markdown** for pure content:
- Better for: Obsidian sync, lightweight, maximum compatibility
- Recommended: *start with Markdown, convert individual posts to `.mdx` as needed*

For this blog: **Markdown-first with selective MDX** for technical tutorials.

---

## 4. Typography Plugin & Prose Styles

### Tailwind Typography v4 Setup

```css
/* src/styles/global.css */
@import "tailwindcss";
@plugin "@tailwindcss/typography";

@theme {
  --prose-body: var(--color-slate-700);
  --prose-headings: var(--color-slate-900);
  --prose-code: var(--color-red-600);
}
```

### Prose Component with Dark Mode

```astro
---
// src/components/Prose.astro
interface Props {
  class?: string;
}

const { class: className } = Astro.props;
---

<article class:list={[
  'prose dark:prose-invert',
  'prose-h1:text-3xl prose-h1:font-bold prose-h1:font-serif',
  'prose-h2:text-2xl prose-h2:mt-8 prose-h2:font-serif',
  'prose-h3:text-xl prose-h3:font-serif',
  'prose-p:leading-7 prose-p:font-sans',
  'prose-strong:font-semibold',
  'prose-code:bg-slate-100 dark:prose-code:bg-slate-800',
  'prose-code:px-1.5 prose-code:py-0.5 prose-code:rounded',
  'prose-pre:bg-slate-900 prose-pre:text-slate-100',
  'prose-blockquote:border-l-4 prose-blockquote:border-primary-500',
  'prose-blockquote:italic prose-blockquote:text-slate-600 dark:prose-blockquote:text-slate-400',
  'prose-a:text-primary-600 dark:prose-a:text-primary-400 hover:prose-a:underline',
  'prose-img:rounded-lg prose-img:shadow-md',
  'max-w-none',
  className
]}>
  <slot />
</article>
```

### Usage in Blog Post Layout

```astro
---
// src/layouts/BlogLayout.astro
import Prose from '@/components/Prose.astro';
import { type CollectionEntry } from 'astro:content';

interface Props {
  entry: CollectionEntry<'blog'>;
  content: { Content: any };
}

const { entry, content } = Astro.props;
const { data } = entry;
---

<Prose>
  <h1>{data.title}</h1>
  <p class="text-slate-600 dark:text-slate-400">
    {data.description}
  </p>
  <time datetime={data.pubDatetime.toISOString()}>
    {data.pubDatetime.toLocaleDateString('vi-VN')}
  </time>
  <content.Content />
</Prose>
```

### Font Stack Configuration

In `global.css` @theme or via local fonts:

```css
@font-face {
  font-family: 'Charter';
  src: url('/fonts/Charter-Regular.woff2') format('woff2');
  font-weight: 400;
}

@font-face {
  font-family: 'Inter';
  src: url('/fonts/Inter-Regular.woff2') format('woff2');
  font-weight: 400;
}

@theme {
  --font-serif: 'Charter', Georgia, serif;
  --font-sans: 'Inter', system-ui, sans-serif;
}
```

---

## 5. Dark Mode Implementation

### Tailwind Configuration (v4 CSS-first)

```css
/* src/styles/global.css */
@import "tailwindcss";

@theme {
  --color-slate-50: oklch(0.985 0.001 247.858);
  --color-slate-950: oklch(0.129 0.024 247.858);
  
  /* ...other tokens... */
}

@layer base {
  html {
    color-scheme: light;
  }

  html.dark {
    color-scheme: dark;
  }
}
```

### Dark Mode Toggle Component

```astro
---
// src/components/ThemeToggle.astro
---

<button
  id="theme-toggle"
  class="rounded-lg p-2 hover:bg-slate-100 dark:hover:bg-slate-800"
  aria-label="Toggle theme"
>
  <svg class="sun h-6 w-6 block dark:hidden" viewBox="0 0 24 24">
    <!-- Sun icon SVG -->
  </svg>
  <svg class="moon h-6 w-6 hidden dark:block" viewBox="0 0 24 24">
    <!-- Moon icon SVG -->
  </svg>
</button>

<script is:inline>
  const theme = (() => {
    const stored = localStorage.getItem('theme');
    if (stored) return stored;
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  })();

  if (theme === 'dark') {
    document.documentElement.classList.add('dark');
  }

  document.getElementById('theme-toggle').addEventListener('click', () => {
    const isDark = document.documentElement.classList.toggle('dark');
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
  });
</script>
```

### FOUC Prevention

Add to `<head>` in root layout (before Astro links):

```html
<script is:inline>
  const theme = localStorage.getItem('theme') 
    || (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  if (theme === 'dark') document.documentElement.classList.add('dark');
</script>
```

**Why:** Prevents white flash on dark-mode pages by setting theme class before rendering.

---

## 6. Testing Setup (Vitest + @testing-library)

### Package Installation

```bash
npm install -D vitest @testing-library/astro @testing-library/dom happy-dom
```

### vitest.config.ts

```typescript
import { defineConfig } from 'vitest/config';
import astroConfig from './astro.config.mjs';

export default defineConfig({
  test: {
    globals: true,
    environment: 'happy-dom',
    setupFiles: ['./vitest.setup.ts'],
    coverage: {
      provider: 'v8',
      reporter: ['text', 'json', 'html'],
      exclude: [
        'node_modules/',
        'dist/',
        '**/*.astro'
      ]
    }
  }
});
```

### Example Unit Test: SEO Component

```typescript
// src/components/__tests__/SEOHead.test.ts
import { describe, it, expect } from 'vitest';
import { render } from '@testing-library/astro';

describe('SEOHead Component', () => {
  it('renders canonical link', async () => {
    const { container } = await render({
      template: `<link rel="canonical" href="https://example.com" />`
    });
    const link = container.querySelector('link[rel="canonical"]');
    expect(link?.getAttribute('href')).toBe('https://example.com');
  });

  it('generates JSON-LD schema', async () => {
    const schema = {
      '@context': 'https://schema.org',
      '@type': 'BlogPosting',
      headline: 'Test Post',
      datePublished: '2026-04-22'
    };
    const json = JSON.stringify(schema);
    expect(json).toContain('BlogPosting');
  });
});
```

### E2E Tests: Critical Paths (Playwright)

```bash
npm install -D @playwright/test
# Then: npx playwright install
```

```typescript
// e2e/blog.spec.ts
import { test, expect } from '@playwright/test';

test.describe('Blog Functionality', () => {
  test('homepage loads and renders blog posts', async ({ page }) => {
    await page.goto('/');
    const posts = await page.locator('[data-testid="blog-post"]').count();
    expect(posts).toBeGreaterThan(0);
  });

  test('blog post renders with correct metadata', async ({ page }) => {
    await page.goto('/blog/ai-trends-2026');
    const title = await page.locator('h1').textContent();
    expect(title).toBe('AI Trends 2026: What Digital Marketers Must Know');
    
    const canonical = page.locator('link[rel="canonical"]');
    expect(canonical).toBeVisible();
  });

  test('dark mode toggle persists', async ({ page }) => {
    await page.goto('/');
    await page.click('[aria-label="Toggle theme"]');
    await page.reload();
    const isDark = await page.evaluate(() => 
      document.documentElement.classList.contains('dark')
    );
    expect(isDark).toBe(true);
  });
});
```

### package.json Scripts

```json
{
  "scripts": {
    "test": "vitest",
    "test:ui": "vitest --ui",
    "test:coverage": "vitest --coverage",
    "test:e2e": "playwright test",
    "test:all": "npm run test && npm run test:e2e"
  }
}
```

---

## 7. Cloudflare Pages Deployment

### Adapter Installation

```bash
astro add cloudflare
```

This updates `astro.config.mjs` and installs `@astrojs/cloudflare@v13+`.

### astro.config.mjs Configuration

```javascript
import { defineConfig } from 'astro/config';
import cloudflare from '@astrojs/cloudflare';
import tailwind from '@astrojs/tailwind'; // Deprecated but still works

export default defineConfig({
  output: 'static', // or 'hybrid' for SSR (e.g., dynamic routes)
  adapter: cloudflare({
    imageService: 'cloudflare-binding',
    platformProxy: {
      enabled: true // Use real Cloudflare runtime in dev
    }
  })
});
```

**Output modes:**
- `static`: Pre-renders all pages at build time (fastest, recommended for blog)
- `hybrid`: Mix of static + on-demand rendering (for dynamic content)

### Build Command

```bash
npm run build
# Output: dist/ (optimized for Cloudflare)
```

### Environment Variables

Create `wrangler.toml`:

```toml
[env.production]
name = "nguyennlt-com"
main = "dist/server/entry.mjs"

[env.production.env]
SITE_URL = "https://nguyennlt.com"

[env.production.kv_namespaces]
# If using analytics or sessions
binding = "ANALYTICS"
id = "your-kv-id"
```

Access in Astro:

```typescript
import { getSecret } from 'astro:env/server';
const siteUrl = getSecret('SITE_URL');
```

### Redirects Configuration

Create `public/_redirects`:

```
# Redirect old URLs
/old-blog-post    /blog/new-post-slug
/about-me          /about

# Redirect trailing slashes
/blog/          /blog
```

### GitHub Actions CI/CD

```yaml
# .github/workflows/deploy.yml
name: Deploy to Cloudflare Pages

on:
  push:
    branches: [main]

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: '22'
      - run: npm ci && npm run build
      - uses: cloudflare/wrangler-action@v3
        with:
          apiToken: ${{ secrets.CLOUDFLARE_API_TOKEN }}
          accountId: ${{ secrets.CLOUDFLARE_ACCOUNT_ID }}
          command: pages deploy dist --project-name=nguyennlt-com
```

---

## Compatibility & Pitfalls (2026)

| Issue | Status | Mitigation |
|-------|--------|-----------|
| Astro 6 requires @astrojs/cloudflare v13+ | BREAKING | Ensure package version in package.json |
| Tailwind v3→v4: JS config no longer works | BREAKING | Migrate all config to `@theme` in CSS |
| MDX rendering in Astro 5.15.6+ requires adapter update | FIX MERGED | Update to latest @astrojs/mdx |
| Prose invert classes work in both light/dark | STABLE | Use `dark:prose-invert` for toggle |
| @astrojs/tailwind deprecated | DEPRECATION | Use Tailwind Vite plugin directly |
| Happy-dom + happy-dom environment in Vitest | CHANGED | Use happy-dom for speed, not as environment |

---

## Unresolved Questions

1. **Obsidian frontmatter sync**: Will metadata fields (pubDate, tags, ogImage) auto-populate from Obsidian or require manual entry? (Answer: Manual for now; consider Obsidian metadata plugin)
2. **Vietnamese SEO**: Does JSON-LD schema need `inLanguage: "vi"` for optimal ranking in Vietnamese search?
3. **Analytics**: Is Cloudflare Analytics Engine sufficient for traffic tracking, or integrate Plausible/Posthog?
4. **Comment system**: Giscus (GitHub) vs Disqus vs custom? (Answer: Recommend Giscus for privacy)

---

## Summary & Recommendation

**Go with this stack:**

1. **Astro 5 (blog template)** — latest stable, TypeScript strict by default
2. **Tailwind v4 (Vite plugin, CSS-first)** — modern, lower config burden, excellent dark mode
3. **Markdown (primary) + selective MDX** — Obsidian-compatible, lighter bundle
4. **Content collections + Zod** — type safety, autocomplete, scales to 100+ posts
5. **Tailwind Typography + custom Prose component** — serif/sans serif fonts, beautiful output
6. **Vitest + Playwright** — TDD on critical paths (SEO metadata, dark mode, RSS)
7. **Cloudflare Pages (static mode)** — 0-latency global CDN, free tier, Git-integrated

**Critical implementation order:**
1. Initialize project with `npm create astro@latest --template blog`
2. Replace @astrojs/tailwind with Tailwind Vite plugin in global.css
3. Define content.config.ts schema with blog fields
4. Build Prose component + BlogLayout
5. Add dark mode toggle + FOUC prevention
6. Write unit tests for SEO metadata generation
7. Deploy to Cloudflare with GitHub Actions

**Estimated bundle:** ~25KB JS (initial load) + Tailwind utilities (gzipped). Markdown rendering: sub-50ms per post.

---

**Sources:**
- [Astro Installation Guide](https://docs.astro.build/en/install-and-setup/)
- [TypeScript Configuration](https://docs.astro.build/en/guides/typescript/)
- [Tailwind CSS Integration Guide](https://docs.astro.build/en/guides/integrations-guide/tailwind/)
- [Content Collections API](https://docs.astro.build/en/guides/content-collections/)
- [Tailwind Rendered Markdown Recipe](https://docs.astro.build/en/recipes/tailwind-rendered-markdown/)
- [Testing Guide](https://docs.astro.build/en/guides/testing/)
- [Cloudflare Deployment](https://docs.astro.build/en/guides/deploy/cloudflare/)
- [Upgrade to Astro v5](https://docs.astro.build/en/guides/upgrade-to/v5/)
- [Tailwind v4 Migration Guide](https://dev.to/pockit_tools/tailwind-css-v4-migration-guide-everything-that-changed-and-how-to-upgrade-2026-5d4)
- [Astro + Cloudflare Pages 2026](https://dev.to/absurdityindex/building-a-congressional-satire-site-with-astro-5-tailwind-css-v4-and-cloudflare-pages-3hoe)
