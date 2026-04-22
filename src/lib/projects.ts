import { readFileSync } from 'node:fs';
import path from 'node:path';
import yaml from 'js-yaml';
import { z } from 'zod';

export const projectSchema = z.object({
  name: z.string(),
  url: z.string().url(),
  description: z.string(),
  tags: z.array(z.string()).default([]),
  image: z.string().optional(),
});

export type Project = z.infer<typeof projectSchema>;

export function loadProjects(
  filePath = path.resolve(process.cwd(), 'src/content/pages/projects.yaml'),
): Project[] {
  const raw = readFileSync(filePath, 'utf-8');
  const parsed = yaml.load(raw);
  if (!Array.isArray(parsed)) throw new Error('projects.yaml must be a list');
  return parsed.map((p) => projectSchema.parse(p));
}
