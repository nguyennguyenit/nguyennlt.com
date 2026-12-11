import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import type { KbFile } from "../../src/kb/build";

export const KB_DIR = "kb";

/** Every `<root>/<folder>/notes/*.md`, with `/`-separated paths relative to `root`. */
export function loadNoteFiles(root: string): KbFile[] {
  const files: KbFile[] = [];
  for (const folder of readdirSync(root, { withFileTypes: true })) {
    if (!folder.isDirectory()) continue;
    const dir = join(root, folder.name, "notes");
    let names: string[];
    try {
      names = readdirSync(dir).filter((n) => n.endsWith(".md"));
    } catch {
      continue;
    }
    for (const name of names) files.push({ path: `${folder.name}/notes/${name}`, text: readFileSync(join(dir, name), "utf8") });
  }
  return files;
}
