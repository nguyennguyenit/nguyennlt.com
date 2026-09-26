import { describe, expect, it } from 'vitest';
import { defaultShareImage } from '@/lib/seo/share-image';
import { loadSitemapLastmods, sitemapPathname } from '@/lib/seo/sitemap-lastmod';

describe('defaultShareImage', () => {
  it('resolves the author portrait against the site origin', () => {
    expect(defaultShareImage('https://nguyennlt.com')).toBe(
      'https://nguyennlt.com/images/profile/nguyen-nlt.webp',
    );
    expect(defaultShareImage('https://nguyennlt.com/')).toBe(
      'https://nguyennlt.com/images/profile/nguyen-nlt.webp',
    );
  });
});

describe('sitemapPathname', () => {
  it('normalizes to a trailing-slash pathname', () => {
    expect(sitemapPathname('https://nguyennlt.com/')).toBe('/');
    expect(sitemapPathname('https://nguyennlt.com/ai')).toBe('/ai/');
    expect(sitemapPathname('https://nguyennlt.com/ai/goclaw-la-gi/')).toBe('/ai/goclaw-la-gi/');
  });
});

describe('loadSitemapLastmods', () => {
  const map = loadSitemapLastmods();

  it('uses modDatetime for a published post when present', () => {
    expect(map.get('/ai/goclaw-la-gi/')?.toISOString()).toBe(
      new Date('2026-08-22T14:00:00.000Z').toISOString(),
    );
  });

  it('does not include draft fixtures', () => {
    expect(map.has('/ai/sample-ai-trends-2026/')).toBe(false);
  });

  it('does not invent dates for contact or newsletter', () => {
    expect(map.has('/contact/')).toBe(false);
    expect(map.has('/newsletter/')).toBe(false);
  });

  it('stamps legal pages from lastUpdated', () => {
    expect(map.get('/privacy/')?.toISOString().startsWith('2026-04-22')).toBe(true);
  });

  it('uses modDatetime for the published harness post', () => {
    expect(map.get('/ai/harness-engineering-la-gi/')?.toISOString()).toBe(
      new Date('2026-08-22T14:00:00.000Z').toISOString(),
    );
  });

  it('stamps the homepage from the newest published post', () => {
    const postTimes = [...map.entries()]
      .filter(([path]) => /^\/(ai|seo|digital-marketing)\/[^/]+\/$/.test(path))
      .map(([, date]) => date.getTime());
    expect(postTimes.length).toBeGreaterThan(0);
    expect(map.get('/')?.getTime()).toBe(Math.max(...postTimes));
  });
});
