import { mkdirSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { parseArgs } from "node:util";
import { KB_DIR, loadNoteFiles } from "./lib/kb";

// Replaces kb/ with every <from>/<folder>/notes/*.md. Transcripts, frames and videos stay out.
const { values } = parseArgs({ options: { from: { type: "string" } } });
if (!values.from) {
  console.error("usage: pnpm import:kb --from <folder holding <name>/notes/*.md>");
  process.exit(1);
}
const files = loadNoteFiles(values.from);
if (files.length === 0) {
  console.error(`NO NOTES under ${values.from}/*/notes/`);
  process.exit(1);
}
rmSync(KB_DIR, { recursive: true, force: true });
for (const f of files) {
  const dest = join(KB_DIR, f.path);
  mkdirSync(dirname(dest), { recursive: true });
  writeFileSync(dest, f.text);
}
console.log(`IMPORTED notes=${files.length} into ${KB_DIR}/`);
