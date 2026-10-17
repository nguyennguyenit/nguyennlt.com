import { exports } from "cloudflare:workers";
import { describe, expect, test } from "vitest";
import { CLIENT_ID, ISSUER, pastExp, signIdToken, TEAM } from "./keys";
import { onToken, seen, useAccessNetwork } from "./msw";
import { authorizeUrl, BASE, fetchWith, Jar, obtainTokens, openConsent, pkce, postDecision, register, RESOURCE } from "./oauth-flow";

useAccessNetwork();

/** Approves consent and returns the upstream redirect plus the jar holding the binding cookie. */
async function toUpstream() {
  const client = await register();
  const p = await pkce();
  const jar = new Jar();
  const { handle } = await openConsent(jar, authorizeUrl(client, p.challenge));
  const res = await postDecision(jar, handle, "approve");
  return { client, p, jar, res };
}

async function callbackWith(idToken: () => Promise<string>, state?: string) {
  const { jar, res } = await toUpstream();
  onToken(idToken);
  const upstreamState = new URL(res.headers.get("location")!).searchParams.get("state")!;
  return fetchWith(jar, `${BASE}/callback?code=c1&state=${encodeURIComponent(state ?? upstreamState)}`);
}

function expectNoCode(r: Response) {
  const location = r.headers.get("location");
  if (location) expect(new URL(location).searchParams.get("code")).toBeNull();
  else expect(r.status).toBeGreaterThanOrEqual(400);
}

describe("login via Access for SaaS", () => {
  test("approve redirects to the Access authorization endpoint with PKCE", async () => {
    const { res } = await toUpstream();
    expect(res.status).toBe(302);
    const u = new URL(res.headers.get("location")!);
    expect(`${u.origin}${u.pathname}`).toBe(`${ISSUER}/authorization`);
    expect(u.searchParams.get("client_id")).toBe(CLIENT_ID);
    expect(u.searchParams.get("response_type")).toBe("code");
    expect(u.searchParams.get("code_challenge_method")).toBe("S256");
    expect(u.searchParams.get("code_challenge")).toBeTruthy();
    expect(u.searchParams.get("redirect_uri")).toBe(`${BASE}/callback`);
    expect(u.search).toContain("scope=openid+email");
    expect(u.searchParams.get("state")).toBeTruthy();
  });

  test("happy path issues a code, then access and refresh tokens", async () => {
    const { bearer, refresh } = await obtainTokens("member@test.vn");
    expect(bearer).toBeTruthy();
    expect(refresh).toBeTruthy();
    // The token exchange used PKCE and the confidential client credentials.
    const sent = seen.tokenRequests.at(-1)!;
    expect(sent.get("grant_type")).toBe("authorization_code");
    expect(sent.get("code")).toBe("c1");
    expect(sent.get("code_verifier")).toBeTruthy();
    expect(sent.get("client_id")).toBe(CLIENT_ID);
    expect(sent.get("client_secret")).toBe("secret-test");
  });

  test("the callback returns code and iss to the client", async () => {
    const r = await callbackWith(() => signIdToken({ sub: crypto.randomUUID(), email: "member@test.vn" }));
    expect(r.status).toBe(302);
    const u = new URL(r.headers.get("location")!);
    expect(u.searchParams.get("code")).toBeTruthy();
    expect(u.searchParams.get("iss")).toBe(BASE);
    expect(u.searchParams.get("state")).toBe("client-state");
  });

  test.each([
    ["a wrong audience", () => signIdToken({ sub: "u", email: "member@test.vn", aud: "other" })],
    ["another client's issuer", () => signIdToken({ sub: "u", email: "member@test.vn", iss: `${TEAM}/cdn-cgi/access/sso/oidc/other-client` })],
    ["an expired id_token", () => signIdToken({ sub: "u", email: "member@test.vn", exp: pastExp() })],
    ["an unknown signer", () => signIdToken({ sub: "u", email: "member@test.vn" }, "rogue")],
  ])("%s issues no code", async (_name, idToken) => {
    expectNoCode(await callbackWith(idToken));
  });

  test("a non-allowlisted email is 403 with no code", async () => {
    const r = await callbackWith(() => signIdToken({ sub: "u", email: "stranger@test.vn" }));
    expect(r.status).toBe(403);
    expectNoCode(r);
  });

  test("a mismatched state is refused", async () => {
    const r = await callbackWith(() => signIdToken({ sub: "u", email: "member@test.vn" }), "forged-state");
    expectNoCode(r);
    expect(seen.tokenRequests).toHaveLength(0);
  });

  test("the token is bound to the MCP resource", async () => {
    const { bearer } = await obtainTokens("owner@test.vn");
    const r = await exports.default.fetch(RESOURCE, {
      method: "POST",
      headers: { authorization: `Bearer ${bearer}`, "content-type": "application/json", accept: "application/json, text/event-stream" },
      body: JSON.stringify({ jsonrpc: "2.0", id: 1, method: "ping" }),
    });
    expect(r.status).not.toBe(401);
  });
});
