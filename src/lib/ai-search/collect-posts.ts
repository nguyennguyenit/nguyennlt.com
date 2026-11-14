import { readdir, readFile, stat } from 'node:fs/promises';
import path from 'node:path';
import matter from 'gray-matter';
import { stripDatePrefix } from '../slug.ts';
import type { Category } from '../category.ts';
import type { LlmsPostInput } from './generate-llms-txt.ts';

/**
 * Frontmatter fields this module reads from each post.
 * Schema-drift guard: if `blogSchema` adds a required field (no default,
 * not optional) that isn't in this list, `llms-schema-drift.test.ts` fails.
 */
export const HANDLED_FRONTMATTER_FIELDS = [
  'title',
  'description',
  'pubDatetime',
  'modDatetime',
  'category',
  'tags',
  'draft',
  'author',
  'lang',
] as const;

/**
 * One published post as read from disk. Single source for llms.txt,
 * llms-full.txt, the static `.md` copies and the MCP index.
 *
 * Note: this module (and its imports) uses explicit `.ts` extensions so
 * `scripts/build-mcp-index.ts` can run it under plain Node type stripping.
 */
export interface CollectedPost extends LlmsPostInput {
  tags: string[];
  modDatetime?: Date;
  lang: 'vi' | 'en';
  author: string;
  body: string;
}

async function walk(dir: string): Promise<string[]> {
  const out: string[] = [];
  const entries = await readdir(dir, { withFileTypes: true });
  for (const e of entries) {
    const full = path.join(dir, e.name);
    if (e.isDirectory()) out.push(...(await walk(full)));
    else if (e.isFile() && /\.(md|mdx)$/.test(e.name)) out.push(full);
  }
  return out;
}

export async function collectPosts(contentRoot: string): Promise<CollectedPost[]> {
  try {
    await stat(contentRoot);
  } catch {
    return [];
  }

  const files = await walk(contentRoot);
  const posts: CollectedPost[] = [];

  for (const file of files) {
    const raw = await readFile(file, 'utf-8');
    const { data, content } = matter(raw);
    if (data.draft === true) continue;

    const rel = path.relative(contentRoot, file).replace(/\\/g, '/');
    const withoutExt = rel.replace(/\.(md|mdx)$/, '');
    const idClean = stripDatePrefix(withoutExt);
    const [, ...rest] = idClean.split('/');
    const slug = rest.join('/') || idClean;

    posts.push({
      title: String(data.title ?? ''),
      description: String(data.description ?? ''),
      category: data.category as Category,
      slug,
      pubDatetime: new Date(data.pubDatetime),
      modDatetime: data.modDatetime ? new Date(data.modDatetime) : undefined,
      tags: Array.isArray(data.tags) ? data.tags.map(String) : [],
      lang: data.lang === 'en' ? 'en' : 'vi',
      author: String(data.author ?? 'nguyennlt'),
      body: content.trim(),
    });
  }

  return posts;
}
