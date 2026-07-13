import { readFileSync } from 'node:fs';
import path from 'node:path';
import yaml from 'js-yaml';
import { z } from 'zod';
import { mediaSchema } from './media';

const httpsUrlSchema = z.url().refine((url) => new URL(url).protocol === 'https:', {
  message: 'Project URLs must use HTTPS',
});

export const projectSchema = z.object({
  name: z.string().trim().min(1),
  url: httpsUrlSchema,
  description: z.string().trim().min(1),
  tags: z.array(z.string().trim().min(1)).default([]),
});

export type Project = z.infer<typeof projectSchema>;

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

export function loadProjects(
  filePath = path.resolve(process.cwd(), 'src/content/pages/projects.yaml'),
): Project[] {
  return loadYamlList(filePath).map((project) => projectSchema.parse(project));
}

export function loadFeaturedProjects(
  filePath = path.resolve(process.cwd(), 'src/content/pages/featured-projects.yaml'),
): FeaturedProject[] {
  return loadYamlList(filePath).map((project) => featuredProjectSchema.parse(project));
}
