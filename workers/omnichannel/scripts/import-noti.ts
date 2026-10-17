import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { parseArgs } from "node:util";
import yaml from "js-yaml";
import { callTool } from "../src/import/rpc";
import { overviewCounts, PHASE_IDS, transform, type RawSource } from "../src/import/transform";
import { countsOf } from "../src/schema/count";

const CACHE = ".import-cache";
const FILES = ["meta", "phases", "platforms", "channels", "blocks", "links", "notes"] as const;
const { values } = parseArgs({
  options: { offline: { type: "boolean", default: false }, out: { type: "string", default: "data" } },
});

// Re-importing would replace rewritten content with source text: refuse before any source call.
const rewritten = FILES.map((f) => join(values.out, `${f}.yaml`)).filter(
  (path) => existsSync(path) && readFileSync(path, "utf8").includes("rewritten: true"),
);
if (rewritten.length > 0) {
  console.error(`REFUSED: rewritten content in ${rewritten.join(", ")}; import into another --out directory`);
  process.exit(1);
}

const calls: [file: string, tool: string, args: Record<string, unknown>][] = [
  ["framework_overview", "framework_overview", {}],
  ...PHASE_IDS.map((p): [string, string, Record<string, unknown>] => [`framework_phase.${p}`, "framework_phase", { phase: p }]),
  ["framework_notes", "framework_notes", {}],
];

const fetched: Record<string, unknown> = {};
mkdirSync(CACHE, { recursive: true });
for (const [file, tool, args] of calls) {
  const path = join(CACHE, `${file}.json`);
  if (values.offline) {
    fetched[file] = JSON.parse(readFileSync(path, "utf8"));
  } else {
    fetched[file] = await callTool(tool, args);
    writeFileSync(path, JSON.stringify(fetched[file], null, 2));
  }
}

const raw: RawSource = {
  overview: fetched.framework_overview,
  phases: Object.fromEntries(PHASE_IDS.map((p) => [p, fetched[`framework_phase.${p}`]])) as RawSource["phases"],
  notes: fetched.framework_notes,
};
const data = transform(raw);
const counts = countsOf(data);

mkdirSync(values.out, { recursive: true });
for (const key of FILES) {
  writeFileSync(join(values.out, `${key}.yaml`), yaml.dump(data[key], { lineWidth: -1, noRefs: true }));
}
writeFileSync(join(values.out, "baseline.json"), JSON.stringify(counts, null, 2) + "\n");

console.log(
  `IMPORTED phases=${counts.phases} platforms=${counts.platforms} channels=${counts.channels} blocks=${counts.blocks} links=${counts.links} noteItems=${counts.noteItems}`,
);

const source = overviewCounts(raw.overview);
const mismatched = (["phases", "channels", "blocks", "links"] as const).filter((k) => source[k] !== counts[k]);
if (mismatched.length > 0) {
  console.error(`COUNT_MISMATCH ${mismatched.map((k) => `${k} source=${source[k]} imported=${counts[k]}`).join(" ")}`);
  process.exit(1);
}
