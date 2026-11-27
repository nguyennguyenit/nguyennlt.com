import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';
import { stripDatePrefix } from './lib/slug';
import { blogSchema } from './lib/content-schema';

export { blogSchema };
export type { BlogFrontmatter } from './lib/content-schema';

const blog = defineCollection({
  loader: glob({
    pattern: '**/*.{md,mdx}',
    base: './src/content/blog',
    generateId: ({ entry }: { entry: string }) => stripDatePrefix(entry.replace(/\.(md|mdx)$/, '')),
  }),
  schema: blogSchema,
});

const pillars = defineCollection({
  loader: glob({
    pattern: '*.md',
    base: './src/content/pillars',
  }),
  schema: z.object({
    title: z.string(),
    seoTitle: z
      .string()
      .trim()
      .min(1)
      .max(44)
      .optional()
      .describe('SERP title without site name; full <title> appends — nguyennlt.com'),
    description: z.string().max(160),
    heroImage: z.string().optional(),
  }),
});

const pages = defineCollection({
  loader: glob({
    pattern: '*.md',
    base: './src/content/pages',
  }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    lastUpdated: z.coerce.date(),
  }),
});

export const collections = { blog, pillars, pages };
