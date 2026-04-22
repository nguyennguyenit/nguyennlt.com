import { describe, it, expect } from 'vitest';
import { renderOgPng } from '@/lib/ai-search/og-image-renderer';

describe('renderOgPng', () => {
  it('renders PNG with Vietnamese diacritics', async () => {
    const buf = await renderOgPng({
      title: 'phát triển công nghệ AI',
      category: 'AI',
      author: 'Nguyễn NLT',
      date: '2026-04-22',
    });
    // PNG magic bytes: 89 50 4E 47
    expect(buf[0]).toBe(0x89);
    expect(buf[1]).toBe(0x50);
    expect(buf[2]).toBe(0x4e);
    expect(buf[3]).toBe(0x47);
    expect(buf.length).toBeGreaterThan(10_000);
  }, 15_000);
});
