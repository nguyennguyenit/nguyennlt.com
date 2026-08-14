import { existsSync, readdirSync, readFileSync } from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';
import { categoryUrl, postUrl, type Category } from '../category';
import { stripDatePrefix } from '../slug';

function walkMarkdown(dir: string): string[] {
  if (!existsSync(dir)) return [];
  const out: string[] = [];
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walkMarkdown(full));
    else if (entry.isFile() && /\.(md|mdx)$/.test(entry.name)) out.push(full);
  }
  return out;
}

function keepLatest(map: Map<string, Date>, pathname: string, date: Date): void {
  if (Number.isNaN(date.getTime())) return;
  const prev = map.get(pathname);
  if (!prev || date > prev) map.set(pathname, date);
}

function withSlash(pathname: string): string {
  if (pathname === '/') return '/';
  return pathname.endsWith('/') ? pathname : `${pathname}/`;
}

/** Normalize a sitemap URL to a trailing-slash pathname key. */
export function sitemapPathname(url: string): string {
  return withSlash(new URL(url).pathname);
}

/**
 * Build pathname → lastmod from published post dates and legal-page
 * `lastUpdated`. Omits pages with no truthful date (contact, newsletter).
 */
export function loadSitemapLastmods(root = process.cwd()): Map<string, Date> {
  const map = new Map<string, Date>();
  const blogRoot = path.join(root, 'src/content/blog');

  for (const file of walkMarkdown(blogRoot)) {
    const { data } = matter(readFileSync(file, 'utf-8'));
    if (data.draft === true) continue;

    const rel = path.relative(blogRoot, file).replace(/\\/g, '/');
    const idClean = stripDatePrefix(rel.replace(/\.(md|mdx)$/, ''));
    const [, ...rest] = idClean.split('/');
    const slug = rest.join('/') || idClean;
    const category = data.category as Category;
    const date = new Date(data.modDatetime ?? data.pubDatetime);
    const tags = Array.isArray(data.tags) ? data.tags : [];

    keepLatest(map, withSlash(postUrl(category, slug)), date);
    keepLatest(map, withSlash(categoryUrl(category)), date);
    keepLatest(map, '/', date);
    for (const tag of tags) {
      if (typeof tag === 'string' && tag.length > 0) {
        keepLatest(map, withSlash(`/tags/${tag}`), date);
      }
    }
  }

  const pagesRoot = path.join(root, 'src/content/pages');
  for (const file of walkMarkdown(pagesRoot)) {
    const { data } = matter(readFileSync(file, 'utf-8'));
    if (!data.lastUpdated) continue;
    const slug = path.basename(file).replace(/\.(md|mdx)$/, '');
    keepLatest(map, withSlash(`/${slug}`), new Date(data.lastUpdated));
  }

  return map;
}
