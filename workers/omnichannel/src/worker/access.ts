import { jwtVerify } from "jose";
import { isAllowed, type WorkerEnv } from "./env";
import { forbidden } from "./http";
import { remoteJwks } from "./jwks";

/**
 * Verifies the Cloudflare Access application token (`Cf-Access-Jwt-Assertion`): signature,
 * issuer (team domain), audience (policy AUD), expiry, and the email allowlist.
 * `ctx.access` is unavailable on Workers with Static Assets, so the header is the only source.
 * @throws Response 403 on any failure
 */
export async function requireAccess(request: Request, env: WorkerEnv): Promise<{ email: string }> {
  const token = request.headers.get("cf-access-jwt-assertion");
  if (!token) throw forbidden();
  let email: unknown;
  try {
    const { payload } = await jwtVerify(token, remoteJwks(`${env.ACCESS_TEAM_DOMAIN}/cdn-cgi/access/certs`), {
      issuer: env.ACCESS_TEAM_DOMAIN,
      audience: env.POLICY_AUD,
      algorithms: ["RS256"],
    });
    email = payload.email;
  } catch {
    throw forbidden();
  }
  if (typeof email !== "string" || !isAllowed(email, env)) throw forbidden();
  return { email: email.toLowerCase() };
}
