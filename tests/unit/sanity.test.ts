import { describe, it, expect } from 'vitest';

describe('toolchain', () => {
  it('runs vitest with happy-dom', () => {
    expect(typeof window).toBe('object');
    expect(typeof document).toBe('object');
  });

  it('has node globals', () => {
    expect(typeof process).toBe('object');
  });
});
