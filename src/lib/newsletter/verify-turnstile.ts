const TURNSTILE_VERIFY_URL =
  'https://challenges.cloudflare.com/turnstile/v0/siteverify';

type Fetcher = typeof fetch;

interface TurnstileResponse {
  success: boolean;
  'error-codes'?: string[];
}

/**
 * Verify a Cloudflare Turnstile token with CF's siteverify endpoint.
 * Returns `true` on success, `false` on any failure (network, invalid, etc.).
 *
 * In dev (`skipTurnstile: true` in handler deps), this is bypassed upstream —
 * this fn itself always performs the network call when invoked.
 */
export async function verifyTurnstile(
  token: string,
  secret: string,
  fetcher: Fetcher = fetch,
): Promise<boolean> {
  if (!token || !secret) return false;

  try {
    const form = new URLSearchParams();
    form.set('secret', secret);
    form.set('response', token);

    const res = await fetcher(TURNSTILE_VERIFY_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: form.toString(),
    });

    if (!res.ok) return false;
    const json = (await res.json()) as TurnstileResponse;
    return json.success === true;
  } catch {
    return false;
  }
}
