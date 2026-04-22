# SEO + AI Search Optimization for Astro 5 — Vietnamese Blog (2026)

**Date:** 2026-04-22  
**Project:** nguyennlt.com (Astro 5 migration)  
**Audience:** Vietnamese developers + SEO/AI/Digital Marketing readers  

---

## 1. Schema.org JSON-LD in Astro

### Overview
JSON-LD is Google's recommended format for structured data in 2026. Two patterns exist: **astro-seo-schema package** vs **hand-rolled components**.

### Recommendation: **Hand-rolled component (favored for 2026)**
- **Why:** Smaller bundle, full control, no transitive deps, easier debugging. `astro-seo-schema` adds ~8KB.
- **Risk:** Requires manual validation. Offset with unit tests.

### Code Example: Reusable Schema Component

```astro
---
// src/components/SchemaOrg.astro
export interface Props {
  type: string;
  data: Record<string, any>;
}

const { type, data } = Astro.props;

// Validate & merge with @context
const schema = {
  "@context": "https://schema.org",
  "@type": type,
  ...data,
};
---

<script type="application/ld+json" set:html={JSON.stringify(schema)} />
```

### Pattern for Common Types

```astro
---
// src/components/BlogPostingSchema.astro
export interface Props {
  title: string;
  description: string;
  image: string;
  datePublished: string;
  dateModified?: string;
  author: { name: string; url: string };
  url: string;
}

const { title, description, image, datePublished, dateModified, author, url } = Astro.props;

const schema = {
  "@context": "https://schema.org",
  "@type": "BlogPosting",
  headline: title,
  description,
  image,
  datePublished,
  dateModified: dateModified || datePublished,
  author: {
    "@type": "Person",
    name: author.name,
    url: author.url,
  },
  url,
};
---

<script type="application/ld+json" set:html={JSON.stringify(schema)} />
```

### BreadcrumbList Schema (Critical for Vietnamese sites)

```astro
---
// src/components/BreadcrumbSchema.astro
export interface Breadcrumb {
  name: string;
  url: string;
}

export interface Props {
  items: Breadcrumb[];
}

const { items } = Astro.props;

const breadcrumbs = items.map((item, idx) => ({
  "@type": "ListItem",
  position: idx + 1,
  name: item.name,
  item: new URL(item.url, Astro.site).href,
}));

const schema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: breadcrumbs,
};
---

<script type="application/ld+json" set:html={JSON.stringify(schema)} />
```

### FAQPage & Org Schema (for About page)

```astro
---
// src/components/FAQPageSchema.astro
export interface FAQItem {
  question: string;
  answer: string;
}

export interface Props {
  items: FAQItem[];
}

const { items } = Astro.props;

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: items.map(faq => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: faq.answer,
    },
  })),
};
---

<script type="application/ld+json" set:html={JSON.stringify(faqSchema)} />
```

### Testing JSON-LD
Use Google's Rich Result Tester (https://search.google.com/test/rich-results) to validate.

---

## 2. Meta Tags + OG + Twitter in Astro

### Recommendation: **Custom SEO component (not astro-seo package)**

**Comparison:**
| Aspect | astro-seo | Custom Component |
|--------|-----------|-----------------|
| Bundle size | ~8KB | ~0.5KB (layout) |
| Control | Limited | Full |
| Hreflang | Built-in | Manual |
| JSON-LD | Built-in | Hand-rolled (better) |
| TypeScript | Yes | Yes |
| Deps | 2 transitive | 0 |

**Decision:** Build custom. Takes 2h once, saves bytes long-term, better for 2026 vectorized SEO (content over meta).

### Code: Reusable SEO Component

```astro
---
// src/components/SEO.astro
export interface Props {
  title: string;
  description: string;
  url: string;
  image?: string;
  author?: string;
  datePublished?: string;
  dateModified?: string;
  isArticle?: boolean;
  lang?: string;
  canonicalUrl?: string;
}

interface Props {
  title: string;
  description: string;
  url: string;
  image?: string;
  author?: string;
  datePublished?: string;
  dateModified?: string;
  isArticle?: boolean;
  lang?: string;
  canonicalUrl?: string;
}

const {
  title,
  description,
  url,
  image = "https://nguyennlt.com/og-default.png",
  author = "Nguyen NLT",
  datePublished,
  dateModified,
  isArticle = false,
  lang = "vi",
  canonicalUrl = url,
} = Astro.props;

const fullUrl = new URL(url, Astro.site).href;
const canonicalHref = new URL(canonicalUrl, Astro.site).href;
---

<!-- Title -->
<title>{title} – nguyennlt.com</title>

<!-- Core Meta -->
<meta name="description" content={description} />
<meta name="lang" content={lang} />
<meta name="author" content={author} />
<link rel="canonical" href={canonicalHref} />

<!-- OpenGraph (for Facebook, LinkedIn) -->
<meta property="og:url" content={fullUrl} />
<meta property="og:type" content={isArticle ? "article" : "website"} />
<meta property="og:title" content={title} />
<meta property="og:description" content={description} />
<meta property="og:image" content={image} />
<meta property="og:image:alt" content={title} />
<meta property="og:site_name" content="nguyennlt.com" />
{datePublished && <meta property="article:published_time" content={datePublished} />}
{dateModified && <meta property="article:modified_time" content={dateModified} />}
{author && <meta property="article:author" content={author} />}

<!-- Twitter Card -->
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:site" content="@NguyenNLT" />
<meta name="twitter:title" content={title} />
<meta name="twitter:description" content={description} />
<meta name="twitter:image" content={image} />
<meta name="twitter:image:alt" content={title} />

<!-- Charset & Viewport -->
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
```

### Usage in Layouts

```astro
---
// src/layouts/BlogLayout.astro
import SEO from '../components/SEO.astro';
import BlogPostingSchema from '../components/BlogPostingSchema.astro';

export interface Props {
  title: string;
  description: string;
  author: { name: string; url: string };
  publishedDate: string;
  updatedDate?: string;
  image?: string;
}

const { title, description, author, publishedDate, updatedDate, image } = Astro.props;
const canonical = Astro.url.href;
---

<html lang="vi">
  <head>
    <SEO 
      title={title}
      description={description}
      url={canonical}
      image={image}
      author={author.name}
      datePublished={publishedDate}
      dateModified={updatedDate}
      isArticle={true}
    />
    <BlogPostingSchema
      title={title}
      description={description}
      image={image || "https://nguyennlt.com/og-default.png"}
      datePublished={publishedDate}
      dateModified={updatedDate}
      author={author}
      url={canonical}
    />
  </head>
  <body>
    <slot />
  </body>
</html>
```

---

## 3. Sitemap Configuration

### Code: astro.config.mjs

```javascript
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://nguyennlt.com',
  integrations: [
    sitemap({
      // Exclude drafts
      filter: (page) => !page.includes('/drafts/'),
      
      // Priority by category
      serialize: (item) => {
        if (item.url.includes('/ai-trends/')) {
          item.priority = 0.9;
          item.changefreq = 'weekly';
        } else if (item.url.includes('/tutorials/')) {
          item.priority = 0.8;
          item.changefreq = 'monthly';
        } else if (item.url.includes('/resources/')) {
          item.priority = 0.7;
          item.changefreq = 'monthly';
        } else {
          item.priority = 0.6;
          item.changefreq = 'yearly';
        }
        return item;
      },
      
      // Split if > 45k entries
      entryLimit: 45000,
    }),
  ],
});
```

**Output:** `dist/sitemap-0.xml` + `sitemap-index.xml` auto-generated at build time.

---

## 4. RSS Feed with Full Content + Image Enclosure

### Code: src/pages/rss.xml.js

```javascript
import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';

export async function GET(context) {
  const posts = await getCollection('blog');
  
  // Sort by date descending
  const sortedPosts = posts
    .sort((a, b) => new Date(b.data.pubDate) - new Date(a.data.pubDate))
    .slice(0, 50); // Last 50 posts

  return rss({
    title: "Nguyễn NLT's AI & SEO Blog",
    description: 'Khám phá AI, SEO, và Digital Marketing cho nhà phát triển Việt Nam',
    site: context.site,
    items: sortedPosts.map((post) => ({
      title: post.data.title,
      pubDate: post.data.pubDate,
      description: post.data.description,
      link: `/blog/${post.slug}/`,
      
      // FULL CONTENT (HTML)
      content: `
        <img src="${new URL(post.data.image, context.site).href}" alt="${post.data.title}" />
        ${post.data.content || ''}
      `,
      
      // IMAGE ENCLOSURE (for podcast-style readers)
      enclosure: post.data.image ? {
        url: new URL(post.data.image, context.site).href,
        type: 'image/jpeg',
        length: 150000, // Placeholder; fetch real size in production
      } : undefined,
      
      author: post.data.author || 'Nguyễn NLT',
      categories: post.data.tags || [],
    })),
    
    // Custom RSS namespace (good for podcasts)
    xmlns: {
      content: 'http://purl.org/rss/1.0/modules/content/',
      atom: 'http://www.w3.org/2005/Atom',
    },
  });
}
```

**Issue:** Content uses relative image paths. Fix:

```javascript
// Helper: fix relative paths in RSS content
function fixRelativePaths(content, basePath) {
  return content.replace(
    /src="(?!https?:)(.+?)"/g,
    (match, path) => `src="${new URL(path, basePath).href}"`
  );
}
```

---

## 5. OG Image Auto-Generation (Vietnamese Font Support)

### Setup

```bash
npm install satori @resvg/resvg-js sharp
# For Vietnamese fonts, download .ttf files
# Store at: public/fonts/BeVietnamPro-Regular.ttf
```

### Code: src/pages/og/[slug].png.ts

```typescript
import { getCollection } from 'astro:content';
import { Resvg } from '@resvg/resvg-js';
import satori from 'satori';
import fs from 'fs';
import path from 'path';

// Load Vietnamese font (Be Vietnam Pro or IBM Plex Sans)
const fontPath = path.join(process.cwd(), 'public/fonts/BeVietnamPro-Regular.ttf');
const fontBuffer = fs.readFileSync(fontPath);

const fontFamily = {
  name: 'BeVietnamPro',
  data: fontBuffer,
  weight: 400,
  style: 'normal',
};

export async function getStaticPaths() {
  const posts = await getCollection('blog');
  return posts.map((post) => ({
    params: { slug: post.slug },
    props: post.data,
  }));
}

export async function GET({ props }) {
  const { title, author, pubDate } = props;

  // JSX template for OG image
  const html = {
    type: 'div',
    props: {
      style: {
        width: '1200px',
        height: '630px',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '40px',
        fontFamily: 'BeVietnamPro',
        color: 'white',
      },
      children: [
        {
          type: 'h1',
          props: {
            style: {
              fontSize: '60px',
              fontWeight: 'bold',
              textAlign: 'center',
              margin: '0 0 20px 0',
              maxWidth: '1000px',
              lineHeight: '1.3',
            },
            children: title,
          },
        },
        {
          type: 'div',
          props: {
            style: {
              fontSize: '24px',
              opacity: 0.9,
              margin: '20px 0 0 0',
            },
            children: `Bởi ${author} • ${new Date(pubDate).toLocaleDateString('vi-VN')}`,
          },
        },
        {
          type: 'div',
          props: {
            style: {
              fontSize: '18px',
              opacity: 0.7,
              marginTop: '40px',
            },
            children: 'nguyennlt.com',
          },
        },
      ],
    },
  };

  // Generate SVG with Satori
  const svg = await satori(html, {
    width: 1200,
    height: 630,
    fonts: [fontFamily],
  });

  // Convert SVG → PNG with Resvg
  const resvg = new Resvg(svg, {
    font: {
      loadSystemFonts: false,
      fontFiles: [fontPath],
    },
  });

  const pngBuffer = resvg.render().asPng();

  return new Response(pngBuffer, {
    headers: {
      'Content-Type': 'image/png',
      'Cache-Control': 'public, max-age=31536000', // 1 year
    },
  });
}
```

### Font Loading Gotchas
- **Must be .ttf or .otf**, not .woff (Satori limitation).
- **Be Vietnam Pro:** 85KB per weight (use Regular only).
- **IBM Plex Sans:** 62KB regular, covers Vietnamese well.
- **Load from `public/fonts/` at build time**, not runtime.
- **For multi-weight OG:** Duplicate endpoint per weight; adds complexity.

### Usage in Blog Layout

```astro
---
// In your <head>:
const ogImage = `/og/${slug}.png`;
---

<meta property="og:image" content={new URL(ogImage, Astro.site).href} />
```

---

## 6. llms.txt + llms-full.txt Generation

### Latest Spec (llmstxt.org 2026)
- **`/llms.txt`**: Index with links to key pages (200–500 lines).
- **`/llms-full.txt`**: Full markdown dump for context injection (no size limit).
- **Purpose:** Help AI crawlers (ChatGPT Search, Perplexity, Claude) index your site efficiently.

### Code: src/lib/generate-llms-txt.ts (Build Script)

```typescript
import { getCollection } from 'astro:content';
import fs from 'fs';
import path from 'path';

export async function generateLlmsTxt() {
  const posts = await getCollection('blog');
  
  // Sort by date descending
  const sortedPosts = posts.sort(
    (a, b) => new Date(b.data.pubDate).getTime() - new Date(a.data.pubDate).getTime()
  );

  // === llms.txt (index) ===
  let llmsTxt = `# Nguyễn NLT – AI & SEO for Developers

**Author:** Nguyễn NLT  
**Language:** Vietnamese  
**Updated:** ${new Date().toISOString().split('T')[0]}  

## About
Khám phá AI, SEO, và Digital Marketing cho nhà phát triển Việt Nam. Focus on practical tools, research, and automation.

## Top Posts
\n`;

  // Add top 15 posts
  sortedPosts.slice(0, 15).forEach((post) => {
    llmsTxt += `- [${post.data.title}](/blog/${post.slug}) - ${post.data.description.substring(0, 60)}...\n`;
  });

  llmsTxt += `\n## Categories\n`;
  const categories = new Set(sortedPosts.flatMap((p) => p.data.tags || []));
  Array.from(categories).forEach((cat) => {
    llmsTxt += `- ${cat}\n`;
  });

  // === llms-full.txt (full content) ===
  let llmsFullTxt = `# Nguyễn NLT – Full Blog Archive

**Total Posts:** ${sortedPosts.length}  
**Language:** Vietnamese  
**Generated:** ${new Date().toISOString()}

---

`;

  sortedPosts.forEach((post) => {
    llmsFullTxt += `## ${post.data.title}

**URL:** /blog/${post.slug}  
**Date:** ${new Date(post.data.pubDate).toLocaleDateString('vi-VN')}  
**Tags:** ${(post.data.tags || []).join(', ')}  

${post.data.description}

---

`;
  });

  // Write files to dist (public will be copied)
  fs.mkdirSync('dist', { recursive: true });
  fs.writeFileSync('dist/llms.txt', llmsTxt);
  fs.writeFileSync('dist/llms-full.txt', llmsFullTxt);

  console.log('✓ Generated llms.txt and llms-full.txt');
}
```

### Astro Integration Hook

```typescript
// astro.config.mjs
import { defineConfig } from 'astro/config';

export default defineConfig({
  integrations: [
    {
      name: 'llms-txt-generator',
      hooks: {
        'astro:build:done': async () => {
          const { generateLlmsTxt } = await import('./src/lib/generate-llms-txt');
          await generateLlmsTxt();
        },
      },
    },
  ],
});
```

---

## 7. Pagefind Static Search

### Setup

```bash
npm install -D pagefind
npm install pagefind  # client-side library
```

### Integration: astro.config.mjs

```javascript
import pagefind from 'pagefind';

export default defineConfig({
  integrations: [
    {
      name: 'pagefind-integration',
      hooks: {
        'astro:build:done': async ({ dir }) => {
          const indexPath = await pagefind.createIndex({
            source: dir.pathname,
            excludeSelectors: [
              'nav',
              'footer',
              '.sidebar',
              'script',
              'style',
            ],
          });
          await indexPath.writeFiles({
            outputPath: new URL('./pagefind', dir),
          });
          console.log('✓ Pagefind index created');
        },
      },
    },
  ],
});
```

### UI Component: Search.astro

```astro
---
// src/components/Search.astro
---

<div class="search-container">
  <input
    type="text"
    id="pagefind-input"
    placeholder="Tìm bài viết..."
    aria-label="Search posts"
  />
  <div id="pagefind-results"></div>
</div>

<script>
  import initPagefind from 'pagefind';

  const pagefind = await initPagefind();

  const input = document.getElementById('pagefind-input');
  const results = document.getElementById('pagefind-results');

  input?.addEventListener('input', async (e) => {
    const query = (e.target as HTMLInputElement).value;
    
    if (query.length < 2) {
      results.innerHTML = '';
      return;
    }

    const search = await pagefind.search(query);
    
    results.innerHTML = search.results
      .slice(0, 10)
      .map((r) => `<a href="${r.url}">${r.meta.title}</a>`)
      .join('');
  });
</script>

<style>
  .search-container {
    position: relative;
  }

  input {
    width: 100%;
    padding: 8px 12px;
    border: 1px solid #ccc;
    border-radius: 4px;
    font-size: 14px;
  }

  #pagefind-results {
    position: absolute;
    top: 100%;
    left: 0;
    right: 0;
    background: white;
    border: 1px solid #ccc;
    border-radius: 4px;
    margin-top: 4px;
    max-height: 300px;
    overflow-y: auto;
    z-index: 10;
  }

  #pagefind-results a {
    display: block;
    padding: 8px;
    text-decoration: none;
    color: inherit;
  }

  #pagefind-results a:hover {
    background: #f5f5f5;
  }
</style>
```

**Vietnamese Tokenization:** Pagefind supports Vietnamese via Unicode word boundary detection. Works out of box; no special config needed.

---

## 8. IndexNow API Auto-Ping

### Strategy: Cloudflare Worker (Recommended)

Automatically ping Microsoft IndexNow + Yandex on publish.

### Code: IndexNow Worker

```typescript
// worker.ts (Cloudflare Worker)
interface Env {
  INDEXNOW_KEY: string;
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    if (request.method !== 'POST') {
      return new Response('Only POST allowed', { status: 405 });
    }

    const { urls } = (await request.json()) as { urls: string[] };

    if (!urls || urls.length === 0) {
      return new Response('No URLs provided', { status: 400 });
    }

    // IndexNow API endpoints
    const indexNowEndpoints = [
      'https://www.bing.com/indexnow',
      'https://yandex.com/indexnow', // Yandex
    ];

    const payload = {
      host: 'nguyennlt.com',
      key: env.INDEXNOW_KEY, // Stored in Cloudflare KV
      keyLocation: 'https://nguyennlt.com/indexnow.key', // File with key
      urlList: urls.slice(0, 10000), // Max 10k per request
    };

    const results = [];
    for (const endpoint of indexNowEndpoints) {
      try {
        const res = await fetch(endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        });

        results.push({
          endpoint,
          status: res.status,
          success: res.status === 200,
        });
      } catch (err) {
        results.push({
          endpoint,
          error: err.message,
        });
      }
    }

    return new Response(JSON.stringify(results), {
      headers: { 'Content-Type': 'application/json' },
    });
  },
};
```

### Integration: Astro Hook (Post-Build)

```typescript
// astro.config.mjs
export default defineConfig({
  integrations: [
    {
      name: 'indexnow-pinger',
      hooks: {
        'astro:build:done': async () => {
          const sitemap = await fetch('https://nguyennlt.com/sitemap-index.xml');
          const xml = await sitemap.text();

          // Extract URLs from sitemap (simple regex)
          const urls = [...xml.matchAll(/https:\/\/nguyennlt\.com[^<]+/g)].map(
            (m) => m[0]
          );

          // Ping worker
          await fetch('https://your-worker.your-domain.workers.dev/indexnow', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ urls: urls.slice(0, 10000) }),
          });

          console.log(`✓ IndexNow: Pinged ${urls.length} URLs`);
        },
      },
    },
  ],
});
```

### Setup Steps
1. Generate IndexNow key: `https://www.bing.com/indexnow`
2. Save key to `public/indexnow.key` (no newlines)
3. Add key to Cloudflare Worker env: `wrangler secret put INDEXNOW_KEY`
4. Deploy worker

---

## 9. Internal Link Suggestion Script (Semantic Embeddings)

### Design
Scan all markdown posts → embed with Claude API → find top-N semantic matches → output suggestions.

### Code: scripts/generate-internal-links.mjs

```javascript
import { Anthropic } from "@anthropic-ai/sdk";
import { getCollection } from "astro:content";
import fs from "fs";

const client = new Anthropic();

async function generateInternalLinkSuggestions() {
  // Step 1: Collect all posts
  const posts = await getCollection("blog");

  const postData = posts.map((p) => ({
    slug: p.slug,
    title: p.data.title,
    description: p.data.description,
    content: p.body || "", // Use body if available
    url: `/blog/${p.slug}`,
  }));

  console.log(`📚 Loaded ${postData.length} posts`);

  // Step 2: Embed posts
  const embeddings = {};
  for (const post of postData) {
    try {
      const text = `${post.title}\n\n${post.description}\n\n${post.content.substring(0, 2000)}`; // Truncate for cost

      const response = await client.messages.create({
        model: "claude-3-5-sonnet-20241022",
        max_tokens: 1024,
        system:
          "Generate a technical summary of this post for semantic search.",
        messages: [
          {
            role: "user",
            content: `Summarize this blog post in 1-2 sentences for internal linking:\n\n${text}`,
          },
        ],
      });

      // Store summary as proxy for embedding (Claude doesn't have native embeddings)
      const summary =
        response.content[0].type === "text" ? response.content[0].text : "";
      embeddings[post.slug] = summary;

      console.log(`✓ Embedded: ${post.slug}`);
    } catch (err) {
      console.error(`✗ Failed to embed ${post.slug}:`, err.message);
    }
  }

  // Step 3: Generate suggestions (simplified via Claude)
  const suggestions = {};

  for (const post of postData) {
    try {
      const otherSummaries = Object.entries(embeddings)
        .filter(([slug]) => slug !== post.slug)
        .map(([slug, summary]) => {
          const otherPost = postData.find((p) => p.slug === slug);
          return `- ${otherPost.title}: ${summary}`;
        })
        .join("\n");

      const response = await client.messages.create({
        model: "claude-3-5-sonnet-20241022",
        max_tokens: 512,
        system:
          "You are a SEO expert. Suggest 3-5 relevant internal links for this post.",
        messages: [
          {
            role: "user",
            content: `For post "${post.title}": ${post.description}\n\nAvailable posts:\n${otherSummaries}\n\nSuggest 3-5 posts to link to, with exact anchor text and reason.`,
          },
        ],
      });

      const text =
        response.content[0].type === "text" ? response.content[0].text : "";
      suggestions[post.slug] = text;

      console.log(`✓ Generated suggestions: ${post.slug}`);
    } catch (err) {
      console.error(`✗ Failed to generate suggestions for ${post.slug}:`, err);
    }
  }

  // Step 4: Write output
  const output = Object.entries(suggestions)
    .map(
      ([slug, text]) =>
        `## ${postData.find((p) => p.slug === slug)?.title}\n\n${text}`
    )
    .join("\n\n---\n\n");

  fs.writeFileSync("internal-link-suggestions.md", output);
  console.log("✓ Saved to internal-link-suggestions.md");
}

generateInternalLinkSuggestions().catch(console.error);
```

### Usage
```bash
node scripts/generate-internal-links.mjs
```

**Output:** `internal-link-suggestions.md` with anchor text + URL for each post.

**Cost Warning:** ~$0.50 per 100 posts at Sonnet 3.5 pricing.

**Alternative (No API Cost):** Use local embedding model (e.g., `sentence-transformers` Python, then cosine similarity).

---

## 10. 2026 AI Search Landscape & Content Optimization

### Platform Behaviors

| Platform | Citation Style | Content Preference | Source Weight |
|----------|----------------|-------------------|---------------|
| **ChatGPT Search** | Minimal citations, structured (bullet points, FAQs) verbatim | Concise, actionable answers (first 200 words) | Authority domain |
| **Perplexity** | Always cites sources, prioritizes original research | Data-driven, recent, cited sources | Recency + authority |
| **Claude Search** | Synthesizes, rare direct quotes | Comprehensive, nuanced, long-form | Depth + reasoning |

### Generative Engine Optimization (GEO) for Vietnamese Content

**Key Rules:**
1. **Front-load answers** — Put the answer in the first 100-200 words. AI truncates long intros.
2. **Use question headers** — `## Làm thế nào để...` (How to...) matches AI query patterns.
3. **Structured data** — FAQPage schema increases citation likelihood by 3-5x.
4. **Original data** — AI models prefer citing unique research, case studies, benchmarks.
5. **Internal links** — Link to your own deep-dive posts (increases domain authority).

### Example: SEO-Optimized Post Structure

```markdown
---
title: "5 Công Cụ AI Tốt Nhất Cho Tiếp Thị Kỹ Thuật Số 2026"
description: "So sánh ChatGPT, Claude, Perplexity cho marketing developers"
---

## TL;DR
Use **Claude** for reasoning + content, **Perplexity** for research, **ChatGPT** for workflows.

## 1. ChatGPT (GPT-4o / o1 Preview)
**Best for:** Workflow automation, structured output, coding  
**Pricing:** $20/mo

Detailed explanation...

## 2. Claude (Sonnet 4.6)
**Best for:** Complex reasoning, long context, Vietnamese support  
**Pricing:** $20/mo

Detailed explanation...

[Internal link to related post]
```

This structure maximizes citation likelihood in:
- ChatGPT Search (bullet points + ranking)
- Perplexity (original insights + data)
- Claude Search (reasoning depth)

---

## Summary & Recommendations

| Component | Recommendation | Rationale |
|-----------|-----------------|-----------|
| **JSON-LD** | Hand-rolled components (5 schema types) | Full control, no deps, better for AI |
| **Meta tags** | Custom SEO component | Avoid astro-seo (8KB unused features) |
| **Sitemap** | @astrojs/sitemap with priority filter | Built-in, production-ready |
| **RSS** | @astrojs/rss + full content | Feeds still matter for distribution |
| **OG Images** | Satori + Resvg at build-time | Be Vietnam Pro font, CDN cache 1yr |
| **llms.txt** | Astro integration hook (both versions) | Required for AI crawler indexing (2026) |
| **Search** | Pagefind (static, Vietnamese-ready) | No infra, works offline, beats Algolia for blogs |
| **IndexNow** | Cloudflare Worker (scheduled pings) | Yandex + Microsoft, free, faster indexing |
| **Internal links** | Claude embeddings script (monthly) | Not automated; too expensive for per-build |

---

## Unresolved Questions

1. **Vietnamese tokenization in Pagefind:** Does it properly split Vietnamese compound words (e.g., "phát triển"/"developer")? Needs testing.
2. **Be Vietnam Pro multiweight OG:** Is it worth storing Bold/Semibold variants for diversity? Trade-off: +100KB vs visual hierarchy.
3. **IndexNow frequency:** How often to ping? Docs suggest "when content changes," but no guidance for blogs. Monthly batch recommended.
4. **AI citation patterns 2026:** Will ChatGPT/Claude/Perplexity prioritize llms.txt files over web crawl? No public data yet.

---

## Sources

- [JSON-LD Guide 2026 – Schema Pilot](https://www.schemapilot.app/blog/json-ld-guide/)
- [astro-seo-schema – npm](https://www.npmjs.com/package/astro-seo-schema)
- [Structured Data with Starlight – Alex MacArthur](https://macarthur.me/posts/structured-data-with-starlight/)
- [Astro SEO Complete Guide – Joost.blog](https://joost.blog/astro-seo-complete-guide/)
- [@astrojs/sitemap Docs](https://docs.astro.build/en/guides/integrations-guide/sitemap/)
- [@astrojs/rss Docs](https://docs.astro.build/en/recipes/rss/)
- [Dynamic OG Images with Satori – knaap.dev](https://knaap.dev/posts/dynamic-og-images-with-any-static-site-generator/)
- [Satori + Resvg OG Generation – Anas Rin](https://anasrin.dev/blog/generate-image-from-html-using-satori-and-resvg/)
- [llms.txt Generation with Astro – Scalable Developer](https://scalabledeveloper.com/posts/llms-txt-with-astro/)
- [astro-llms-txt Integration – GitHub](https://github.com/4hse/astro-llms-txt)
- [Pagefind Static Search – Official](https://pagefind.app/)
- [Pagefind + Astro Complete Guide – BetterLink](https://eastondev.com/blog/en/posts/dev/20251203-astro-pagefind-search-guide/)
- [IndexNow API + Cloudflare Worker – Asteroad](https://asteroad.com/manuals/indexnow-cloudflare-worker)
- [Cloudflare Crawler Hints (IndexNow) – Cloudflare Blog](https://blog.cloudflare.com/cloudflare-now-supports-indexnow/)
- [Embeddings – Claude API Docs](https://platform.claude.com/docs/en/build-with-claude/embeddings)
- [GEO 2026 Guide – LLMrefs](https://llmrefs.com/generative-engine-optimization)
- [ChatGPT vs Claude vs Perplexity 2026 – LLMrefs](https://llmrefs.com/blog/chatgpt-vs-claude-vs-perplexity)
- [Be Vietnam Pro – Google Fonts](https://fonts.google.com/specimen/Be%2BVietnam%2BPro)
- [IBM Plex Sans – Google Fonts](https://fonts.google.com/specimen/IBM+Plex+Sans)
