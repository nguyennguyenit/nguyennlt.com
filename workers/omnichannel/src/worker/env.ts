import type { OAuthHelpers } from "@cloudflare/workers-oauth-provider";

/** Generated `Env` plus secrets (Phase 7 `wrangler secret put`) and dev/test-only knobs. */
export type WorkerEnv = Env & {
  ACCESS_CLIENT_ID: string;
  ACCESS_CLIENT_SECRET: string;
  /** Comma-separated, lowercase. Missing or empty → nobody is allowed. */
  ALLOWED_EMAILS?: string;
  OWNER_EMAIL?: string;
  /** "1" only in `.dev.vars`: accepts the localhost origin. */
  DEV?: string;
  /** Seconds; unset in production (3600). */
  ACCESS_TOKEN_TTL?: string;
  /** Injected by OAuthProvider into the default and API handlers. */
  OAUTH_PROVIDER: OAuthHelpers;
};

export function allowedEmails(env: Pick<WorkerEnv, "ALLOWED_EMAILS">): Set<string> {
  return new Set(
    (env.ALLOWED_EMAILS ?? "")
      .split(",")
      .map((e) => e.trim().toLowerCase())
      .filter((e) => e.length > 0),
  );
}

export function isAllowed(email: unknown, env: Pick<WorkerEnv, "ALLOWED_EMAILS">): boolean {
  return typeof email === "string" && email.length > 0 && allowedEmails(env).has(email.trim().toLowerCase());
}

export function isOwner(email: unknown, env: Pick<WorkerEnv, "OWNER_EMAIL">): boolean {
  const owner = env.OWNER_EMAIL?.trim().toLowerCase();
  return typeof email === "string" && !!owner && email.trim().toLowerCase() === owner;
}
