import { OAuthProvider, type OAuthResourceContext } from "@cloudflare/workers-oauth-provider";
import { handleFramework, handleRevoke } from "./api";
import { decideConsent, finishLogin, showConsent } from "./authorize";
import type { WorkerEnv } from "./env";
import { guardedMcp, MCP_SCOPE, type McpProps } from "./mcp";

const DEV_ORIGIN = "http://localhost:8788";
const SCOPES = [MCP_SCOPE];
const REFRESH_TOKEN_TTL = 604_800;
const DEFAULT_ACCESS_TOKEN_TTL = 3600;

/** Public base URL, plus localhost only when DEV=1 (never in production). */
function allowedOrigins(env: WorkerEnv): Set<string> {
  const origins = new Set<string>([env.PUBLIC_BASE_URL]);
  if (env.DEV === "1") origins.add(DEV_ORIGIN);
  return origins;
}

async function route(request: Request, env: WorkerEnv): Promise<Response> {
  const { pathname } = new URL(request.url);
  if (pathname === "/api/framework" && request.method === "GET") return handleFramework(request, env);
  if (pathname.startsWith("/api/")) return new Response("Not found", { status: 404 });
  if (pathname === "/authorize") {
    if (request.method === "GET") return showConsent(request, env);
    if (request.method === "POST") return decideConsent(request, env);
    return new Response("Method not allowed", { status: 405 });
  }
  if (pathname === "/callback" && request.method === "GET") return finishLogin(request, env);
  if (pathname === "/admin/revoke" && request.method === "POST") return handleRevoke(request, env);
  if (pathname.startsWith("/admin/")) return new Response("Not found", { status: 404 });
  return env.ASSETS.fetch(request);
}

const defaultHandler = {
  async fetch(request: Request, env: WorkerEnv): Promise<Response> {
    try {
      return await route(request, env);
    } catch (e) {
      // Handlers reject with a ready Response (403/400); anything else is a bug.
      if (e instanceof Response) return e;
      throw e;
    }
  },
} satisfies ExportedHandler<WorkerEnv>;

// One provider per allowed origin: `resource` is fixed at construction. No per-user state.
const providers = new Map<string, OAuthProvider<WorkerEnv>>();
function providerFor(origin: string, env: WorkerEnv): OAuthProvider<WorkerEnv> {
  let provider = providers.get(origin);
  if (!provider) {
    provider = new OAuthProvider<WorkerEnv>({
      apiRoute: "/mcp",
      // `apiHandler: mcp` throws (a function, not a handler object); the provider sets ctx.props and
      // ctx.auth but types ctx as a plain ExecutionContext.
      apiHandler: { fetch: (req, env, ctx) => guardedMcp(req, env, ctx as OAuthResourceContext<McpProps>) },
      defaultHandler,
      authorizeEndpoint: "/authorize",
      tokenEndpoint: "/token",
      clientRegistrationEndpoint: "/register",
      scopesSupported: SCOPES,
      requiredScopes: SCOPES,
      clientIdMetadataDocumentEnabled: true,
      accessTokenTTL: Number(env.ACCESS_TOKEN_TTL ?? DEFAULT_ACCESS_TOKEN_TTL),
      refreshTokenTTL: REFRESH_TOKEN_TTL,
      resourceMetadata: { resource: `${origin}/mcp`, authorization_servers: [origin], resource_name: "Omnichannel" },
    });
    providers.set(origin, provider);
  }
  return provider;
}

export default {
  fetch(request, env, ctx) {
    const origin = new URL(request.url).origin;
    if (!allowedOrigins(env).has(origin)) return new Response("Not found", { status: 404 });
    return providerFor(origin, env).fetch(request, env, ctx);
  },
} satisfies ExportedHandler<WorkerEnv>;
