import { exports } from "cloudflare:workers";
import { describe, expect, test } from "vitest";
import { authorizeUrl, BASE, Jar, openConsent, pkce, postDecision, register } from "./oauth-flow";
import { useAccessNetwork } from "./msw";

useAccessNetwork();

describe("consent page", () => {
  test("escapes the client name, shows the redirect host and offers approve and deny", async () => {
    const client = await register("<script>alert(1)</script>", "https://attacker.example/cb");
    const { res, html, handle } = await openConsent(new Jar(), authorizeUrl(client, (await pkce()).challenge));
    expect(res.status).toBe(200);
    expect(res.headers.get("content-type")).toContain("text/html");
    expect(html).toMatch(/<strong>[^<]*attacker\.example[^<]*<\/strong>/);
    expect(html).toContain("&lt;script&gt;");
    expect(html).not.toContain("<script>alert");
    expect(html).toContain('value="approve"');
    expect(html).toContain('value="deny"');
    expect(html).toContain("tự đăng ký, chưa xác minh");
    expect(handle).not.toBe("");
  });

  test("warns when the redirect goes to a local app", async () => {
    const client = await register("Local tool", "http://localhost:9999/cb");
    const { html } = await openConsent(new Jar(), authorizeUrl(client, (await pkce()).challenge));
    expect(html).toContain("Ứng dụng chạy trên máy cục bộ");
  });

  test("deny redirects back to the client with access_denied", async () => {
    const client = await register("Deny me", "https://client.example/cb");
    const jar = new Jar();
    const { handle } = await openConsent(jar, authorizeUrl(client, (await pkce()).challenge));
    const r = await postDecision(jar, handle, "deny");
    expect(r.status).toBe(302);
    const location = new URL(r.headers.get("location")!);
    expect(location.origin + location.pathname).toBe("https://client.example/cb");
    expect(location.searchParams.get("error")).toBe("access_denied");
    expect(location.searchParams.get("state")).toBe("client-state");
  });

  test("a replayed handle is refused", async () => {
    const client = await register();
    const jar = new Jar();
    const { handle } = await openConsent(jar, authorizeUrl(client, (await pkce()).challenge));
    await postDecision(jar, handle, "deny");
    const again = await postDecision(jar, handle, "deny");
    expect(again.status).toBeGreaterThanOrEqual(400);
  });

  test("a POST that is not a form is a 400, not a server error", async () => {
    const r = await exports.default.fetch(`${BASE}/authorize`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ decision: "approve" }),
    });
    expect(r.status).toBe(400);
  });
});
