import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { getCollection } from 'astro:content';
import { postUrl } from '../lib/category';
import { imageMimeType, rewriteRelativeUrls } from '../lib/seo/rss-feed';

export async function GET(context: APIContext) {
  const site = context.site?.toString() ?? 'https://nguyennlt.com/';
  const origin = site.replace(/\/+$/, '');
  const posts = (await getCollection('blog', ({ data }) => !data.draft))
    .sort((a, b) => b.data.pubDatetime.getTime() - a.data.pubDatetime.getTime())
    .slice(0, 50);

  return rss({
    title: 'nguyennlt.com',
    description: 'AI, SEO và Digital Marketing cho thị trường Việt Nam',
    site,
    items: posts.map((post) => {
      const [catDir, ...rest] = post.id.split('/');
      const slug = rest.join('/') || catDir!;
      const link = postUrl(post.data.category, slug);
      const ogImage = post.data.ogImage?.trim() || `${origin}/og/${slug}.png`;
      return {
        title: post.data.title,
        description: post.data.description,
        pubDate: post.data.pubDatetime,
        link,
        author: post.data.author,
        categories: post.data.tags,
        content: rewriteRelativeUrls(post.body ?? '', origin),
        enclosure: { url: ogImage, type: imageMimeType(ogImage), length: 0 },
      };
    }),
    customData: '<language>vi-VN</language>',
  });
}
