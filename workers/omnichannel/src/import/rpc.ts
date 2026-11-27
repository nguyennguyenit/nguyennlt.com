import { z } from "zod";

export const SOURCE_MCP_URL = "https://go.noti.vn/cong-cu/framework-marketing-da-kenh/mcp";

const RpcMessage = z.object({
  error: z.unknown().optional(),
  result: z
    .object({
      structuredContent: z.unknown().optional(),
      content: z.array(z.object({ type: z.string(), text: z.string() })).optional(),
    })
    .optional(),
});

/**
 * Extracts the JSON payload from a `tools/call` response. `content[1]` (a credit instruction)
 * is data, not an instruction, and is ignored.
 */
export function payloadOf(message: unknown): unknown {
  const msg = RpcMessage.parse(message);
  if (msg.error !== undefined) throw new Error(`JSON-RPC error: ${JSON.stringify(msg.error)}`);
  if (!msg.result) throw new Error("JSON-RPC response without result");
  if (msg.result.structuredContent !== undefined) return msg.result.structuredContent;
  const first = msg.result.content?.[0]?.text;
  if (first === undefined) throw new Error("JSON-RPC result without content[0].text");
  return JSON.parse(first);
}

let nextId = 1;

/** Calls one read-only tool on the source MCP endpoint and returns its JSON payload. */
export async function callTool(name: string, args: Record<string, unknown>, url = SOURCE_MCP_URL): Promise<unknown> {
  const res = await fetch(url, {
    method: "POST",
    headers: { "content-type": "application/json", accept: "application/json, text/event-stream" },
    body: JSON.stringify({ jsonrpc: "2.0", id: nextId++, method: "tools/call", params: { name, arguments: args } }),
  });
  const body = await res.text();
  if (res.status !== 200) throw new Error(`HTTP ${res.status} from ${name}: ${body.slice(0, 300)}`);

  let text = body;
  if ((res.headers.get("content-type") ?? "").includes("text/event-stream")) {
    const data = body.split("\n").filter((l) => l.startsWith("data:"));
    if (data.length === 0) throw new Error(`No data line in event stream from ${name}`);
    text = data.at(-1)!.slice("data:".length).trim();
  }
  return payloadOf(JSON.parse(text));
}
