import { AuthorizationError, authorizationErrorRedirect } from "@cloudflare/workers-oauth-provider";
import { jwtVerify } from "jose";
import { renderConsent } from "./consent";
import { isAllowed, type WorkerEnv } from "./env";
import { remoteJwks } from "./jwks";

const text = (body: string, status: number) =>
  new Response(body, { status, headers: { "content-type": "text/plain; charset=utf-8", "cache-control": "no-store" } });

/**
 * Invalid, expired or replayed requests (unknown client, bad redirect, used handle or state,
 * malformed form) get a local 400 page, never a redirect to an unvalidated URI. Only the
 * provider's own validation messages are shown; other errors stay generic.
 */
function authorizationFailure(e: unknown): Response {
  const detail = e instanceof AuthorizationError ? `: ${e.message}` : ".";
  return text(`Yêu cầu cấp quyền không hợp lệ${detail}`, 400);
}

interface UpstreamData {
  verifier: string;
}

/** Access for SaaS OIDC issuer for this Worker's SaaS application. */
const issuer = (env: WorkerEnv) => `${env.ACCESS_TEAM_DOMAIN}/cdn-cgi/access/sso/oidc/${env.ACCESS_CLIENT_ID}`;
const callbackUrl = (request: Request) => `${new URL(request.url).origin}/callback`;

const base64url = (bytes: Uint8Array) => btoa(String.fromCharCode(...bytes)).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");

function randomVerifier(): string {
  return base64url(crypto.getRandomValues(new Uint8Array(32)));
}

async function s256(verifier: string): Promise<string> {
  return base64url(new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(verifier))));
}

/** `GET /authorize`: validate the request and render the consent page. */
export async function showConsent(request: Request, env: WorkerEnv): Promise<Response> {
  try {
    const authRequest = await env.OAUTH_PROVIDER.parseAuthRequest(request);
    const description = await env.OAUTH_PROVIDER.describeConsent(authRequest);
    const { handle, headers } = await env.OAUTH_PROVIDER.beginConsent(authRequest);
    headers.set("content-type", "text/html; charset=utf-8");
    headers.set("cache-control", "no-store");
    return new Response(renderConsent(description, handle), { headers });
  } catch (e) {
    return authorizationFailure(e);
  }
}

/** `POST /authorize`: the consent form decision. */
export async function decideConsent(request: Request, env: WorkerEnv): Promise<Response> {
  try {
    const form = await request.formData();
    const handle = String(form.get("handle") ?? "");
    const decision = form.get("decision");
    if (decision === "deny") {
      const { headers } = await env.OAUTH_PROVIDER.denyConsent(request, handle);
      return new Response(null, { status: 302, headers });
    }
    if (decision !== "approve") return text("Quyết định không hợp lệ.", 400);
    const approved = await env.OAUTH_PROVIDER.approveConsent(request, handle);
    const verifier = randomVerifier();
    const { state, headers } = await env.OAUTH_PROVIDER.beginUpstream(approved.request, {
      data: { verifier } satisfies UpstreamData,
      headers: approved.headers,
    });
    const upstream = new URL(`${issuer(env)}/authorization`);
    upstream.search = new URLSearchParams({
      client_id: env.ACCESS_CLIENT_ID,
      response_type: "code",
      scope: "openid email",
      redirect_uri: callbackUrl(request),
      state,
      code_challenge: await s256(verifier),
      code_challenge_method: "S256",
    }).toString();
    headers.set("location", upstream.toString());
    return new Response(null, { status: 302, headers });
  } catch (e) {
    return authorizationFailure(e);
  }
}

/**
 * `GET /callback`: exchange the Access code, verify the id_token (signature, iss, aud, exp),
 * re-check the allowlist, then issue our own authorization code. Grants are keyed by email so
 * `/admin/revoke` can find them; props carry only `{ email }`.
 */
export async function finishLogin(request: Request, env: WorkerEnv): Promise<Response> {
  let resumed;
  try {
    resumed = await env.OAUTH_PROVIDER.finishUpstream<UpstreamData>(request);
  } catch (e) {
    return authorizationFailure(e);
  }
  const { request: authRequest, data, headers } = resumed;
  const params = new URL(request.url).searchParams;
  const code = params.get("code");
  const deny = (description: string) => {
    headers.set("location", authorizationErrorRedirect(authRequest, "access_denied", description));
    return new Response(null, { status: 302, headers });
  };
  if (params.get("error") || !code) return deny("Đăng nhập không thành công.");

  let tokenResponse: Response;
  try {
    tokenResponse = await fetch(`${issuer(env)}/token`, {
      method: "POST",
      headers: { "content-type": "application/x-www-form-urlencoded", accept: "application/json" },
      body: new URLSearchParams({
        grant_type: "authorization_code",
        code,
        redirect_uri: callbackUrl(request),
        client_id: env.ACCESS_CLIENT_ID,
        client_secret: env.ACCESS_CLIENT_SECRET,
        code_verifier: data.verifier,
      }),
    });
  } catch {
    return deny("Không kết nối được máy chủ đăng nhập.");
  }
  if (!tokenResponse.ok) return deny("Không đổi được mã đăng nhập.");
  const tokens: unknown = await tokenResponse.json().catch(() => undefined);
  const idToken = tokens && typeof tokens === "object" && "id_token" in tokens ? tokens.id_token : undefined;
  if (typeof idToken !== "string") return deny("Thiếu id_token.");

  let email: unknown;
  try {
    const { payload } = await jwtVerify(idToken, remoteJwks(`${issuer(env)}/jwks`), {
      issuer: issuer(env),
      audience: env.ACCESS_CLIENT_ID,
      algorithms: ["RS256"],
    });
    email = payload.email;
  } catch {
    return deny("id_token không hợp lệ.");
  }
  if (typeof email !== "string" || !isAllowed(email, env)) return text("Email này không có quyền truy cập.", 403);

  const normalized = email.toLowerCase();
  const { redirectTo } = await env.OAUTH_PROVIDER.completeAuthorization({
    request: authRequest,
    userId: encodeURIComponent(normalized),
    metadata: {},
    scope: authRequest.scope,
    props: { email: normalized },
  });
  headers.set("location", redirectTo);
  return new Response(null, { status: 302, headers });
}
