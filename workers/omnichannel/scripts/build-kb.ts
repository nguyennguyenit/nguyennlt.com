import { mkdirSync, writeFileSync } from "node:fs";
import { buildKb } from "../src/kb/build";
import { KB_DIR, loadNoteFiles } from "./lib/kb";

const OUT = "generated/kb.json";
const files = loadNoteFiles(KB_DIR);
const kb = buildKb(files);
mkdirSync("generated", { recursive: true });
const text = JSON.stringify(kb);
writeFileSync(OUT, text);
console.log(
  `WROTE ${OUT} ${Buffer.byteLength(text)} bytes files=${files.length} notes=${kb.notes.length} chunks=${kb.chunks.length} terms=${Object.keys(kb.index.terms).length}`,
);
