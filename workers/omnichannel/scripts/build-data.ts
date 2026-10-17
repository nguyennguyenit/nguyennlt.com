import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { loadBaseline, loadSourceData } from "../src/schema/load";
import { scanText } from "../src/schema/patterns";
import { toPublic } from "../src/schema/public";
import { validateDataset } from "../src/schema/validate";
import { dataDir } from "./args";

const OUT = "generated/framework.json";
const dir = dataDir();
const data = loadSourceData(dir);
const errors = validateDataset(data, loadBaseline(dir));
if (errors.length > 0) {
  for (const e of errors) console.error(e);
  process.exit(1);
}
mkdirSync("generated", { recursive: true });
writeFileSync(OUT, JSON.stringify(toPublic(data)));
const text = readFileSync(OUT, "utf8");
const hits: string[] = scanText(text);
if (text.includes('"rewritten"')) hits.push("REWRITTEN");
if (hits.length > 0) {
  console.error(`REFUSED ${OUT}: ${hits.join(",")}`);
  process.exit(1);
}
console.log(`WROTE ${OUT} ${Buffer.byteLength(text)} bytes`);
