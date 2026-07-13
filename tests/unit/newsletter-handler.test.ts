import { describe, it, expect, vi } from 'vitest';
import { handleSubscribe } from '@/lib/newsletter/handler';

const baseDeps = (overrides: Partial<Parameters<typeof handleSubscribe>[1]> = {}) => ({
  kitApiKey: 'kit_test',
  kitFormId: '51a076c173',
  turnstileSecret: 'ts_secret',
  skipTurnstile: true,
  ...overrides,
});

const mkRequest = (body: unknown, method = 'POST') =>
  new Request('https://worker/newsletter/subscribe', {
    method,
    headers: { 'Content-Type': 'application/json' },
    body: body === null ? undefined : JSON.stringify(body),
  });

describe('handleSubscribe', () => {
  it('OPTIONS returns 204 with CORS headers', async () => {
    const res = await handleSubscribe(mkRequest(null, 'OPTIONS'), baseDeps());
    expect(res.status).toBe(204);
    expect(res.headers.get('Access-Control-Allow-Origin')).toBe('https://nguyennlt.com');
    expect(res.headers.get('Access-Control-Allow-Methods')).toContain('POST');
  });

  it('GET returns 405', async () => {
    const res = await handleSubscribe(mkRequest(null, 'GET'), baseDeps());
    expect(res.status).toBe(405);
  });

  it('valid email in dev mode → 200 via kit (mock fetcher)', async () => {
    const fetcher = vi.fn(
      async () => new Response('{}', { status: 201 }),
    ) as unknown as typeof fetch;
    const res = await handleSubscribe(
      mkRequest({ email: 'test@example.com' }),
      baseDeps({ fetcher }),
    );
    expect(res.status).toBe(200);
    const body = await res.json();
    expect(body.ok).toBe(true);
    expect(fetcher).toHaveBeenCalledOnce();
    const [url, init] = (
      fetcher as unknown as {
        mock: { calls: Array<[string | URL | Request, RequestInit]> };
      }
    ).mock.calls[0]!;
    expect(String(url)).toBe('https://api.kit.com/v4/subscribers');
    expect(init.method).toBe('POST');
    const headers = new Headers(init.headers);
    expect(headers.get('Content-Type')).toBe('application/json');
    expect(headers.get('X-Kit-Api-Key')).toBe('kit_test');
    expect(JSON.parse(String(init.body))).toEqual({
      email_address: 'test@example.com',
    });
  });

  it('honeypot filled → silent success, kit NOT called', async () => {
    const fetcher = vi.fn();
    const res = await handleSubscribe(
      mkRequest({ email: 'bot@bot.com', website: 'http://evil' }),
      baseDeps({ fetcher: fetcher as unknown as typeof fetch }),
    );
    expect(res.status).toBe(200);
    const body = await res.json();
    expect(body.bot).toBe(true);
    expect(fetcher).not.toHaveBeenCalled();
  });

  it('invalid email → 400', async () => {
    const res = await handleSubscribe(mkRequest({ email: 'not-an-email' }), baseDeps());
    expect(res.status).toBe(400);
    const body = await res.json();
    expect(body.reason).toBe('invalid_email');
  });

  it('prod mode + missing token → 400', async () => {
    const res = await handleSubscribe(
      mkRequest({ email: 'a@b.com' }),
      baseDeps({ skipTurnstile: false }),
    );
    expect(res.status).toBe(400);
    const body = await res.json();
    expect(body.reason).toBe('missing_token');
  });

  it('prod mode + turnstile failure → 400', async () => {
    const fetcher = vi.fn(async (url: string | URL | Request) => {
      if (String(url).includes('siteverify')) {
        return new Response(JSON.stringify({ success: false }), {
          status: 200,
          headers: { 'Content-Type': 'application/json' },
        });
      }
      return new Response('{}', { status: 201 });
    }) as unknown as typeof fetch;
    const res = await handleSubscribe(
      mkRequest({ email: 'a@b.com', token: 'bad' }),
      baseDeps({ skipTurnstile: false, fetcher }),
    );
    expect(res.status).toBe(400);
    const body = await res.json();
    expect(body.reason).toBe('turnstile_failed');
  });

  it('kit 422 duplicate → 200 ok with duplicate flag', async () => {
    const fetcher = vi.fn(
      async () => new Response('{"message":"already subscribed"}', { status: 422 }),
    ) as unknown as typeof fetch;
    const res = await handleSubscribe(
      mkRequest({ email: 'existing@example.com' }),
      baseDeps({ fetcher }),
    );
    expect(res.status).toBe(200);
    const body = await res.json();
    expect(body.ok).toBe(true);
    expect(body.duplicate).toBe(true);
  });

  it('invalid JSON body → 400', async () => {
    const res = await handleSubscribe(
      new Request('https://worker/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: '{broken',
      }),
      baseDeps(),
    );
    expect(res.status).toBe(400);
  });

  it('all responses include CORS origin header', async () => {
    const fetcher = vi.fn(async () => new Response('{}', { status: 201 }));
    const res = await handleSubscribe(
      mkRequest({ email: 'a@b.com' }),
      baseDeps({ fetcher: fetcher as unknown as typeof fetch }),
    );
    expect(res.headers.get('Access-Control-Allow-Origin')).toBe('https://nguyennlt.com');
  });
});
