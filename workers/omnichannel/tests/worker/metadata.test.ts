import { exports } from "cloudflare:workers";
import { describe, expect, test } from "vitest";

const BASE = "https://omnichannel.nguyennlt.com";

describe("discovery and challenge", () => {
  test("POST /mcp without a token is 401 with resource_metadata", async () => {
    const r = await exports.default.fetch(`${BASE}/mcp`, {
      method: "POST",
      headers: { "content-type": "application/json", accept: "application/json, text/event-stream" },
      body: JSON.stringify({ jsonrpc: "2.0", id: 1, method: "tools/list" }),
    });
    expect(r.status).toBe(401);
    expect(r.headers.get("www-authenticate")).toContain(
      `resource_metadata="${BASE}/.well-known/oauth-protected-resource/mcp"`,
    );
  });

  test("protected resource metadata names the canonical resource", async () => {
    const r = await exports.default.fetch(`${BASE}/.well-known/oauth-protected-resource/mcp`);
    expect(r.status).toBe(200);
    const body = await r.json<{ resource: string; authorization_servers: string[]; scopes_supported: string[] }>();
    expect(body.resource).toBe(`${BASE}/mcp`);
    expect(body.authorization_servers[0]).toBe(BASE);
    expect(body.scopes_supported).toEqual(["mcp:read"]);
  });

  test("authorization server metadata requires S256 and returns iss", async () => {
    const r = await exports.default.fetch(`${BASE}/.well-known/oauth-authorization-server`);
    const body = await r.json<{ issuer: string; code_challenge_methods_supported: string[]; authorization_response_iss_parameter_supported: boolean }>();
    expect(body.issuer).toBe(BASE);
    expect(body.code_challenge_methods_supported).toEqual(["S256"]);
    expect(body.authorization_response_iss_parameter_supported).toBe(true);
  });
});

describe("origin guard", () => {
  test.each(["https://evil.example/mcp", "http://localhost:8788/mcp", "http://localhost:8788/.well-known/oauth-authorization-server"])(
    "%s is 404",
    async (url) => {
      const r = await exports.default.fetch(url);
      expect(r.status).toBe(404);
    },
  );
});
