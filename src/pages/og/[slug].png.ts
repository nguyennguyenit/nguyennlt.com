import type { APIRoute } from 'astro';
import { getCollection, type CollectionEntry } from 'astro:content';
import { renderOgPng } from '../../lib/ai-search/og-image-renderer';

const CATEGORY_LABEL: Record<string, string> = {
  AI: 'AI',
  SEO: 'SEO',
  DigitalMarketing: 'Digital Marketing',
};

export async function getStaticPaths() {
  const posts = await getCollection('blog', ({ data }) => !data.draft);
  return posts.map((post) => {
    const [catDir, ...rest] = post.id.split('/');
    const slug = rest.join('/') || catDir!;
    return { params: { slug }, props: { post } };
  });
}

export const GET: APIRoute = async ({ props }) => {
  const post = props.post as CollectionEntry<'blog'>;
  const buffer = await renderOgPng({
    title: post.data.title,
    category: CATEGORY_LABEL[post.data.category] ?? post.data.category,
    author: post.data.author,
    date: post.data.pubDatetime.toISOString().slice(0, 10),
  });

  return new Response(new Uint8Array(buffer), {
    headers: {
      'Content-Type': 'image/png',
      'Cache-Control': 'public, max-age=31536000, immutable',
    },
  });
};
