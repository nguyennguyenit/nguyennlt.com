import { existsSync, readFileSync } from "node:fs";
import { parseArgs } from "node:util";
import { createKb, type KbData } from "../src/kb/index";

// Agent-facing search/read over generated/kb.json:
//   pnpm kb:search "<q>" [--limit N] [--json]
//   pnpm kb:read <ref|path> [--section <name|number>] [--json]
const FILE = "generated/kb.json";
const { values, positionals } = parseArgs({
  allowPositionals: true,
  options: { limit: { type: "string" }, section: { type: "string" }, json: { type: "boolean" } },
});
const [cmd, ...rest] = positionals;

function fail(message: string): never {
  console.error(message);
  process.exit(1);
}
if (cmd !== "search" && cmd !== "read") fail("usage: pnpm kb:search \"<q>\" [--limit N] [--json] | pnpm kb:read <ref|path> [--section <name|number>] [--json]");
const arg = rest.join(" ").trim();
if (!arg) fail(cmd === "search" ? "usage: pnpm kb:search \"<q>\" [--limit N] [--json]" : "usage: pnpm kb:read <ref|path> [--section <name|number>] [--json]");
if (!existsSync(FILE)) fail(`${FILE} NOT FOUND — run \`pnpm build:data\` first (after \`pnpm import:kb --from <knowledge repo>\`).`);
const kb = createKb(JSON.parse(readFileSync(FILE, "utf8")) as KbData);

if (cmd === "search") {
  const limit = values.limit === undefined ? undefined : Number(values.limit);
  if (limit !== undefined && !Number.isFinite(limit)) fail(`--limit must be a number, got ${values.limit}`);
  const r = kb.search(arg, limit);
  if (values.json) console.log(JSON.stringify(r, null, 2));
  else {
    console.log("KIẾN THỨC (bằng chứng)");
    if (r.hits.length === 0) console.log(r.hint ?? "Không có kết quả.");
    for (const h of r.hits) console.log(`[${h.kind}] ${h.path} § ${h.section} (${h.score})\n  ${h.snippet}`);
  }
} else {
  const r = kb.read(arg, values.section);
  if (values.json) console.log(JSON.stringify(r, null, 2));
  else if ("error" in r) fail(`NOT FOUND: ${r.query}${r.hint ? `\n${r.hint}` : ""}`);
  else {
    console.log("KIẾN THỨC (bằng chứng)");
    console.log(`[${r.kind}] ${r.path}${r.section ? ` § ${r.section}` : ""}`);
    if (!r.section) console.log(`Mục: ${r.sections.join(" | ")}`);
    if (r.related.length) console.log(`Liên quan: ${r.related.map((x) => x.ref + " " + x.title).join(" | ")}`);
    console.log(`\n${r.body}`);
  }
}
