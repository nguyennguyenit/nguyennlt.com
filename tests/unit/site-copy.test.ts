import { describe, expect, it } from 'vitest';
import { charCount } from '@/lib/seo/document-title';
import {
  HOME_DESCRIPTION,
  isMetaDescriptionLength,
  META_DESCRIPTION_MAX,
  tagPageDescription,
} from '@/lib/seo/site-copy';

describe('site SEO copy', () => {
  it('keeps the homepage description in the 140–160 character band', () => {
    expect(isMetaDescriptionLength(HOME_DESCRIPTION)).toBe(true);
  });

  it('builds unique tag descriptions that name the tag and beat the old 26-char stub', () => {
    const n8n = tagPageDescription('n8n', 1);
    const agent = tagPageDescription('ai-agent', 4);
    expect(n8n).toContain('n8n');
    expect(n8n).toContain('1 bài viết');
    expect(agent).toContain('ai-agent');
    expect(n8n).not.toBe(agent);
    expect(charCount(n8n)).toBeGreaterThan(80);
    expect(charCount(agent)).toBeGreaterThan(80);
    expect(charCount(n8n)).toBeLessThanOrEqual(META_DESCRIPTION_MAX);
    expect(charCount(agent)).toBeLessThanOrEqual(META_DESCRIPTION_MAX);
  });
});
