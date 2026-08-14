import { readFileSync } from 'node:fs';
import path from 'node:path';
import yaml from 'js-yaml';
import { z } from 'zod';

export const authorIdentitySchema = z.object({
  profile: z.string().trim().min(1),
  education: z.object({
    field: z.string().trim().min(1),
    school: z.string().trim().min(1),
  }),
  past: z.array(z.string().trim().min(1)).min(1),
  current: z.string().trim().min(1),
  writingTopics: z.array(z.string().trim().min(1)).min(1),
  manner: z.array(z.string().trim().min(1)).min(1),
  voice: z.object({
    writer: z.string().trim().min(1),
    reader: z.string().trim().min(1),
    rules: z.array(z.string().trim().min(1)).min(1),
  }),
});

export type AuthorIdentity = z.infer<typeof authorIdentitySchema>;

export function loadAuthorIdentity(
  filePath = path.resolve(process.cwd(), 'src/content/pages/author-identity.yaml'),
): AuthorIdentity {
  const parsed = yaml.load(readFileSync(filePath, 'utf-8'));
  return authorIdentitySchema.parse(parsed);
}
