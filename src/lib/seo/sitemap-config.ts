import type { SitemapItem } from '@astrojs/sitemap';
import { loadSitemapLastmods, sitemapPathname } from './sitemap-lastmod';

type Changefreq = NonNullable<SitemapItem['changefreq']>;

const PILLAR_RE = /^https?:\/\/[^/]+\/(ai|seo|digital-marketing)\/?$/;
const POST_RE = /^https?:\/\/[^/]+\/(ai|seo|digital-marketing)\/[^/]+\/?$/;

export function sitemapFilter(page: string): boolean {
  if (page.includes('/drafts/')) return false;
  if (page.includes('/preview')) return false;
  // Markdown copies (`/<category>/<slug>.md`) are for agents, not search results.
  if (/\.md\/?$/.test(page)) return false;
  return true;
}

export function sitemapSerialize(
  item: SitemapItem,
  lastmods?: Map<string, Date>,
): SitemapItem {
  const url = item.url;
  const pathname = sitemapPathname(url);

  if (pathname === '/') {
    item.priority = 1.0;
    item.changefreq = 'weekly' as Changefreq;
  } else if (PILLAR_RE.test(url)) {
    item.priority = 0.9;
    item.changefreq = 'weekly' as Changefreq;
  } else if (POST_RE.test(url)) {
    item.priority = 0.8;
    item.changefreq = 'monthly' as Changefreq;
  } else if (url.includes('/tags/')) {
    item.priority = 0.7;
    item.changefreq = 'monthly' as Changefreq;
  } else {
    item.priority = 0.6;
    item.changefreq = 'yearly' as Changefreq;
  }

  const lastmod = lastmods?.get(pathname);
  if (lastmod) item.lastmod = lastmod.toISOString();

  return item;
}

export function createSitemapSerialize(root = process.cwd()) {
  const lastmods = loadSitemapLastmods(root);
  return (item: SitemapItem) => sitemapSerialize(item, lastmods);
}
