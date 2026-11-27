import { categoryLabel, categorySlug, type Category } from '../category.ts';
import type { CollectedPost } from './collect-posts.ts';
import { markdownUrl, postCanonicalUrl } from './markdown-copy.ts';

/**
 * Index consumed by the `blog-mcp` Worker (`workers/blog-mcp`).
 * Written to `workers/blog-mcp/generated/posts.json` by `pnpm mcp:index`.
 */
export interface McpPost {
  slug: string;
  category: Category;
  categorySlug: 'ai' | 'seo' | 'digital-marketing';
  categoryLabel: 'AI' | 'SEO' | 'Digital Marketing';
  title: string;
  description: string;
  tags: string[];
  lang: 'vi' | 'en';
  author: string;
  pubDatetime: string;
  modDatetime?: string;
  url: string;
  markdownUrl: string;
  body: string;
}

export interface McpIndex {
  site: { name: 'nguyennlt'; url: 'https://nguyennlt.com' };
  generatedAt: string;
  posts: McpPost[];
}

const SITE_URL = 'https://nguyennlt.com';

export function toMcpPost(p: CollectedPost, site: string = SITE_URL): McpPost {
  const post: McpPost = {
    slug: p.slug,
    category: p.category,
    categorySlug: categorySlug(p.category) as McpPost['categorySlug'],
    categoryLabel: categoryLabel(p.category) as McpPost['categoryLabel'],
    title: p.title,
    description: p.description,
    tags: p.tags,
    lang: p.lang,
    author: p.author,
    pubDatetime: p.pubDatetime.toISOString(),
    url: postCanonicalUrl(p.category, p.slug, site),
    markdownUrl: markdownUrl(p.category, p.slug, site),
    body: p.body,
  };
  if (p.modDatetime) post.modDatetime = p.modDatetime.toISOString();
  return post;
}

/** Non-draft posts (collector already drops drafts), newest first. */
export function buildMcpIndex(posts: CollectedPost[], generatedAt: Date = new Date()): McpIndex {
  const sorted = [...posts].sort((a, b) => b.pubDatetime.getTime() - a.pubDatetime.getTime());
  return {
    site: { name: 'nguyennlt', url: SITE_URL },
    generatedAt: generatedAt.toISOString(),
    posts: sorted.map((p) => toMcpPost(p)),
  };
}
