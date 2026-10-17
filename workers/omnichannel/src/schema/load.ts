import { readFileSync } from "node:fs";
import { join } from "node:path";
import yaml from "js-yaml";
import { Baseline, SourceData } from "./framework";

const FILES = ["meta", "phases", "platforms", "channels", "blocks", "links", "notes"] as const;

function readYaml(path: string): unknown {
  // CORE_SCHEMA keeps dates as strings.
  return yaml.load(readFileSync(path, "utf8"), { schema: yaml.CORE_SCHEMA, filename: path });
}

export function loadSourceData(dir = "data"): SourceData {
  const raw = Object.fromEntries(FILES.map((f) => [f, readYaml(join(dir, `${f}.yaml`))]));
  return SourceData.parse(raw);
}

export function loadBaseline(dir = "data"): Baseline {
  return Baseline.parse(JSON.parse(readFileSync(join(dir, "baseline.json"), "utf8")));
}
