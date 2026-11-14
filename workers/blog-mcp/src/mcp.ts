import { McpServer } from "@modelcontextprotocol/server";
import { createMcpHandler } from "agents/mcp/server";
import { z } from "zod";
import { version } from "../package.json";
import { CATEGORY_SLUGS, get, LIST_MAX_LIMIT, list, MAX_FIELD_LENGTH, MAX_QUERY_LENGTH, SEARCH_MAX_LIMIT, search } from "./posts";

const INSTRUCTIONS =
  "Blog nguyennlt.com về AI, SEO và Digital Marketing (tiếng Việt). " +
  "Gọi `search` (theo từ khoá) hoặc `list` (theo chuyên mục/thẻ) trước để lấy `slug`/`url`, rồi gọi `get` để đọc toàn văn bài. " +
  "Mọi kết quả đều có `url`; khi trích dẫn hoặc dựa vào bài nào, luôn chèn đúng link `url` đó.";

const READ_ONLY = { readOnlyHint: true, openWorldHint: false } as const;

/** Tools return one object as JSON text and as structuredContent. */
const result = (value: object) => ({
  content: [{ type: "text" as const, text: JSON.stringify(value) }],
  structuredContent: value as Record<string, unknown>,
});

function createServer(): McpServer {
  const server = new McpServer({ name: "nguyennlt-blog", version }, { instructions: INSTRUCTIONS });
  server.registerTool(
    "search",
    {
      description: `Tìm bài blog theo từ khoá (không phân biệt dấu tiếng Việt). Trả về tối đa ${SEARCH_MAX_LIMIT} bài kèm trích đoạn; dùng \`get\` để đọc toàn văn.`,
      inputSchema: z.object({
        q: z.string().trim().min(1).max(MAX_QUERY_LENGTH).describe("Từ khoá hoặc cụm từ cần tìm"),
        limit: z.number().int().min(1).max(SEARCH_MAX_LIMIT).optional().describe("Số kết quả, mặc định 5"),
      }),
      annotations: READ_ONLY,
    },
    async ({ q, limit }) => result({ query: q, results: search(q, limit) }),
  );
  server.registerTool(
    "list",
    {
      description: "Liệt kê bài blog mới nhất trước, lọc theo chuyên mục hoặc thẻ, có phân trang. Không trả nội dung bài.",
      inputSchema: z.object({
        category: z.enum(CATEGORY_SLUGS).optional().describe("Chuyên mục: ai, seo hoặc digital-marketing"),
        tag: z.string().min(1).max(MAX_FIELD_LENGTH).optional().describe("Thẻ (không phân biệt dấu, hoa/thường)"),
        limit: z.number().int().min(1).max(LIST_MAX_LIMIT).optional().describe("Số bài mỗi trang, mặc định 20"),
        offset: z.number().int().min(0).optional().describe("Bỏ qua bấy nhiêu bài đầu"),
      }),
      annotations: READ_ONLY,
    },
    async (filter) => result(list(filter)),
  );
  server.registerTool(
    "get",
    {
      description: "Đọc toàn văn một bài (Markdown trong `body`) theo `url` hoặc `slug` (\"<slug>\" hoặc \"<chuyên-mục>/<slug>\"). Cần ít nhất một trong hai.",
      inputSchema: z.object({
        url: z.string().max(MAX_FIELD_LENGTH).optional().describe("URL bài, ví dụ https://nguyennlt.com/ai/<slug>"),
        slug: z.string().max(MAX_FIELD_LENGTH).optional().describe("Slug bài, có thể kèm chuyên mục: ai/<slug>"),
      }),
      annotations: READ_ONLY,
    },
    async (input) => {
      const outcome = get(input);
      if ("error" in outcome) return { isError: true, content: [{ type: "text" as const, text: outcome.error }] };
      return result(outcome.post);
    },
  );
  return server;
}

// Public data, no credentials: any Origin may call it (browser-based MCP clients included).
export const mcp = createMcpHandler(createServer, { route: "/mcp", allowedOriginHostnames: "*" });
