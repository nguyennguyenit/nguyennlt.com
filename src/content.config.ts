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
    generateId: ({ entry }: { entry: string }) =>
      stripDatePrefix(entry.replace(/\.(md|mdx)$/, '')),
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
    description: z.string(),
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
