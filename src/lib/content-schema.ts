import { z } from 'zod';

/**
 * Blog frontmatter schema — kept in pure module so Vitest can import it
 * without needing the Astro runtime (`astro:content`).
 */
export const blogSchema = z.object({
  title: z.string().min(1).max(120).describe('Post title, ≤120 chars; visible H1'),
  seoTitle: z
    .string()
    .trim()
    .min(1)
    .max(60)
    .optional()
    .describe('Optional SERP <title>, ≤60 chars; H1 stays title'),
  description: z.string().max(160).describe('Meta description, ≤160 chars'),
  pubDatetime: z.coerce.date().describe('Publish datetime (ISO)'),
  modDatetime: z.coerce.date().optional().describe('Last modified datetime'),
  category: z.enum(['AI', 'SEO', 'DigitalMarketing']).describe('Pillar category'),
  tags: z.array(z.string()).default([]).describe('Free-form tags'),
  ogImage: z.string().trim().min(1).optional().describe('Non-empty override OG image URL'),
  draft: z.boolean().default(false).describe('Exclude from build listings'),
  featured: z.boolean().default(false).describe('Editorial flag; unused by homepage'),
  author: z.string().default('nguyennlt').describe('Author name'),
  lang: z.enum(['vi', 'en']).default('vi').describe('Content language'),
  keyword: z
    .string()
    .regex(/^kw-[0-9a-f]{12}$/)
    .optional()
    .describe('SEOKit keyword-map id (.editorial/keyword-map.json)'),
});

export type BlogFrontmatter = z.infer<typeof blogSchema>;
