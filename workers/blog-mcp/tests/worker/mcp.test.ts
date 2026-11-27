import { exports } from "cloudflare:workers";
import { describe, expect, test } from "vitest";
import fixture from "../fixtures/posts.json";

const ENDPOINT = "https://nguyennlt.com/mcp";

interface RpcMessage {
  result?: {
    protocolVersion?: string;
    instructions?: string;
    tools?: { name: string; inputSchema?: { properties?: Record<string, unknown> }; annotations?: { readOnlyHint?: boolean } }[];
    isError?: boolean;
    content?: { type: string; text: string }[];
    structuredContent?: Record<string, any>;
  };
  error?: unknown;
}

let nextId = 1;
async function rpc(method: string, params: Record<string, unknown> = {}): Promise<RpcMessage> {
  const r = await exports.default.fetch(ENDPOINT, {
    method: "POST",
    headers: {
      host: "nguyennlt.com",
      "content-type": "application/json",
      accept: "application/json, text/event-stream",
      "mcp-protocol-version": "2025-06-18",
    },
    body: JSON.stringify({ jsonrpc: "2.0", id: nextId++, method, params }),
  });
  expect(r.status).toBe(200);
  const text = await r.text();
  const data = (r.headers.get("content-type") ?? "").includes("text/event-stream")
    ? text.split("\n").filter((l) => l.startsWith("data:")).at(-1)!.slice(5)
    : text;
  return JSON.parse(data);
}

async function call(name: string, args: Record<string, unknown>) {
  const { result } = await rpc("tools/call", { name, arguments: args });
  return result!;
}

describe("blog MCP", () => {
  test("initialize returns server instructions", async () => {
    const { result } = await rpc("initialize", { protocolVersion: "2025-06-18", capabilities: {}, clientInfo: { name: "test", version: "1.0.0" } });
    expect(result!.protocolVersion).toBeTruthy();
    expect(result!.instructions).toContain("search");
    expect(result!.instructions).toContain("url");
  });

  test("tools/list exposes search, list, get as read-only with schemas", async () => {
    const { result } = await rpc("tools/list");
    const tools = result!.tools!;
    expect(tools.map((t) => t.name).sort()).toEqual(["get", "list", "search"]);
    for (const t of tools) expect(t.annotations?.readOnlyHint).toBe(true);
    const by = Object.fromEntries(tools.map((t) => [t.name, Object.keys(t.inputSchema?.properties ?? {}).sort()]));
    expect(by).toEqual({ search: ["limit", "q"], list: ["category", "limit", "offset", "tag"], get: ["slug", "url"] });
  });

  test("search is diacritic-insensitive and returns text equal to structuredContent", async () => {
    const result = await call("search", { q: "dien thoai" });
    const sc = result.structuredContent!;
    expect(JSON.parse(result.content![0]!.text)).toEqual(sc);
    expect(sc.query).toBe("dien thoai");
    expect(sc.results.map((r: { slug: string }) => r.slug)).toEqual(["toi-uu-title-seo"]);
    const accentless = await call("search", { q: "agent loop la gi" });
    const hit = accentless.structuredContent!.results[0];
    expect(hit.title).toBe("Agent loop là gì? Vòng lặp giúp AI agent tự làm việc");
    expect(hit.url).toBe("https://nguyennlt.com/ai/agent-loop-la-gi/");
    expect(hit.markdownUrl).toBe("https://nguyennlt.com/ai/agent-loop-la-gi.md");
    expect(hit.excerpt).not.toContain("<mark>");
    expect(hit).not.toHaveProperty("body");
  });

  test("search ranks a title phrase above a body phrase and falls back to single words", async () => {
    const title = await call("search", { q: "title seo" });
    expect(title.structuredContent!.results[0].slug).toBe("toi-uu-title-seo");
    const loose = await call("search", { q: "email chuoi" });
    expect(loose.structuredContent!.results.map((r: { slug: string }) => r.slug)).toContain("chien-luoc-email-marketing");
    const none = await call("search", { q: "kubernetes" });
    expect(none.structuredContent!.results).toEqual([]);
  });

  test("search caps and validates limit", async () => {
    const one = await call("search", { q: "seo", limit: 1 });
    expect(one.structuredContent!.results).toHaveLength(1);
    const over = await call("search", { q: "seo", limit: 21 });
    expect(over.isError).toBe(true);
    expect(over.content![0]!.text).toMatch(/limit/i);
    expect(over.structuredContent?.results).toBeUndefined();
  });

  test("search rejects a query over 200 characters and answers a 200-character multi-word query normally", async () => {
    const tooLong = await call("search", { q: "a".repeat(201) });
    expect(tooLong.isError).toBe(true);
    expect(tooLong.content![0]!.text).toMatch(/q/);
    expect(tooLong.content![0]!.text).toMatch(/200/);
    expect(tooLong.structuredContent?.results).toBeUndefined();

    const q = Array.from({ length: 40 }, (_, i) => `seo${i}`).join(" ").slice(0, 200);
    expect(q).toHaveLength(200);
    const ok = await call("search", { q });
    expect(ok.isError).toBeUndefined();
    expect(ok.structuredContent!.query).toBe(q.trim());
    expect(Array.isArray(ok.structuredContent!.results)).toBe(true);
  });

  test("list and get reject over-long tag, url and slug", async () => {
    const long = "a".repeat(301);
    for (const [name, args] of [["list", { tag: long }], ["get", { slug: long }], ["get", { url: long }]] as const) {
      const r = await call(name, args);
      expect(r.isError).toBe(true);
      expect(r.content![0]!.text).toMatch(/300/);
    }
  });

  test("JSON-RPC batches are rejected with 400/-32600; a single call still works", async () => {
    const headers = { host: "nguyennlt.com", "content-type": "application/json", accept: "application/json, text/event-stream", "mcp-protocol-version": "2025-06-18" };
    const msg = (id: number) => ({ jsonrpc: "2.0", id, method: "tools/call", params: { name: "search", arguments: { q: "seo" } } });
    for (const url of [ENDPOINT, `${ENDPOINT}/`]) {
      const r = await exports.default.fetch(url, { method: "POST", headers, body: JSON.stringify([msg(1), msg(2)]) });
      expect(r.status).toBe(400);
      const body = (await r.json()) as { error: { code: number; message: string } };
      expect(body.error.code).toBe(-32600);
      expect(body.error.message).toMatch(/batch/i);
    }
    expect((await call("search", { q: "seo" })).isError).toBeUndefined();
    const slash = await exports.default.fetch(`${ENDPOINT}/`, { method: "POST", headers, body: JSON.stringify(msg(9)) });
    expect(slash.status).toBe(200);
  });

  test("batch detection skips leading whitespace and a BOM; oversize single bodies are left to the SDK limit", async () => {
    const headers = { host: "nguyennlt.com", "content-type": "application/json", accept: "application/json, text/event-stream", "mcp-protocol-version": "2025-06-18" };
    const msg = JSON.stringify({ jsonrpc: "2.0", id: 1, method: "tools/call", params: { name: "search", arguments: { q: "seo" } } });
    for (const prefix of ["  \n\t", "\uFEFF", "\uFEFF \r\n"]) {
      const r = await exports.default.fetch(ENDPOINT, { method: "POST", headers, body: `${prefix}[${msg}]` });
      expect(r.status).toBe(400);
      expect(((await r.json()) as { error: { code: number } }).error.code).toBe(-32600);
    }
    const single = await exports.default.fetch(ENDPOINT, { method: "POST", headers, body: `\n ${msg}` });
    expect(single.status).toBe(200);

    const big = JSON.stringify({ jsonrpc: "2.0", id: 2, method: "tools/call", params: { name: "search", arguments: { q: "x" }, pad: "a".repeat(4 * 1024 * 1024 + 1024) } });
    const oversize = await exports.default.fetch(ENDPOINT, { method: "POST", headers, body: big });
    expect(oversize.status).toBe(413);
    expect(JSON.stringify(await oversize.json())).not.toContain("batch");
  });

  test("a body of >4 MB whitespace then {} is left to the SDK and gets 413, not the batch 400", async () => {
    const headers = { host: "nguyennlt.com", "content-type": "application/json", accept: "application/json, text/event-stream", "mcp-protocol-version": "2025-06-18" };
    const r = await exports.default.fetch(ENDPOINT, { method: "POST", headers, body: `${" ".repeat(4 * 1024 * 1024 + 1024)}{}` });
    expect(r.status).toBe(413);
    expect(JSON.stringify(await r.json())).not.toContain("batch");
  });

  test("list: newest first, filters, pagination, no body", async () => {
    const all = (await call("list", {})).structuredContent!;
    expect(all.total).toBe(fixture.posts.length);
    expect(all.posts.map((p: { slug: string }) => p.slug)).toEqual(fixture.posts.map((p) => p.slug));
    expect(all.posts[0]).not.toHaveProperty("body");

    const ai = (await call("list", { category: "ai" })).structuredContent!;
    expect(ai.total).toBe(2);
    expect(ai.posts.every((p: { categorySlug: string }) => p.categorySlug === "ai")).toBe(true);

    const tag = (await call("list", { tag: "ai agent" })).structuredContent!;
    expect(tag.posts.map((p: { slug: string }) => p.slug)).toEqual(["agent-loop-la-gi", "ai-trong-seo"]);
    const folded = (await call("list", { tag: "tu khoa" })).structuredContent!;
    expect(folded.posts.map((p: { slug: string }) => p.slug)).toEqual(["toi-uu-title-seo"]);

    const page = (await call("list", { limit: 2, offset: 1 })).structuredContent!;
    expect(page.total).toBe(fixture.posts.length);
    expect(page.posts.map((p: { slug: string }) => p.slug)).toEqual([fixture.posts[1]!.slug, fixture.posts[2]!.slug]);
    expect((await call("list", { offset: 99 })).structuredContent!.posts).toEqual([]);
  });

  test("list rejects limit above 50", async () => {
    const r = await call("list", { limit: 51 });
    expect(r.isError).toBe(true);
    expect(r.content![0]!.text).toMatch(/limit/i);
    expect(r.structuredContent?.posts).toBeUndefined();
  });

  test("get by slug, category/slug and every url form returns the full post", async () => {
    const expected = fixture.posts[0]!;
    for (const args of [
      { slug: "agent-loop-la-gi" },
      { slug: "ai/agent-loop-la-gi" },
      { url: "https://nguyennlt.com/ai/agent-loop-la-gi/" },
      { url: "https://nguyennlt.com/ai/agent-loop-la-gi" },
      { url: "https://nguyennlt.com/ai/agent-loop-la-gi.md" },
    ]) {
      const result = await call("get", args);
      expect(result.isError).toBeUndefined();
      expect(result.structuredContent!.url).toBe(expected.url);
      expect(result.structuredContent!.body).toBe(expected.body);
      expect(JSON.parse(result.content![0]!.text)).toEqual(result.structuredContent);
    }
  });

  test("get unknown or malformed input is a tool error that explains how to find slugs", async () => {
    for (const args of [{ slug: "khong-co" }, { slug: "seo/agent-loop-la-gi" }, { url: "https://example.com/ai/agent-loop-la-gi/" }, {}]) {
      const result = await call("get", args);
      expect(result.isError).toBe(true);
      expect(result.content![0]!.text).toContain("`search`");
      expect(result.content![0]!.text).toContain("`list`");
    }
  });

  test("root points to the connect page; other paths are JSON 404", async () => {
    const root = await exports.default.fetch("https://nguyennlt-blog-mcp.nguyennlt-ncc.workers.dev/");
    expect(root.status).toBe(200);
    expect(await root.json()).toMatchObject({ mcp: "https://nguyennlt.com/mcp", docs: "https://nguyennlt.com/ket-noi-mcp" });
    for (const path of ["/nope", "/mcp/extra", "/mcpx"]) {
      const r = await exports.default.fetch(`https://nguyennlt.com${path}`);
      expect(r.status).toBe(404);
      expect(r.headers.get("content-type")).toContain("application/json");
      expect(await r.json()).toMatchObject({ error: "not_found" });
    }
  });
});
