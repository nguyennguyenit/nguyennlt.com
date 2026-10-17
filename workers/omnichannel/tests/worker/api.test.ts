import { exports } from "cloudflare:workers";
import { describe, expect, test } from "vitest";
import { scanText } from "../../src/schema/patterns";
import { pastExp, signAccessJwt } from "./keys";
import { useAccessNetwork } from "./msw";

useAccessNetwork();

const URL_ = "https://omnichannel.nguyennlt.com/api/framework";
const get = (jwt?: string) => exports.default.fetch(URL_, { headers: jwt ? { "cf-access-jwt-assertion": jwt } : {} });

describe("/api/framework", () => {
  test("no Access header is 403", async () => {
    expect((await get()).status).toBe(403);
  });

  test.each([
    ["an unknown signer", () => signAccessJwt({ email: "member@test.vn" }, "rogue")],
    ["a wrong audience", () => signAccessJwt({ email: "member@test.vn", aud: "other-aud" })],
    ["a wrong issuer", () => signAccessJwt({ email: "member@test.vn", iss: "https://other.test" })],
    ["an expired token", () => signAccessJwt({ email: "member@test.vn", exp: pastExp() })],
    ["a non-allowlisted email", () => signAccessJwt({ email: "stranger@test.vn" })],
  ])("%s is 403", async (_name, jwt) => {
    expect((await get(await jwt())).status).toBe(403);
  });

  test("an allowlisted member gets the clean framework, never cached", async () => {
    const r = await get(await signAccessJwt({ email: "member@test.vn" }));
    expect(r.status).toBe(200);
    expect(r.headers.get("content-type")).toContain("application/json");
    expect(r.headers.get("cache-control")).toBe("private, no-store");
    const text = await r.text();
    const data = JSON.parse(text) as { blocks: unknown[]; links: unknown[] };
    expect(data.blocks).toHaveLength(69);
    expect(data.links).toHaveLength(219);
    expect(scanText(text)).toEqual([]);
    expect(text).not.toContain('"rewritten"');
  });
});
