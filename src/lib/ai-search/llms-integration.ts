import type { AstroIntegration } from 'astro';
import { writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import {
  buildLlmsTxt,
  buildLlmsFullTxt,
} from './generate-llms-txt';
import { collectPosts } from './collect-posts';

interface Options {
  siteUrl?: string;
  siteName?: string;
  contentDir?: string;
}

export function llmsTxtIntegration(opts: Options = {}): AstroIntegration {
  const siteUrl = opts.siteUrl ?? 'https://nguyennlt.com';
  const siteName = opts.siteName ?? 'Nguyễn NLT';
  const contentDir = opts.contentDir ?? 'src/content/blog';

  return {
    name: 'llms-txt',
    hooks: {
      // Use `astro:build:done` — Vite module runner closed at this stage,
      // so reads markdown from filesystem (gray-matter) instead of
      // `astro:content`. Must be registered BEFORE pagefind (Phase 7).
      'astro:build:done': async ({ dir }) => {
        const outDir = fileURLToPath(dir);
        const contentRoot = path.resolve(process.cwd(), contentDir);
        const posts = await collectPosts(contentRoot);

        const llms = buildLlmsTxt(posts, { siteUrl, siteName });
        const llmsFull = buildLlmsFullTxt(posts, { siteUrl, siteName });

        await writeFile(path.join(outDir, 'llms.txt'), llms, 'utf-8');
        await writeFile(path.join(outDir, 'llms-full.txt'), llmsFull, 'utf-8');
      },
    },
  };
}
