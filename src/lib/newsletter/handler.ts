import { verifyTurnstile } from './verify-turnstile';
import { addSubscriber } from './client-kit';

export interface HandlerDeps {
  kitApiKey: string;
  kitFormId: string;
  turnstileSecret: string;
  skipTurnstile?: boolean;
  fetcher?: typeof fetch;
  allowedOrigin?: string;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function corsHeaders(origin: string): Record<string, string> {
  return {
    'Access-Control-Allow-Origin': origin,
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
    Vary: 'Origin',
  };
}

function json(
  body: unknown,
  status: number,
  corsOrigin: string,
): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json',
      ...corsHeaders(corsOrigin),
    },
  });
}

/**
 * Pure newsletter-subscribe handler. Same fn used by the Cloudflare Worker
 * entry (prod) and Vitest unit tests.
 *
 * Flow: CORS preflight → honeypot → validate email → verify Turnstile → Kit.
 */
export async function handleSubscribe(
  request: Request,
  deps: HandlerDeps,
): Promise<Response> {
  const origin = deps.allowedOrigin ?? 'https://nguyennlt.com';

  if (request.method === 'OPTIONS') {
    return new Response(null, { status: 204, headers: corsHeaders(origin) });
  }
  if (request.method !== 'POST') {
    return json({ ok: false, reason: 'method_not_allowed' }, 405, origin);
  }

  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return json({ ok: false, reason: 'invalid_json' }, 400, origin);
  }

  // Honeypot: silent success if bot filled hidden field
  if (typeof body.website === 'string' && body.website.length > 0) {
    return json({ ok: true, bot: true }, 200, origin);
  }

  const email = typeof body.email === 'string' ? body.email.trim() : '';
  if (!EMAIL_RE.test(email)) {
    return json({ ok: false, reason: 'invalid_email' }, 400, origin);
  }

  if (!deps.skipTurnstile) {
    const token = typeof body.token === 'string' ? body.token : '';
    if (!token) {
      return json({ ok: false, reason: 'missing_token' }, 400, origin);
    }
    const ok = await verifyTurnstile(token, deps.turnstileSecret, deps.fetcher);
    if (!ok) {
      return json({ ok: false, reason: 'turnstile_failed' }, 400, origin);
    }
  }

  const result = await addSubscriber({
    email,
    formId: deps.kitFormId,
    apiKey: deps.kitApiKey,
    fetcher: deps.fetcher,
  });

  if (!result.ok) {
    return json({ ok: false, reason: result.reason ?? 'kit_failed' }, 502, origin);
  }

  return json({ ok: true, duplicate: result.reason === 'duplicate' }, 200, origin);
}
