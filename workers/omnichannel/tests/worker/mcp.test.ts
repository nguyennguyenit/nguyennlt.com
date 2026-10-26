import { env, exports } from "cloudflare:workers";
import { afterEach, beforeAll, describe, expect, test, vi } from "vitest";
import { z } from "zod";
import { scanText } from "../../src/schema/patterns";
import type { WorkerEnv } from "../../src/worker/env";
import { guardedMcp } from "../../src/worker/mcp";
import { useAccessNetwork } from "./msw";
import { obtainTokens, RESOURCE } from "./oauth-flow";

useAccessNetwork();

const TOOLS = ["omni_overview", "omni_phase", "omni_channel", "omni_block", "omni_search", "omni_path", "omni_plan", "omni_audit", "omni_notes"];

interface RpcResult {
  status: number;
  text: string;
  message?: { result?: { tools?: { name: string; annotations?: { readOnlyHint?: boolean } }[]; structuredContent?: Record<string, never>; content?: { text: string }[]; protocolVersion?: string }; error?: unknown };
}

let nextId = 1;
async function rpc(bearer: string, method: string, params: Record<string, unknown> = {}): Promise<RpcResult> {
  const r = await exports.default.fetch(RESOURCE, {
    method: "POST",
    headers: {
      authorization: `Bearer ${bearer}`,
      // Direct Worker dispatch has no Host header; the edge always sends one and the MCP handler validates it.
      host: new URL(RESOURCE).host,
      "content-type": "application/json",
      accept: "application/json, text/event-stream",
      "mcp-protocol-version": "2025-06-18",
    },
    body: JSON.stringify({ jsonrpc: "2.0", id: nextId++, method, params }),
  });
  const text = await r.text();
  if (r.status !== 200) return { status: r.status, text };
  const data = (r.headers.get("content-type") ?? "").includes("text/event-stream")
    ? text.split("\n").filter((l) => l.startsWith("data:")).at(-1)!.slice(5)
    : text;
  return { status: r.status, text, message: JSON.parse(data) };
}

async function call(bearer: string, name: string, args: Record<string, unknown>) {
  const r = await rpc(bearer, "tools/call", { name, arguments: args });
  expect(r.status).toBe(200);
  const result = r.message!.result!;
  // Hygiene on the full wire text: no source trace, no internal flag.
  expect(scanText(r.text)).toEqual([]);
  expect(r.text).not.toContain('\\"rewritten\\"');
  expect(r.text).not.toContain('"rewritten"');
  expect(JSON.parse(result.content![0]!.text)).toEqual(result.structuredContent);
  return result.structuredContent as unknown as Record<string, any>;
}

describe("MCP over OAuth", () => {
  let bearer: string;
  beforeAll(async () => {
    ({ bearer } = await obtainTokens("member@test.vn"));
  });

  test("initialize and tools/list expose exactly nine read-only tools", async () => {
    const init = await rpc(bearer, "initialize", {
      protocolVersion: "2025-06-18",
      capabilities: {},
      clientInfo: { name: "test", version: "1.0.0" },
    });
    expect(init.status).toBe(200);
    expect(init.message!.result!.protocolVersion).toBeTruthy();
    const list = await rpc(bearer, "tools/list");
    const tools = list.message!.result!.tools!;
    expect(tools.map((t) => t.name).sort()).toEqual([...TOOLS].sort());
    for (const t of tools) expect(t.annotations?.readOnlyHint).toBe(true);
    expect(scanText(list.text)).toEqual([]);
  });

  test("omni_block resolves the CPAS anchor with a production deep link", async () => {
    const r = await call(bearer, "omni_block", { block: "Meta CPAS" });
    expect(r.block.id).toBe("p4-meta-cpas");
    expect(r.inputs).toHaveLength(4);
    expect(r.outputs).toHaveLength(2);
    expect(r.block.url).toBe("https://omnichannel.nguyennlt.com/?block=p4-meta-cpas");
  });

  test("omni_block reports ambiguous names", async () => {
    expect((await call(bearer, "omni_block", { block: "Meta Ads" })).error).toBe("ambiguous");
  });

  test("omni_audit with channels only is coverage mode without broken links", async () => {
    const r = await call(bearer, "omni_audit", { channels: [{ channel: "tiktok", status: "present" }, { channel: "zalo", status: "present" }] });
    expect(r.mode).toBe("coverage");
    expect(r.links.broken).toHaveLength(0);
  });

  test("omni_plan resolves channel names", async () => {
    expect((await call(bearer, "omni_plan", { channels: ["TikTok", "Zalo", "Website, email"] })).unknownChannels).toHaveLength(0);
  });

  test("omni_search ranks the CPAS block first", async () => {
    expect((await call(bearer, "omni_search", { q: "cpas" })).hits[0].id).toBe("p4-meta-cpas");
  });

  test("the remaining tools answer with objects", async () => {
    for (const [name, args] of [
      ["omni_overview", {}],
      ["omni_phase", { phase: "P4" }],
      ["omni_channel", { channel: "Meta" }],
      ["omni_path", { from: "tiktok", to: "website-email" }],
      ["omni_notes", { topic: "pháp lý" }],
    ] as const) {
      const r = await call(bearer, name, args);
      expect(typeof r).toBe("object");
      expect(Array.isArray(r)).toBe(false);
    }
  });

  test("a malformed bearer is 401", async () => {
    expect((await rpc("x", "tools/list")).status).toBe(401);
  });
});

describe("knowledge base tools", () => {
  test("only the owner gets kb_search and kb_read, and they answer end to end", async () => {
    const { bearer: member } = await obtainTokens("member@test.vn");
    const memberTools = (await rpc(member, "tools/list")).message!.result!.tools!.map((t) => t.name);
    expect(memberTools.filter((n) => n.startsWith("kb_"))).toEqual([]);

    const { bearer: owner } = await obtainTokens("owner@test.vn");
    const tools = (await rpc(owner, "tools/list")).message!.result!.tools!;
    expect(tools.map((t) => t.name).sort()).toEqual([...TOOLS, "kb_read", "kb_search"].sort());
    for (const t of tools) expect(t.annotations?.readOnlyHint).toBe(true);

    const search = await rpc(owner, "tools/call", { name: "kb_search", arguments: { q: "dataset capi", limit: 3 } });
    const { hits } = z.object({ hits: z.array(z.object({ ref: z.string() })).min(1) }).parse(search.message!.result!.structuredContent);
    const read = await rpc(owner, "tools/call", { name: "kb_read", arguments: { ref: hits[0]!.ref } });
    const note = z.object({ ref: z.string(), body: z.string().min(1) }).parse(read.message!.result!.structuredContent);
    expect(note.ref).toBe(hits[0]!.ref);
  });
});

describe("guardedMcp", () => {
  const request = () => new Request(RESOURCE, { method: "POST", body: "{}" });
  const ctx = (email: string, scope: string[]) => ({ props: { email }, auth: { token: "t", audience: RESOURCE, scope } }) as unknown as Parameters<typeof guardedMcp>[2];

  test("re-checks the allowlist on every request", async () => {
    const r = await guardedMcp(request(), { ...(env as WorkerEnv), ALLOWED_EMAILS: "owner@test.vn" }, ctx("member@test.vn", ["mcp:read"]));
    expect(r.status).toBe(403);
    expect(await r.json()).toEqual({ error: "forbidden" });
  });

  test("requires the mcp:read scope", async () => {
    const r = await guardedMcp(request(), env as WorkerEnv, ctx("member@test.vn", []));
    expect(r.status).toBe(403);
    expect(r.headers.get("www-authenticate")).toContain('error="insufficient_scope"');
  });
});

describe("token lifetime", () => {
  afterEach(() => vi.useRealTimers());

  test("an expired bearer is 401", async () => {
    const { bearer } = await obtainTokens("member@test.vn");
    expect((await rpc(bearer, "tools/list")).status).toBe(200);
    // ACCESS_TOKEN_TTL is 60 s in tests; move the clock past it instead of sleeping.
    vi.useFakeTimers({ toFake: ["Date"] });
    vi.setSystemTime(Date.now() + 61_000);
    expect((await rpc(bearer, "tools/list")).status).toBe(401);
  });
});
