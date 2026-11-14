import type { APIRoute, GetStaticPaths } from 'astro';
import path from 'node:path';
import { collectPosts, type CollectedPost } from '../../lib/ai-search/collect-posts';
import { buildPostMarkdown } from '../../lib/ai-search/markdown-copy';
import { categorySlug } from '../../lib/category';

/**
 * Static Markdown copy of every published post at `/<category>/<slug>.md`,
 * built from the same collector as llms.txt and the MCP index.
 * Response headers come from `public/_headers`.
 */
export const getStaticPaths = (async () => {
  const posts = await collectPosts(path.resolve(process.cwd(), 'src/content/blog'));
  return posts.map((post) => ({
    params: { category: categorySlug(post.category), slug: post.slug },
    props: { post },
  }));
}) satisfies GetStaticPaths;

interface Props {
  post: CollectedPost;
}

export const GET: APIRoute<Props> = ({ props, site }) =>
  new Response(buildPostMarkdown(props.post, site ?? 'https://nguyennlt.com'), {
    headers: { 'Content-Type': 'text/markdown; charset=utf-8' },
  });
