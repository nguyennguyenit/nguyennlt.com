import type { SitemapItem } from '@astrojs/sitemap';

type Changefreq = NonNullable<SitemapItem['changefreq']>;

const PILLAR_RE = /^https?:\/\/[^/]+\/(ai|seo|digital-marketing)\/?$/;
const POST_RE = /^https?:\/\/[^/]+\/(ai|seo|digital-marketing)\/[^/]+\/?$/;

export function sitemapFilter(page: string): boolean {
  if (page.includes('/drafts/')) return false;
  if (page.includes('/preview')) return false;
  return true;
}

export function sitemapSerialize(item: SitemapItem): SitemapItem {
  const url = item.url;
  if (PILLAR_RE.test(url)) {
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
  return item;
}
