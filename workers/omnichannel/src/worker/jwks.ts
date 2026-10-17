import { createRemoteJWKSet, type JWTVerifyGetKey } from "jose";

// One remote key set per URL for the isolate's lifetime; jose caches keys and refetches on unknown `kid`.
const cache = new Map<string, JWTVerifyGetKey>();

export function remoteJwks(url: string): JWTVerifyGetKey {
  let jwks = cache.get(url);
  if (!jwks) {
    jwks = createRemoteJWKSet(new URL(url));
    cache.set(url, jwks);
  }
  return jwks;
}
