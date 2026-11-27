import { readdirSync, readFileSync } from "node:fs";
import { join, relative } from "node:path";
import { z } from "zod";
import { scanText } from "../../src/schema/patterns";

const MIN_NAME_LENGTH = 6;
const Framework = z.object({ blocks: z.array(z.object({ id: z.string(), name: z.string() })) });

function hygiene(label: string, content: string): string[] {
  const findings = scanText(content).map((hit) => `${label}: ${hit}`);
  if (content.includes('"rewritten"')) findings.push(`${label}: "rewritten"`);
  return findings;
}

/**
 * Findings for a built SPA: source traces, the internal flag, or framework data
 * (block ids, block names of ≥ 6 chars) bundled into `dist/`. Data must only come from `/api/framework`.
 */
export function scanDist(distDir: string, frameworkJsonPath: string): string[] {
  const frameworkText = readFileSync(frameworkJsonPath, "utf8");
  const findings = hygiene(frameworkJsonPath, frameworkText);
  const { blocks } = Framework.parse(JSON.parse(frameworkText));
  const needles = [...new Set(blocks.flatMap((b) => [b.id, ...(b.name.length >= MIN_NAME_LENGTH ? [b.name] : [])]))];

  for (const entry of readdirSync(distDir, { recursive: true, withFileTypes: true })) {
    if (!entry.isFile()) continue;
    const path = join(entry.parentPath, entry.name);
    const label = relative(distDir, path);
    const content = readFileSync(path, "utf8");
    findings.push(...hygiene(label, content));
    for (const needle of needles) if (content.includes(needle)) findings.push(`${label}: framework data "${needle}"`);
  }
  return findings;
}
