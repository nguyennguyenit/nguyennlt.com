import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import type { KbFile } from "../../src/kb/build";

export const KB_DIR = "kb";

function mdFiles(dir: string, recursive: boolean): string[] {
  let entries;
  try {
    entries = readdirSync(dir, { withFileTypes: true });
  } catch {
    return [];
  }
  const out: string[] = [];
  for (const e of entries) {
    if (e.isDirectory() && recursive) out.push(...mdFiles(join(dir, e.name), true).map((p) => `${e.name}/${p}`));
    else if (e.isFile() && e.name.endsWith(".md")) out.push(e.name);
  }
  return out;
}

const dirs = (dir: string): string[] => {
  try {
    return readdirSync(dir, { withFileTypes: true }).filter((e) => e.isDirectory()).map((e) => e.name);
  } catch {
    return [];
  }
};

/**
 * The knowledge files under `root` (the knowledge repo, or `kb/` which mirrors it): source notes
 * `<domain>/sources/<course>/notes/*.md` and topics `<domain>/topics/<subfolders>/*.md`, with `/`-separated
 * paths relative to `root`. Transcripts, frames and everything else are ignored.
 */
export function loadKnowFiles(root: string): KbFile[] {
  const paths: string[] = [];
  for (const domain of dirs(root)) {
    for (const course of dirs(join(root, domain, "sources"))) {
      for (const n of mdFiles(join(root, domain, "sources", course, "notes"), false)) paths.push(`${domain}/sources/${course}/notes/${n}`);
    }
    for (const t of mdFiles(join(root, domain, "topics"), true)) paths.push(`${domain}/topics/${t}`);
  }
  return paths.sort().map((path) => ({ path, text: readFileSync(join(root, path), "utf8") }));
}
