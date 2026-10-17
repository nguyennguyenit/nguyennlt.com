import { exports } from "cloudflare:workers";
import { expect } from "vitest";
import { signIdToken } from "./keys";
import { onToken } from "./msw";

export const BASE = "https://omnichannel.nguyennlt.com";
export const RESOURCE = `${BASE}/mcp`;

const b64url = (bytes: ArrayBuffer) => btoa(String.fromCharCode(...new Uint8Array(bytes))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");

/** Minimal cookie jar: carries the provider's binding cookies across redirects. */
export class Jar {
  private cookies = new Map<string, string>();
  store(res: Response): void {
    for (const c of res.headers.getSetCookie()) {
      const [pair] = c.split(";");
      const i = pair!.indexOf("=");
      this.cookies.set(pair!.slice(0, i).trim(), pair!.slice(i + 1).trim());
    }
  }
  header(): string {
    return [...this.cookies].map(([k, v]) => `${k}=${v}`).join("; ");
  }
}

export async function fetchWith(jar: Jar, url: string, init: RequestInit = {}): Promise<Response> {
  const headers = new Headers(init.headers);
  const cookie = jar.header();
  if (cookie) headers.set("cookie", cookie);
  const res = await exports.default.fetch(url, { ...init, headers, redirect: "manual" });
  jar.store(res);
  return res;
}

export async function register(clientName = "Test client", redirectUri = "https://client.example/cb"): Promise<{ clientId: string; redirectUri: string }> {
  const r = await exports.default.fetch(`${BASE}/register`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({
      client_name: clientName,
      redirect_uris: [redirectUri],
      token_endpoint_auth_method: "none",
      grant_types: ["authorization_code", "refresh_token"],
      response_types: ["code"],
    }),
  });
  expect(r.status).toBe(201);
  const body = await r.json<{ client_id: string }>();
  return { clientId: body.client_id, redirectUri };
}

export interface Pkce {
  verifier: string;
  challenge: string;
}
export async function pkce(): Promise<Pkce> {
  const verifier = `${crypto.randomUUID()}${crypto.randomUUID()}`.replaceAll("-", "");
  const challenge = b64url(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(verifier)));
  return { verifier, challenge };
}

export function authorizeUrl(client: { clientId: string; redirectUri: string }, challenge: string, scope = "mcp:read"): string {
  const u = new URL(`${BASE}/authorize`);
  u.search = new URLSearchParams({
    response_type: "code",
    client_id: client.clientId,
    redirect_uri: client.redirectUri,
    state: "client-state",
    code_challenge: challenge,
    code_challenge_method: "S256",
    scope,
    resource: RESOURCE,
  }).toString();
  return u.toString();
}

/** GET /authorize and pull the consent handle out of the form. */
export async function openConsent(jar: Jar, url: string): Promise<{ res: Response; html: string; handle: string }> {
  const res = await fetchWith(jar, url);
  const html = await res.text();
  const handle = /name="handle" value="([^"]+)"/.exec(html)?.[1] ?? "";
  return { res, html, handle };
}

export function postDecision(jar: Jar, handle: string, decision: "approve" | "deny"): Promise<Response> {
  return fetchWith(jar, `${BASE}/authorize`, {
    method: "POST",
    headers: { "content-type": "application/x-www-form-urlencoded", origin: BASE },
    body: new URLSearchParams({ handle, decision }).toString(),
  });
}

/** Full flow for `email`: DCR → consent → approve → Access (mocked) → callback → token. */
export async function obtainTokens(email: string, scope = "mcp:read"): Promise<{ bearer: string; refresh: string }> {
  const client = await register();
  const { verifier, challenge } = await pkce();
  const jar = new Jar();
  const { handle } = await openConsent(jar, authorizeUrl(client, challenge, scope));
  const upstream = new URL((await postDecision(jar, handle, "approve")).headers.get("location")!);
  onToken(() => signIdToken({ sub: crypto.randomUUID(), email }));
  const callback = await fetchWith(jar, `${BASE}/callback?code=c1&state=${encodeURIComponent(upstream.searchParams.get("state")!)}`);
  const code = new URL(callback.headers.get("location")!).searchParams.get("code");
  expect(code).toBeTruthy();
  const token = await exports.default.fetch(`${BASE}/token`, {
    method: "POST",
    headers: { "content-type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      grant_type: "authorization_code",
      code: code!,
      redirect_uri: client.redirectUri,
      client_id: client.clientId,
      code_verifier: verifier,
      resource: RESOURCE,
    }).toString(),
  });
  expect(token.status).toBe(200);
  const body = await token.json<{ access_token: string; refresh_token: string }>();
  return { bearer: body.access_token, refresh: body.refresh_token };
}
