import { readdirSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import matter from 'gray-matter';
import { categoryLabel, postUrl, type Category } from '../../../src/lib/category';
import { blogSchema } from '../../../src/lib/content-schema';
import { stripDatePrefix } from '../../../src/lib/slug';

/**
 * Expected values for listing assertions, read from the blog content files
 * themselves. Specs compare the rendered site against this instead of pinning
 * a post count, a newest post, or which pillar is still empty, so publishing
 * a post does not require editing the specs.
 */
export interface ContentPost {
  title: string;
  description: string;
  category: Category;
  categoryLabel: string;
  /** Site path of the post, e.g. `/ai/n8n-la-gi`. */
  url: string;
  /** Publish time in epoch milliseconds. */
  publishedAt: number;
  /** Cover image path, or `null` when the card shows the gradient fallback. */
  coverImage: string | null;
  draft: boolean;
}

const BLOG_DIR = fileURLToPath(new URL('../../../src/content/blog', import.meta.url));

function readPost(relativePath: string): ContentPost {
  const { data } = matter(readFileSync(path.join(BLOG_DIR, relativePath), 'utf8'));
  const frontmatter = blogSchema.parse(data);
  // Mirrors the collection id: path without extension and date prefix; the
  // first segment is the folder, the rest is the slug.
  const id = stripDatePrefix(relativePath.split(path.sep).join('/').replace(/\.(md|mdx)$/, ''));
  const slug = id.split('/').slice(1).join('/') || id;
  return {
    title: frontmatter.title,
    description: frontmatter.description,
    category: frontmatter.category,
    categoryLabel: categoryLabel(frontmatter.category),
    url: postUrl(frontmatter.category, slug),
    publishedAt: frontmatter.pubDatetime.getTime(),
    coverImage: frontmatter.ogImage ?? null,
    draft: frontmatter.draft,
  };
}

/** Every blog file, drafts included. */
export const allPosts: readonly ContentPost[] = readdirSync(BLOG_DIR, { recursive: true })
  .map(String)
  .filter((file) => /\.(md|mdx)$/.test(file))
  .map(readPost);

/** Published posts, newest first — what the homepage lists. */
export const livePosts: readonly ContentPost[] = allPosts
  .filter((post) => !post.draft)
  .sort((a, b) => b.publishedAt - a.publishedAt);

export function livePostsIn(category: Category): ContentPost[] {
  return livePosts.filter((post) => post.category === category);
}

/**
 * Maps post URLs read from a rendered listing back to their content, keeping
 * the rendered order. Throws when the page lists something that is not a
 * published post.
 */
export function postsByRenderedUrls(urls: readonly (string | null)[]): ContentPost[] {
  return urls.map((url) => {
    const post = livePosts.find((candidate) => candidate.url === url);
    if (!post) throw new Error(`Rendered listing links to an unknown or draft post: ${url}`);
    return post;
  });
}

/** True when the posts are ordered newest first; equal timestamps may sit in any order. */
export function isNewestFirst(posts: readonly ContentPost[]): boolean {
  return posts.every((post, index) => index === 0 || posts[index - 1]!.publishedAt >= post.publishedAt);
}
