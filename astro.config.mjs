// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';

import { sitemapFilter, createSitemapSerialize } from './src/lib/seo/sitemap-config.ts';
import { emailOffIntegration } from './src/lib/seo/email-off-integration.ts';
import { llmsTxtIntegration } from './src/lib/ai-search/llms-integration.ts';
import { pagefindIntegration } from './src/lib/ai-search/pagefind-integration.ts';
import { rehypeImageCaptions } from './src/lib/rehype-image-captions.ts';

// https://astro.build/config
export default defineConfig({
  site: 'https://nguyennlt.com',
  trailingSlash: 'ignore',

  vite: {
    plugins: [tailwindcss()],
  },

  markdown: {
    rehypePlugins: [rehypeImageCaptions],
  },

  // Integration order matters (`astro:build:done` runs in array order):
  // llmsTxt, then emailOff (rewrites dist HTML), then pagefind.
  integrations: [
    mdx({
      rehypePlugins: [rehypeImageCaptions],
    }),
    sitemap({
      filter: sitemapFilter,
      serialize: createSitemapSerialize(),
      entryLimit: 45000,
    }),
    llmsTxtIntegration({ siteUrl: 'https://nguyennlt.com' }),
    emailOffIntegration(),
    pagefindIntegration(),
  ],
});
