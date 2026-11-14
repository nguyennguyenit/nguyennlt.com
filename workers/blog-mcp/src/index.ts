import { mcp } from "./mcp";

const json = (body: object, status: number) => Response.json(body, { status, headers: { "cache-control": "no-store" } });

export default {
  async fetch(request, env, ctx) {
    const { pathname } = new URL(request.url);
    if (pathname === "/mcp" || pathname === "/mcp/") {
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
