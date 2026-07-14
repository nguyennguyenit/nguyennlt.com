import { z } from 'zod';

const mediaPath = /^\/images\/(?:profile|projects)\/[a-z0-9]+(?:-[a-z0-9]+)*\.webp$/;

export const mediaSchema = z.object({
  src: z.string().regex(mediaPath, 'Media must use an approved local WebP path'),
  alt: z.string().trim().min(1, 'Media alternative text is required'),
  width: z.number().int().positive(),
  height: z.number().int().positive(),
});

export type MediaReference = z.infer<typeof mediaSchema>;
