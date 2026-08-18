import { readFileSync } from 'node:fs';
import path from 'node:path';
import yaml from 'js-yaml';
import { z } from 'zod';

const httpsUrlSchema = z.url().refine((href) => new URL(href).protocol === 'https:', {
  message: 'Identity URLs must use HTTPS',
});

const relationshipSchema = z.object({
  subject: z.string().trim().min(1),
  role: z.string().trim().min(1),
  roleExact: z.string().trim().min(1),
  publicHandle: z.string().trim().min(1),
  repo: httpsUrlSchema,
  allowedWording: z.array(z.string().trim().min(1)).min(1),
  forbiddenUpgrades: z.array(z.string().trim().min(1)).min(1),
  discloseWhen: z.string().trim().min(1),
  firstHandScope: z.string().trim().min(1),
  unaffiliatedReviewForbidden: z.boolean(),
});

const productSchema = z.object({
  name: z.string().trim().min(1),
  kind: z.enum(['public-project', 'commercial-edition']),
  of: z.string().trim().min(1).nullable(),
  url: httpsUrlSchema,
  spelling: z.object({
    prose: z.string().trim().min(1),
    url: z.string().trim().min(1),
    forbidden: z.array(z.string().trim().min(1)),
  }),
  approvedContrastsWithoutFreshSource: z.array(z.string().trim().min(1)),
  rules: z.array(z.string().trim().min(1)).min(1),
});

export const authorIdentitySchema = z.object({
  profile: z.string().trim().min(1),
  education: z.object({
    field: z.string().trim().min(1),
    school: z.string().trim().min(1),
  }),
  past: z.array(z.string().trim().min(1)).min(1),
  current: z.string().trim().min(1),
  writingTopics: z.array(z.string().trim().min(1)).min(1),
  defaultAudience: z.object({
    who: z.string().trim().min(1),
    level: z.string().trim().min(1),
    notes: z.string().trim().min(1),
  }),
  manner: z.array(z.string().trim().min(1)).min(1),
  voice: z.object({
    writer: z.string().trim().min(1),
    reader: z.string().trim().min(1),
    rules: z.array(z.string().trim().min(1)).min(1),
  }),
  relationships: z.array(relationshipSchema).min(1),
  products: z.array(productSchema).min(1),
});

export type AuthorIdentity = z.infer<typeof authorIdentitySchema>;

export const AUTHOR_IDENTITY_PATH = 'src/content/pages/author-identity.yaml';

export function loadAuthorIdentity(
  filePath = path.resolve(process.cwd(), AUTHOR_IDENTITY_PATH),
): AuthorIdentity {
  const parsed = yaml.load(readFileSync(filePath, 'utf-8'));
  return authorIdentitySchema.parse(parsed);
}
