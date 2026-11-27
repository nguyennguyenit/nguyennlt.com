import framework from "../../generated/framework.json";
import { requireAccess } from "./access";
import type { WorkerEnv } from "./env";
import { forbidden, json } from "./http";

const FRAMEWORK_BODY = JSON.stringify(framework);

/** `GET /api/framework`: the public data, only behind Access + allowlist (never a static asset). */
export async function handleFramework(request: Request, env: WorkerEnv): Promise<Response> {
  await requireAccess(request, env);
  return new Response(FRAMEWORK_BODY, {
    headers: { "content-type": "application/json; charset=utf-8", "cache-control": "private, no-store" },
  });
}

/**
 * `POST /admin/revoke` `{ "email": "<e>" }`: revokes every OAuth grant of that user.
 * Owner only, behind Access; JSON + same-Origin so a cross-site form cannot trigger it.
 */
export async function handleRevoke(request: Request, env: WorkerEnv): Promise<Response> {
  const { email: caller } = await requireAccess(request, env);
  if (!env.OWNER_EMAIL || caller !== env.OWNER_EMAIL.trim().toLowerCase()) return forbidden();
  if (request.headers.get("origin") !== env.PUBLIC_BASE_URL) return forbidden();
  if (!(request.headers.get("content-type") ?? "").toLowerCase().startsWith("application/json")) {
    return json({ error: "unsupported_media_type" }, 415);
  }
  const body: unknown = await request.json().catch(() => undefined);
  const email = body && typeof body === "object" && "email" in body ? body.email : undefined;
  if (typeof email !== "string" || !email.includes("@")) return json({ error: "invalid_email" }, 400);

  const userId = encodeURIComponent(email.trim().toLowerCase());
  let revoked = 0;
  let cursor: string | undefined;
  do {
    const page = await env.OAUTH_PROVIDER.listUserGrants(userId, { cursor });
    for (const grant of page.items) {
      await env.OAUTH_PROVIDER.revokeGrant(grant.id, userId);
      revoked++;
    }
    cursor = page.cursor;
  } while (cursor);
  return json({ revoked });
}
