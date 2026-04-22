import { describe, it, expect } from 'vitest';
import { stripDatePrefix } from '@/lib/slug';

describe('stripDatePrefix', () => {
  it('strips YYYY-MM-DD- prefix from final path segment', () => {
    expect(stripDatePrefix('ai/2026-05-01-my-post')).toBe('ai/my-post');
  });

  it('is idempotent when no date prefix', () => {
    expect(stripDatePrefix('ai/my-post')).toBe('ai/my-post');
  });

  it('handles top-level entries', () => {
    expect(stripDatePrefix('2026-05-01-root-post')).toBe('root-post');
  });

  it('does not strip dates inside the slug', () => {
    expect(stripDatePrefix('ai/a-post-dated-2026-05-01')).toBe('ai/a-post-dated-2026-05-01');
  });
});
