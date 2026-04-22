import type { APIRoute } from 'astro';

export const GET: APIRoute = ({ site }) => {
  const base = site?.toString().replace(/\/+$/, '') ?? 'https://nguyennlt.com';
  const body = `User-agent: *
Allow: /

# AI crawlers — explicit allow (we want citation)
User-agent: GPTBot
Allow: /
User-agent: ClaudeBot
Allow: /
User-agent: PerplexityBot
Allow: /
User-agent: Google-Extended
Allow: /

Sitemap: ${base}/sitemap-index.xml
# llms.txt: ${base}/llms.txt
`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain' } });
};
