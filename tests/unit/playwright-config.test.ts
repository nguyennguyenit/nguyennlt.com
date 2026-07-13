import { describe, expect, it } from 'vitest';
import { resolvePlaywrightBaseUrl } from '@/lib/testing/playwright-base-url';

describe('resolvePlaywrightBaseUrl', () => {
  it('uses localhost only when no production override is supplied', () => {
    expect(resolvePlaywrightBaseUrl(undefined)).toBe('http://localhost:4321');
  });

  it('accepts only the exact credential-free production origin', () => {
    expect(resolvePlaywrightBaseUrl('https://nguyennlt.com')).toBe('https://nguyennlt.com');
    expect(resolvePlaywrightBaseUrl('https://nguyennlt.com/')).toBe('https://nguyennlt.com');
  });

  it.each([
    'http://nguyennlt.com',
    'https://www.nguyennlt.com',
    'https://nguyennlt.com.evil.example',
    'https://user:pass@nguyennlt.com',
    'https://nguyennlt.com/about',
    'https://nguyennlt.com?preview=1',
    'not-a-url',
  ])('rejects unsafe or lookalike production values: %s', (value) => {
    expect(() => resolvePlaywrightBaseUrl(value)).toThrow();
  });
});
