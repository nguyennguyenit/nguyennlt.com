import { DEFAULT_MAX_REQUEST_BODY_SIZE } from "@modelcontextprotocol/server";
import { mcp } from "./mcp";

const json = (body: object, status: number) => Response.json(body, { status, headers: { "cache-control": "no-store" } });

/** UTF-8 BOM bytes and JSON whitespace: skipped before the first significant byte. */
const SKIPPABLE = new Set([0xef, 0xbb, 0xbf, 0x20, 0x09, 0x0a, 0x0d]);

/**
 * True when a POST body is a JSON-RPC batch, i.e. its first significant byte is `[`.
 * Bounded scan: reads a clone chunk by chunk, stops at that byte or after the SDK's body-size limit
 * (the handler then rejects an oversize body itself), and cancels the clone. The original stays intact.
 */
async function isBatch(request: Request): Promise<boolean> {
  if (request.method !== "POST" || !request.body) return false;
  const reader = request.clone().body!.getReader();
  let scanned = 0;
  try {
    for (;;) {
      const { done, value } = await reader.read();
      if (done) return false;
      for (const byte of value) {
        if (!SKIPPABLE.has(byte)) return byte === 0x5b;
      }
      scanned += value.byteLength;
      if (scanned > DEFAULT_MAX_REQUEST_BODY_SIZE) return false;
    }
  } finally {
    await reader.cancel().catch(() => {});
  }
}

const BATCH_REJECTED = { jsonrpc: "2.0", id: null, error: { code: -32600, message: "Invalid Request: JSON-RPC batching is not supported; send one request per POST." } };

export default {
  async fetch(request, env, ctx) {
    const { pathname } = new URL(request.url);
    if (pathname === "/mcp" || pathname === "/mcp/") {
      if (await isBatch(request)) return json(BATCH_REJECTED, 400);
      // The MCP handler matches the route exactly; tolerate the trailing slash.
      const url = new URL(request.url);
      url.pathname = "/mcp";
      return mcp(pathname === "/mcp" ? request : new Request(url, request), env, ctx);
    }
    if (pathname === "/" && (request.method === "GET" || request.method === "HEAD")) {
      return json({ name: "nguyennlt-blog-mcp", mcp: `${env.PUBLIC_BASE_URL}/mcp`, docs: `${env.PUBLIC_BASE_URL}/ket-noi-mcp` }, 200);
    }
    return json({ error: "not_found", mcp: `${env.PUBLIC_BASE_URL}/mcp` }, 404);
  },
} satisfies ExportedHandler<Env>;
