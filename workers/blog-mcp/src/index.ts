import { mcp } from "./mcp";

const json = (body: object, status: number) => Response.json(body, { status, headers: { "cache-control": "no-store" } });

/** True when a POST body is a JSON-RPC batch (a JSON array). Reads a clone so the original body stays intact. */
async function isBatch(request: Request): Promise<boolean> {
  if (request.method !== "POST") return false;
  try {
    return Array.isArray(JSON.parse(await request.clone().text()));
  } catch {
    return false; // not JSON: let the MCP handler report the parse error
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
