import { mkdirSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { parseArgs } from "node:util";
import { KB_DIR, loadKnowFiles } from "./lib/kb";

// Replaces kb/ with the knowledge repo's source notes and topics. Transcripts, frames and videos stay out.
const { values } = parseArgs({ options: { from: { type: "string" } } });
if (!values.from) {
  console.error("usage: pnpm import:kb --from <knowledge repo root holding <domain>/sources/<course>/notes/*.md and <domain>/topics/**/*.md>");
  process.exit(1);
}
const files = loadKnowFiles(values.from);
if (files.length === 0) {
  console.error(`NO NOTES OR TOPICS under ${values.from}/<domain>/sources/*/notes/ or ${values.from}/<domain>/topics/`);
  process.exit(1);
}
rmSync(KB_DIR, { recursive: true, force: true });
for (const f of files) {
  const dest = join(KB_DIR, f.path);
  mkdirSync(dirname(dest), { recursive: true });
  writeFileSync(dest, f.text);
}
const topics = files.filter((f) => f.path.includes("/topics/")).length;
console.log(`IMPORTED notes=${files.length - topics} topics=${topics} into ${KB_DIR}/`);
