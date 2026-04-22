import { defineCollection } from 'astro:content';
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

export const collections = { blog };
