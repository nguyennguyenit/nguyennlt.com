import { readFileSync, statSync } from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { getAuthor } from '@/lib/authors';
import { mediaSchema } from '@/lib/media';
import { loadFeaturedProjects } from '@/lib/projects';

const publicRoot = path.resolve(process.cwd(), 'public');
const author = getAuthor('Nguyễn NLT');
const projects = loadFeaturedProjects();
const media = [author.avatar!, ...projects.map(({ image }) => image)];

function publicFile(src: string): string {
  const resolved = path.resolve(publicRoot, src.slice(1));
  expect(resolved.startsWith(`${publicRoot}${path.sep}`)).toBe(true);
  return resolved;
}

describe('homepage media', () => {
  it.each([
    'https://example.com/image.webp',
    '//example.com/image.webp',
    '/images/projects/../secret.webp',
    '/images/projects/image.png',
    '/images/projects/image.webp?version=1',
    '/images\\projects\\image.webp',
  ])('rejects unsafe or unsupported paths: %s', (src) => {
    expect(() =>
      mediaSchema.parse({ src, alt: 'Useful alternative', width: 100, height: 100 }),
    ).toThrow();
  });

  it('requires useful alt text and positive integer dimensions', () => {
    expect(() =>
      mediaSchema.parse({
        src: '/images/projects/example.webp',
        alt: ' ',
        width: 0,
        height: 1.5,
      }),
    ).toThrow();
  });

  it('ships five non-empty WebP assets within delivery budgets', () => {
    expect(media).toHaveLength(5);

    let totalBytes = 0;
    for (const item of media) {
      const file = publicFile(item.src);
      const bytes = readFileSync(file);
      const size = statSync(file).size;

      expect(bytes.subarray(0, 4).toString('ascii')).toBe('RIFF');
      expect(bytes.subarray(8, 12).toString('ascii')).toBe('WEBP');
      expect(size).toBeGreaterThan(0);
      expect(size).toBeLessThanOrEqual(item.src.includes('/profile/') ? 150 * 1024 : 250 * 1024);
      totalBytes += size;
    }

    expect(totalBytes).toBeLessThanOrEqual(1024 * 1024);
  });
});
