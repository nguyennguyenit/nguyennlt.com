import { readFileSync } from 'node:fs';
import path from 'node:path';
import yaml from 'js-yaml';
import { z } from 'zod';
import { mediaSchema } from './media';

const httpsUrlSchema = z.url().refine(
  (url) => {
    try {
      return new URL(url).protocol === 'https:';
    } catch {
      return false;
    }
  },
  {
    message: 'Project URLs must use HTTPS',
  },
);

const projectSchema = z.object({
  name: z.string().trim().min(1),
  category: z.enum(['AI/ML', 'MCP']),
  url: httpsUrlSchema,
  description: z.string().trim().min(1),
  tags: z.array(z.string().trim().min(1)).default([]),
});

export const featuredProjectSchema = projectSchema.extend({
  tags: z.array(z.string().trim().min(1)).min(1),
  image: mediaSchema,
});

export type FeaturedProject = z.infer<typeof featuredProjectSchema>;

function loadYamlList(filePath: string): unknown[] {
  const raw = readFileSync(filePath, 'utf-8');
  const parsed = yaml.load(raw);
  if (!Array.isArray(parsed)) throw new Error(`${path.basename(filePath)} must be a list`);
  return parsed;
}

export function loadFeaturedProjects(
  filePath = path.resolve(process.cwd(), 'src/content/pages/featured-projects.yaml'),
): FeaturedProject[] {
  return loadYamlList(filePath).map((project) => featuredProjectSchema.parse(project));
}
