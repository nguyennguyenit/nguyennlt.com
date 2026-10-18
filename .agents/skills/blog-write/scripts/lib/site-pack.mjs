import fs from "node:fs";
import path from "node:path";

/** Per-site editorial pack, kept in the site's repository root. The portable skills never ship one. */
export const SITE_DIR = ".editorial";
export const SITE_FILES = {
  contract: "site.md",
  config: "site.json",
  identity: "identity.yaml",
  rules: "rules.json",
  terminology: "terminology.json",
  learnings: "learnings.jsonl",
  keywordMap: "keyword-map.json",
  keywordRules: "keyword-rules.json",
  thumbnailDir: "thumbnail",
};

/** Pack components the keyword skills expect; `optional` ones are reported separately, not as a failure. */
export const KEYWORD_COMPONENTS = [
  { name: "keyword-rules", key: "keywordRules", optional: false },
  { name: "keyword-map", key: "keywordMap", optional: false },
  { name: "thumbnail", key: "thumbnailDir", optional: true },
];

/** Walk up from `start` to the nearest directory holding `.editorial/`; null when the site has no pack yet. */
export function findSitePack(start = process.cwd()) {
  let dir = path.resolve(start);
  while (true) {
    const candidate = path.join(dir, SITE_DIR);
    if (fs.existsSync(candidate) && fs.statSync(candidate).isDirectory()) return candidate;
    const parent = path.dirname(dir);
    if (parent === dir) return null;
    dir = parent;
  }
}

export function sitePath(packDir, key) {
  return path.join(packDir, SITE_FILES[key]);
}

/** Machine-readable site facts (content root and similar); {} when absent. */
export function readSiteConfig(packDir = findSitePack()) {
  if (!packDir) return {};
  const file = sitePath(packDir, "config");
  if (!fs.existsSync(file)) return {};
  return JSON.parse(fs.readFileSync(file, "utf8"));
}

/** Repository root that owns the pack: paths in site.json are relative to it. */
export function siteRoot(packDir) {
  return path.dirname(packDir);
}

/** Names of keyword-skill components absent from the pack; `thumbnail` may be listed but is optional (see KEYWORD_COMPONENTS). */
export function missingComponents(packDir) {
  return KEYWORD_COMPONENTS.filter((c) => !fs.existsSync(sitePath(packDir, c.key))).map((c) => c.name);
}
