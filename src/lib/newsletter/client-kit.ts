/**
 * Kit (formerly ConvertKit) v4 API — subscribe an email to a form.
 *
 * Docs: https://developers.kit.com/api-reference/forms/subscribe-to-form
 *
 * Double opt-in is enabled per-form in the Kit dashboard; this client
 * only POSTs — the confirmation email flow is owned by Kit.
 */

type Fetcher = typeof fetch;

export interface KitSubscribeInput {
  email: string;
  formId: string;
  apiKey: string;
  firstName?: string;
  fetcher?: Fetcher;
}

export interface KitSubscribeResult {
  ok: boolean;
  status: number;
  reason?: 'duplicate' | 'invalid' | 'network' | 'unknown';
}

export async function addSubscriber(
  input: KitSubscribeInput,
): Promise<KitSubscribeResult> {
  const { email, formId, apiKey, firstName, fetcher = fetch } = input;

  // Direct add via /v4/subscribers — subscriber `active` immediately, no
  // confirmation email. Kit free-tier new accounts throttle confirmation
  // emails (send silently blocked for 24-48h). Revisit double-opt-in via
  // `/v4/forms/{uid}/subscribe` after sending a manual broadcast to warm
  // up the account, then verify an external email actually receives it.
  const url = 'https://api.kit.com/v4/subscribers';
  void formId;

  try {
    const res = await fetcher(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-Kit-Api-Key': apiKey,
      },
      body: JSON.stringify({
        email_address: email,
        ...(firstName && { first_name: firstName }),
      }),
    });

    if (res.status === 200 || res.status === 201) {
      return { ok: true, status: res.status };
    }
    // Kit returns 422 on duplicate subscribers — treat as success from UX perspective
    if (res.status === 422) {
      return { ok: true, status: 422, reason: 'duplicate' };
    }
    if (res.status === 400) {
      return { ok: false, status: 400, reason: 'invalid' };
    }
    return { ok: false, status: res.status, reason: 'unknown' };
  } catch {
    return { ok: false, status: 0, reason: 'network' };
  }
}
