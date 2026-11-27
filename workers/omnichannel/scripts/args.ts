import { parseArgs } from "node:util";

/** `--dir <path>` shared by the data scripts (default `data`). */
export function dataDir(): string {
  const { values } = parseArgs({ options: { dir: { type: "string", default: "data" } } });
  return values.dir;
}
