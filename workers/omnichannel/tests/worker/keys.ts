import { importJWK, SignJWT, type JWTPayload } from "jose";
import keys from "./fixtures/keys.json";

export const TEAM = "https://team.test";
export const CLIENT_ID = "cid-test";
export const ISSUER = `${TEAM}/cdn-cgi/access/sso/oidc/${CLIENT_ID}`;
export const POLICY_AUD = "aud-test";

type KeyName = keyof typeof keys;

/** Public JWKS for one fixture key, as served by the mocked endpoints. */
export const jwksOf = (name: KeyName) => ({ keys: [keys[name].publicJwk] });

async function sign(name: KeyName, claims: JWTPayload, defaults: { iss: string; aud: string }): Promise<string> {
  const key = await importJWK(keys[name].privateJwk, "RS256");
  const now = Math.floor(Date.now() / 1000);
  return new SignJWT({ iat: now, exp: now + 600, iss: defaults.iss, aud: defaults.aud, ...claims })
    .setProtectedHeader({ alg: "RS256", kid: keys[name].kid })
    .sign(key);
}

/** A Cloudflare Access application token (`Cf-Access-Jwt-Assertion`). */
export function signAccessJwt(claims: JWTPayload, key: KeyName = "access"): Promise<string> {
  return sign(key, claims, { iss: TEAM, aud: POLICY_AUD });
}

/** An Access for SaaS OIDC id_token. */
export function signIdToken(claims: JWTPayload, key: KeyName = "saas"): Promise<string> {
  return sign(key, claims, { iss: ISSUER, aud: CLIENT_ID });
}

export const pastExp = () => Math.floor(Date.now() / 1000) - 3600;
