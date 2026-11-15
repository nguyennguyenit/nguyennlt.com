import { insufficientScope, type OAuthResourceContext } from "@cloudflare/workers-oauth-provider";
import { McpServer } from "@modelcontextprotocol/server";
import { createMcpHandler } from "agents/mcp/server";
import { env } from "cloudflare:workers";
import { z } from "zod";
import framework from "../../generated/framework.json";
import kbData from "../../generated/kb.json";
import { version } from "../../package.json";
import { createCore } from "../core/index";
import { createKb, type KbData } from "../kb/index";
import type { PublicData } from "../schema/public";
import { isAllowed, isOwner, type WorkerEnv } from "./env";
import { json } from "./http";

export const MCP_SCOPE = "mcp:read";
export type McpProps = { email: string };

const INSTRUCTIONS =
  "Framework marketing đa kênh: 6 pha × 19 kênh. Gọi omni_overview trước để biết tên pha/kênh hợp lệ. " +
  "Mọi mục trả về đều có `url`; khi nhắc tới mục nào, chèn đúng link đó. " +
  "Tên khối có thể trùng giữa các pha; khi nhận `ambiguous`, chọn id trong `candidates`.";
const KB_INSTRUCTIONS =
  " Kho kiến thức marketing + AI (Facebook Ads, dataset/CAPI, funnel, chatbot, n8n/automation, AI agent): gồm chủ đề tổng hợp (`kind: topic`, nên đọc trước) và ghi chú từng bài học (`kind: note`). " +
  "kb_search tìm đoạn liên quan, kb_read đọc cả tài liệu hoặc một mục theo `ref` hay `path`; `related` là các tài liệu liên kết. " +
  "Tìm vài lần với từ khoá khác nhau (có/không dấu, tiếng Anh) rồi đọc mục cần thiết trước khi trả lời.";

// One frozen core per isolate; `env` comes from the module import because the MCP factory receives none.
const core = createCore(framework as PublicData, { baseUrl: env.PUBLIC_BASE_URL });
const kb = createKb(kbData as KbData);

const Status = z.enum(["present", "absent", "unknown", "not_applicable"]);
const READ_ONLY = { readOnlyHint: true, openWorldHint: false } as const;

/** Every tool returns one Core object (never an array) as text and as structuredContent. */
const result = (value: object) => ({
  content: [{ type: "text" as const, text: JSON.stringify(value) }],
  structuredContent: value as Record<string, unknown>,
});

/** The owner also gets the kb_* tools; other allow-listed users see only the framework. */
function createServer(withKb: boolean): McpServer {
  const server = new McpServer({ name: "omnichannel", version }, { instructions: withKb ? INSTRUCTIONS + KB_INSTRUCTIONS : INSTRUCTIONS });
  server.registerTool(
    "omni_overview",
    { description: "Tổng quan: 6 pha, nhóm kênh, 19 kênh, loại khối, loại liên kết, số lượng.", inputSchema: z.object({}), annotations: READ_ONLY },
    async () => result(core.overview()),
  );
  server.registerTool(
    "omni_phase",
    { description: "Một pha (P0–P5): câu hỏi của khách, khối theo kênh, liên kết đi ra.", inputSchema: z.object({ phase: z.string() }), annotations: READ_ONLY },
    async ({ phase }) => result(core.phase(phase)),
  );
  server.registerTool(
    "omni_channel",
    { description: "Một kênh (id hoặc tên) hoặc một nhóm kênh: các khối, liên kết vào/ra.", inputSchema: z.object({ channel: z.string() }), annotations: READ_ONLY },
    async ({ channel }) => result(core.channel(channel)),
  );
  server.registerTool(
    "omni_block",
    {
      description: "Một khối theo id hoặc tên: chiến thuật, đầu vào, đầu ra kèm lý do. Tên trùng trả về `ambiguous`.",
      inputSchema: z.object({ block: z.string() }),
      annotations: READ_ONLY,
    },
    async ({ block }) => result(core.block(block)),
  );
  server.registerTool(
    "omni_search",
    {
      description: "Tìm khối, kênh, nhóm kênh, liên kết, ghi chú (không phân biệt dấu).",
      inputSchema: z.object({ q: z.string().min(1), limit: z.number().int().min(1).max(50).optional() }),
      annotations: READ_ONLY,
    },
    async ({ q, limit }) => result(core.search(q, limit)),
  );
  server.registerTool(
    "omni_path",
    {
      description: "Đường ngắn nhất giữa hai khối/kênh/nhóm kênh theo chiều liên kết.",
      inputSchema: z.object({ from: z.string(), to: z.string(), maxPaths: z.number().int().min(1).max(5).optional() }),
      annotations: READ_ONLY,
    },
    async ({ from, to, maxPaths }) => result(core.path(from, to, maxPaths)),
  );
  server.registerTool(
    "omni_plan",
    {
      description: "Kế hoạch cho một bộ kênh: khối theo pha, liên kết nội bộ, cơ hội nối sang kênh khác.",
      inputSchema: z.object({ channels: z.array(z.string()).min(1).max(19) }),
      annotations: READ_ONLY,
    },
    async ({ channels }) => result(core.plan(channels)),
  );
  server.registerTool(
    "omni_audit",
    {
      description:
        "Audit kênh của khách. Chỉ liệt kê kênh → chế độ coverage, không kết luận đứt chuỗi. Cần trạng thái từng khối để kết luận đứt.",
      inputSchema: z.object({
        channels: z.array(z.object({ channel: z.string(), status: Status })).min(1),
        blocks: z.array(z.object({ block: z.string(), status: Status })).optional(),
      }),
      annotations: READ_ONLY,
    },
    async (input) => result(core.audit(input)),
  );
  server.registerTool(
    "omni_notes",
    {
      description: "Ghi chú triển khai (có thể lọc theo chủ đề), ngày cập nhật, lưu ý, nguồn.",
      inputSchema: z.object({ topic: z.string().optional() }),
      annotations: READ_ONLY,
    },
    async ({ topic }) => result(core.notes(topic)),
  );
  if (withKb) {
    server.registerTool(
      "kb_search",
      {
        description: "Tìm trong kho kiến thức marketing + AI (chủ đề tổng hợp và ghi chú bài học; không phân biệt dấu). Trả về đoạn trích, mục, `kind` (topic|note), `path` và `ref` để kb_read.",
        inputSchema: z.object({ q: z.string().min(1), limit: z.number().int().min(1).max(30).optional() }),
        annotations: READ_ONLY,
      },
      async ({ q, limit }) => result(kb.search(q, limit)),
    );
    server.registerTool(
      "kb_read",
      {
        description: "Đọc một chủ đề hoặc ghi chú trong kho marketing + AI theo `ref` hoặc `path` (cả tài liệu, hoặc một mục theo tên/số mục). Kèm danh sách mục và tài liệu liên quan.",
        inputSchema: z.object({ ref: z.string().min(1).describe("`ref` hoặc `path` (vd marketing/topics/dataset-capi/dataset-va-capi-co-ban.md) từ kb_search"), section: z.string().optional() }),
        annotations: READ_ONLY,
      },
      async ({ ref, section }) => result(kb.read(ref, section)),
    );
  }
  return server;
}

const handlerOptions = { route: "/mcp", allowedHostnames: [new URL(env.PUBLIC_BASE_URL).hostname, "localhost"] };
const mcp = createMcpHandler(() => createServer(false), handlerOptions);
const ownerMcp = createMcpHandler(() => createServer(true), handlerOptions);

/**
 * The OAuth provider's API handler. Re-checks the allowlist on every request (a secret update
 * revokes immediately) and enforces the scope, which the provider only advertises.
 */
export async function guardedMcp(request: Request, workerEnv: WorkerEnv, ctx: OAuthResourceContext<McpProps>): Promise<Response> {
  if (!isAllowed(ctx.props?.email, workerEnv)) return json({ error: "forbidden" }, 403);
  if (!ctx.auth.scope.includes(MCP_SCOPE)) return insufficientScope(ctx.auth, [MCP_SCOPE]);
  return (isOwner(ctx.props.email, workerEnv) ? ownerMcp : mcp)(request, workerEnv, ctx);
}
