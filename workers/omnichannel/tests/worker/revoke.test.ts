import { exports } from "cloudflare:workers";
import { describe, expect, test } from "vitest";
import { signAccessJwt } from "./keys";
import { useAccessNetwork } from "./msw";
import { BASE, obtainTokens, RESOURCE } from "./oauth-flow";

useAccessNetwork();

async function revoke(email: string, opts: { as?: string; origin?: string; contentType?: string } = {}) {
  return exports.default.fetch(`${BASE}/admin/revoke`, {
    method: "POST",
    headers: {
      "cf-access-jwt-assertion": await signAccessJwt({ email: opts.as ?? "owner@test.vn" }),
      origin: opts.origin ?? BASE,
      "content-type": opts.contentType ?? "application/json",
    },
    body: JSON.stringify({ email }),
  });
}

const toolsList = (bearer: string) =>
  exports.default.fetch(RESOURCE, {
    method: "POST",
    headers: {
      authorization: `Bearer ${bearer}`,
      host: new URL(RESOURCE).host,
      "content-type": "application/json",
      accept: "application/json, text/event-stream",
      "mcp-protocol-version": "2025-06-18",
    },
    body: JSON.stringify({ jsonrpc: "2.0", id: 1, method: "tools/list", params: {} }),
  });

describe("/admin/revoke", () => {
  test("the owner revokes a member's grants and the old bearer stops working", async () => {
    const { bearer } = await obtainTokens("member@test.vn");
    expect((await toolsList(bearer)).status).toBe(200);
    const r = await revoke("Member@Test.vn");
    expect(r.status).toBe(200);
    expect((await r.json<{ revoked: number }>()).revoked).toBeGreaterThanOrEqual(1);
    expect((await toolsList(bearer)).status).toBe(401);
  });

  test("a non-owner is refused", async () => {
    expect((await revoke("member@test.vn", { as: "member@test.vn" })).status).toBe(403);
  });

  test("a foreign Origin is refused", async () => {
    expect((await revoke("member@test.vn", { origin: "https://evil.example" })).status).toBe(403);
  });

  test("a form post is refused", async () => {
    const r = await revoke("member@test.vn", { contentType: "application/x-www-form-urlencoded" });
    expect([403, 415]).toContain(r.status);
  });

  test("no Access token is refused", async () => {
    const r = await exports.default.fetch(`${BASE}/admin/revoke`, {
      method: "POST",
      headers: { origin: BASE, "content-type": "application/json" },
      body: JSON.stringify({ email: "member@test.vn" }),
    });
    expect(r.status).toBe(403);
  });
});
