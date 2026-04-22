import { describe, it, expect, vi } from 'vitest';
import { verifyTurnstile } from '@/lib/newsletter/verify-turnstile';

const mkFetcher = (status: number, body: unknown) =>
  vi.fn(async () =>
    new Response(JSON.stringify(body), {
      status,
      headers: { 'Content-Type': 'application/json' },
    }),
  );

describe('verifyTurnstile', () => {
  it('returns true on success:true', async () => {
    const f = mkFetcher(200, { success: true });
    expect(await verifyTurnstile('tok', 'sec', f)).toBe(true);
    expect(f).toHaveBeenCalledOnce();
  });

  it('returns false on success:false', async () => {
    const f = mkFetcher(200, { success: false, 'error-codes': ['invalid'] });
    expect(await verifyTurnstile('tok', 'sec', f)).toBe(false);
  });

  it('returns false on HTTP error', async () => {
    const f = mkFetcher(500, { success: false });
    expect(await verifyTurnstile('tok', 'sec', f)).toBe(false);
  });

  it('returns false on network error', async () => {
    const f = vi.fn(async () => {
      throw new Error('network down');
    });
    expect(await verifyTurnstile('tok', 'sec', f)).toBe(false);
  });

  it('returns false for empty token/secret', async () => {
    const f = vi.fn();
    expect(await verifyTurnstile('', 'sec')).toBe(false);
    expect(await verifyTurnstile('tok', '')).toBe(false);
    expect(f).not.toHaveBeenCalled();
  });
});
