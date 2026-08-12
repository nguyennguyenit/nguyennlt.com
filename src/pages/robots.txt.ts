import type { APIRoute } from 'astro';
import { buildRobotsTxt } from '../lib/seo/robots';

export const GET: APIRoute = ({ site }) => {
  const base = site?.toString().replace(/\/+$/, '') ?? 'https://nguyennlt.com';
  return new Response(buildRobotsTxt(base), {
    headers: { 'Content-Type': 'text/plain' },
  });
};
