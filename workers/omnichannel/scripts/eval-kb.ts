import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { parseArgs } from "node:util";
import { buildKb } from "../src/kb/build";
import { createKb } from "../src/kb/index";
import { type Bucket, metrics, parseEvalSet, rankQuery } from "./lib/eval";
import { loadKnowFiles } from "./lib/kb";

// pnpm eval:kb --from <knowledge repo root> [--set <file>] [--json]
const { values } = parseArgs({ options: { from: { type: "string" }, set: { type: "string" }, json: { type: "boolean" } } });
if (!values.from) {
  console.error("usage: pnpm eval:kb --from <knowledge repo root> [--set <file>] [--json]");
  process.exit(1);
}
const setFile = values.set ?? join(values.from, "eval", "kb.jsonl");
if (!existsSync(setFile)) {
  console.error(`EVAL SET NOT FOUND: ${setFile}`);
  process.exit(1);
}
const files = loadKnowFiles(values.from);
if (files.length === 0) {
  console.error(`NO NOTES OR TOPICS under ${values.from}`);
  process.exit(1);
}
const kb = createKb(buildKb(files));
// kb_search's default page: Hit@5 reads its first 5 hits, evidence all 10.
const HITS = 10;
const ranked = parseEvalSet(readFileSync(setFile, "utf8")).map((q) => rankQuery(q, kb.search(q.q, HITS).hits));
const report = metrics(ranked);
if (values.json) {
  console.log(JSON.stringify(report, null, 2));
  process.exit(0);
}

const pct = (a: number, n: number) => (n ? `${((100 * a) / n).toFixed(1)}%` : "-");
const row = (name: string, b: Bucket) =>
  `${name.padEnd(12)} n=${String(b.n).padEnd(4)} Hit@5=${pct(b.hit5, b.n).padEnd(7)} evidence=${pct(b.evidence, b.n).padEnd(7)} chars=${Math.round(b.meanChars)}`;
console.log(`EVAL ${setFile} docs=${files.length} queries=${ranked.length}`);
for (const [split, title] of [["tuned", "NON-HOLDOUT"], ["holdout", "HOLDOUT"], ["all", "ALL"]] as const) {
  console.log(`\n${title}`);
  for (const [g, b] of Object.entries(report.groups[split])) console.log(row(g, b));
  console.log(row("one-step", report.oneStep[split]));
}
console.log(`\nOOK median top score of answerable queries=${report.medianTop.toFixed(2)}`);
for (const o of report.ook) console.log(`${o.id.padEnd(14)} top=${o.top.toFixed(2)} ${o.confident ? "CONFIDENT" : "low"}`);
console.log(`ook confident=${report.ook.filter((o) => o.confident).length}/${report.ook.length}`);
console.log(`\nFAILURES (no acceptable document in top-5): ${report.failures.length}`);
for (const f of report.failures) console.log(`${f.id}\n${f.docs.map((d) => `  ${d}`).join("\n")}`);
console.log(`\nMULTI EVIDENCE GAPS (an \`all\` document missing from the top-10 hits): ${report.gaps.length}`);
for (const g of report.gaps) console.log(`${g.id}\n${g.missing.map((d) => `  missing ${d}`).join("\n")}`);
