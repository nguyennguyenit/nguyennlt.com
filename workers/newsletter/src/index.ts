import { handleSubscribe } from '../../../src/lib/newsletter/handler';

export interface Env {
  KIT_API_KEY: string;
  KIT_FORM_ID: string;
  TURNSTILE_SECRET_KEY: string;
  ALLOWED_ORIGIN?: string;
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);
    if (!url.pathname.endsWith('/subscribe')) {
      return new Response('Not found', { status: 404 });
    }

    return handleSubscribe(request, {
      kitApiKey: env.KIT_API_KEY,
      kitFormId: env.KIT_FORM_ID,
      turnstileSecret: env.TURNSTILE_SECRET_KEY,
      skipTurnstile: false,
      allowedOrigin: env.ALLOWED_ORIGIN ?? 'https://nguyennlt.com',
    });
  },
};
