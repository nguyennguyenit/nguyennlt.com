import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { readSiteConfig, siteRoot } from "./site-pack.mjs";

/**
 * Article status per keyword id, derived from article frontmatter (never stored in the keyword map).
 * Sources: the working tree plus, in a git repo, every local branch and `origin/*` branch.
 *   live  = an article on the default branch with `draft` not true
 *   draft = an article anywhere else (other branch, working tree, or draft: true)
 *   none  = no article references the id
 * Not a git repo: working tree only.
 */

const ID_PATTERN = /^kw-[0-9a-f]{12}$/;
const ARTICLE_EXT = /\.mdx?$/i;

function git(cwd, args) {
  return spawnSync("git", ["-c", "core.quotepath=off", ...args], { cwd, encoding: "utf8", maxBuffer: 256 * 1024 * 1024 });
}

/** `{ id, draft }` from the frontmatter of `text`, or null when it has no keyword id. */
export function parseFrontmatter(text, field = "keyword") {
  const lines = text.replace(/^\uFEFF/, "").split(/\r?\n/);
  if (lines[0]?.trim() !== "---") return null;
  let id = null;
  let draft = false;
  for (let i = 1; i < lines.length && lines[i].trim() !== "---"; i++) {
    const m = /^([A-Za-z0-9_-]+):\s*(.*?)\s*$/.exec(lines[i]);
    if (!m) continue;
    const value = m[2].replace(/^(["'])(.*)\1$/, "$2");
    if (m[1] === field) id = value;
    else if (m[1] === "draft") draft = value.toLowerCase() === "true";
  }
  return id && ID_PATTERN.test(id) ? { id, draft } : null;
}

function walk(dir, out) {
  let entries;
  try {
    entries = fs.readdirSync(dir, { withFileTypes: true });
  } catch {
    return;
  }
  for (const e of entries) {
    if (e.name === ".git" || e.name === "node_modules") continue;
    const full = path.join(dir, e.name);
    if (e.isDirectory()) walk(full, out);
    else if (e.isFile() && ARTICLE_EXT.test(e.name)) out.push(full);
  }
}

function defaultBranchOf(root, configured) {
  if (configured) return configured;
  const r = git(root, ["symbolic-ref", "--quiet", "refs/remotes/origin/HEAD"]);
  const m = r.status === 0 ? /^refs\/remotes\/origin\/(.+)$/.exec(r.stdout.trim()) : null;
  return m ? m[1] : "main";
}

/**
 * Build the index for the site pack at `packDir`. Returns `{ status(id), ids, contentRoot, defaultBranch, git }`.
 * Throws a Vietnamese error when `site.json` has no usable `contentRoot`.
 */
export function buildArticleIndex(packDir) {
  const config = readSiteConfig(packDir);
  const contentRoot = config.contentRoot;
  if (typeof contentRoot !== "string" || !contentRoot.trim() || path.isAbsolute(contentRoot) || contentRoot.split(/[\\/]/).includes("..")) {
    throw new Error(`${path.join(packDir, "site.json")}: thiếu "contentRoot" (đường dẫn tương đối tới thư mục bài viết, ví dụ "content/posts")`);
  }
  const field = typeof config.keywordField === "string" && config.keywordField ? config.keywordField : "keyword";
  const root = siteRoot(packDir);
  const status = new Map();
  const mark = (id, live) => {
    if (live) status.set(id, "live");
    else if (!status.has(id)) status.set(id, "draft");
  };

  const files = [];
  walk(path.join(root, contentRoot), files);
  for (const file of files) {
    const fm = parseFrontmatter(fs.readFileSync(file, "utf8"), field);
    if (fm) mark(fm.id, false);
  }

  const isGit = git(root, ["rev-parse", "--is-inside-work-tree"]).stdout.trim() === "true";
  const defaultBranch = isGit ? defaultBranchOf(root, config.defaultBranch) : config.defaultBranch ?? "main";
  if (isGit) {
    const enumerated = git(root, ["for-each-ref", "--format=%(refname)", "refs/heads", "refs/remotes/origin"]);
    if (enumerated.error || enumerated.status !== 0) throw new Error(`không liệt kê được nhánh git để dò bài viết: ${enumerated.error?.message ?? enumerated.stderr.trim()}`);
    const refs = enumerated.stdout.split("\n").filter((r) => r && r !== "refs/remotes/origin/HEAD");
    // Candidate discovery only: unquoted or quoted id; parseFrontmatter validates exactly.
    const pattern = `^${field.replace(/[^A-Za-z0-9_-]/g, "\\$&")}:[[:space:]]*["']?kw-[0-9a-f]{12}`;
    for (const ref of refs) {
      const onDefault = ref === `refs/heads/${defaultBranch}` || ref === `refs/remotes/origin/${defaultBranch}`;
      const grep = git(root, ["grep", "-l", "-z", "-E", pattern, ref, "--", contentRoot]);
      if (grep.error || (grep.status !== 0 && grep.status !== 1)) {
        throw new Error(`git grep thất bại trên ${ref}: ${grep.error?.message ?? grep.stderr.trim()}`);
      }
      if (grep.status === 1) continue; // no match
      for (const hit of grep.stdout.split("\0")) {
        if (!hit.startsWith(`${ref}:`)) continue;
        const file = hit.slice(ref.length + 1);
        if (!ARTICLE_EXT.test(file)) continue;
        const shown = git(root, ["show", `${ref}:./${file.replace(/^\.\//, "")}`]);
        if (shown.error || shown.status !== 0) throw new Error(`không đọc được ${file} trên ${ref}: ${shown.error?.message ?? shown.stderr.trim()}`);
        const fm = parseFrontmatter(shown.stdout, field);
        if (fm) mark(fm.id, onDefault && !fm.draft);
      }
    }
  }
  return { status: (id) => status.get(id) ?? "none", ids: new Set(status.keys()), contentRoot, defaultBranch, git: isGit };
}
