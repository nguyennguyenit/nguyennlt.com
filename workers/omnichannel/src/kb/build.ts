import { createHash } from "node:crypto";
import { posix } from "node:path";
import { STOP_DF, tokenize } from "./text";
import type { KbChunk, KbData, KbNote } from "./types";

/** A source note (`<domain>/sources/<course>/notes/<name>.md`) or topic (`<domain>/topics/<subfolders>/<name>.md`), path relative to the knowledge root. */
export interface KbFile {
  path: string;
  text: string;
}

const CHUNK_MAX = 1600;
const LINK = /\[([^\]]*)\]\(([^)\s]+?\.md)(?:#[^)]*)?\)/g;

/** `Bài 04 — Khoá: Tên bài` → `Tên bài`; other titles unchanged. */
export function cleanTitle(raw: string): string {
  const m = /^Bài\s*\d+\s*[—–-]\s*(.*)$/.exec(raw.trim());
  if (!m) return raw.trim();
  const colon = m[1]!.indexOf(": ");
  return (colon >= 0 ? m[1]!.slice(colon + 2) : m[1]!).trim();
}

/** Name of the first section of a topic: the lead blockquote between the H1 and the first `## `. */
export const OVERVIEW = "Tổng quan";

/** YAML frontmatter at the top of `raw`: the `title` and `aliases` fields only (the `reviewed` hash map is ignored), plus the text after it. */
function frontmatter(raw: string): { title?: string; aliases: string[]; rest: string } {
  const m = /^---\n([\s\S]*?)\n---\n?/.exec(raw);
  if (!m) return { aliases: [], rest: raw };
  const unquote = (s: string) => s.trim().replace(/^([\x22\x27])(.*)\1$/, "$2").trim();
  const lines = m[1]!.split("\n");
  let title: string | undefined;
  const aliases: string[] = [];
  lines.forEach((line, i) => {
    const key = /^(title|aliases):\s*(.*)$/.exec(line);
    if (!key) return;
    const value = key[2]!.trim();
    if (key[1] === "title") title = unquote(value);
    else if (value.startsWith("[")) aliases.push(...value.replace(/^\[|\]$/g, "").split(",").map(unquote).filter(Boolean));
    else if (value === "") {
      for (const l of lines.slice(i + 1)) {
        const item = /^\s+-\s+(.*)$/.exec(l);
        if (!item) break;
        aliases.push(unquote(item[1]!));
      }
    }
  });
  return { title, aliases, rest: raw.slice(m[0].length) };
}

function noteSections(body: string): { heading: string; start: number }[] {
  const sections: { heading: string; start: number }[] = [];
  let fenced = false;
  let offset = 0;
  for (const line of body.split("\n")) {
    if (line.startsWith("```")) fenced = !fenced;
    else if (!fenced && line.startsWith("## ")) sections.push({ heading: line.slice(3).trim(), start: offset });
    offset += line.length + 1;
  }
  return sections;
}

/** `[start, end)` ranges covering `body[from, to)`, each ≤ `max` chars, cut at the last blank line, else line break. */
export function ranges(body: string, from: number, to: number, max = CHUNK_MAX): [number, number][] {
  const out: [number, number][] = [];
  let a = from;
  while (to - a > max) {
    const window = body.slice(a, a + max);
    let cut = window.lastIndexOf("\n\n");
    if (cut <= 0) cut = window.lastIndexOf("\n");
    if (cut <= 0) cut = max;
    out.push([a, a + cut]);
    a += cut;
  }
  out.push([a, to]);
  return out.filter(([x, y]) => body.slice(x, y).trim() !== "");
}

/**
 * Builds the knowledge base. Notes without a `## ` section are pointers or page stubs and are
 * skipped. Each note keeps its title and sections only: the source header (file, video,
 * cross-references) is dropped and links to other notes become plain text; the links survive
 * as `related` refs in both directions. Topics (path contains `/topics/`) take their title and
 * `aliases` from the frontmatter and keep the lead before the first `## ` as section `Tổng quan`.
 */
export function buildKb(files: KbFile[]): KbData {
  // Every source file maps to a note; files whose cleaned body equals an earlier one (lessons
  // copied between courses) map to that note instead of adding a duplicate.
  const sources: { path: string; raw: string; note: KbNote }[] = [];
  const byBody = new Map<string, KbNote>();
  for (const f of [...files].sort((a, b) => (a.path < b.path ? -1 : a.path > b.path ? 1 : 0))) {
    const raw = f.text.normalize("NFC").replace(/\r\n/g, "\n");
    const kind = f.path.includes("/topics/") ? "topic" : "note";
    const fm = kind === "topic" ? frontmatter(raw) : { title: undefined, aliases: [], rest: raw };
    const text = fm.rest;
    const first = noteSections(text)[0];
    if (!first) continue;
    const h1 = /^# (.+)$/m.exec(text);
    const rawTitle = (kind === "topic" ? fm.title : undefined) ?? h1?.[1] ?? posix.basename(f.path, ".md");
    const title = kind === "topic" ? rawTitle.trim() : cleanTitle(rawTitle);
    let head = "";
    if (kind === "topic") {
      const lead = text.slice(h1 ? h1.index + h1[0].length : 0, first.start).trim();
      if (lead) head = `## ${OVERVIEW}\n\n${lead}\n\n`;
    }
    const body = `# ${title}\n\n${head}${text.slice(first.start)}`.replace(LINK, "$1").trimEnd() + "\n";
    let note = byBody.get(body);
    if (!note) {
      const ref = createHash("sha1").update(f.path).digest("hex").slice(0, 8);
      if (sources.some((s) => s.note.ref === ref)) throw new Error(`ref collision ${ref} at ${f.path}`);
      note = { ref, path: f.path, kind, title, ...(fm.aliases.length ? { aliases: fm.aliases } : {}), body, sections: noteSections(body), related: [] };
      byBody.set(body, note);
    } else (note.copies ??= []).push(f.path);
    sources.push({ path: f.path, raw, note });
  }
  const unique = [...byBody.values()];

  // Related: links anywhere in the original files (header included), made bidirectional.
  const byPath = new Map(sources.map((s) => [s.path, s.note]));
  const related = new Map(unique.map((n) => [n.ref, new Set<string>()]));
  for (const s of sources) {
    for (const m of s.raw.matchAll(LINK)) {
      let href: string;
      try {
        href = decodeURI(m[2]!);
      } catch {
        continue;
      }
      const target = byPath.get(posix.normalize(posix.join(posix.dirname(s.path), href)));
      if (!target || target === s.note) continue;
      related.get(s.note.ref)!.add(target.ref);
      related.get(target.ref)!.add(s.note.ref);
    }
  }
  const notes = unique.map((n) => ({ ...n, related: [...related.get(n.ref)!] }));

  const chunks: KbChunk[] = [];
  notes.forEach((note, n) => {
    note.sections.forEach((s, i) => {
      for (const [a, b] of ranges(note.body, s.start, note.sections[i + 1]?.start ?? note.body.length)) chunks.push({ n, s: i, a, b });
    });
  });
  return { notes, chunks, index: buildIndex(chunks, notes) };
}

function buildIndex(chunks: KbChunk[], notes: KbNote[]): KbData["index"] {
  const postings = new Map<string, number[]>();
  const len = chunks.map((c, i) => {
    const note = notes[c.n]!;
    // Aliases ride with the first chunk (the overview for topics) so an abbreviation finds the topic.
    const aliases = c.a === note.sections[0]?.start && note.aliases ? `\n${note.aliases.join("\n")}` : "";
    const tokens = tokenize(`${note.title}${aliases}\n${note.body.slice(c.a, c.b)}`);
    const tf = new Map<string, number>();
    for (const t of tokens) tf.set(t, (tf.get(t) ?? 0) + 1);
    for (const [t, count] of tf) {
      let p = postings.get(t);
      if (!p) postings.set(t, (p = []));
      p.push(i, count);
    }
    return tokens.length;
  });
  const terms: Record<string, string> = {};
  const maxDf = chunks.length * STOP_DF;
  for (const [t, p] of [...postings].sort(([a], [b]) => (a < b ? -1 : a > b ? 1 : 0))) {
    if (p.length / 2 > maxDf) continue;
    let s = "";
    let prev = 0;
    for (let i = 0; i < p.length; i += 2) {
      s += (p[i]! - prev).toString(36) + (p[i + 1]! > 1 ? `.${p[i + 1]!.toString(36)}` : "") + ",";
      prev = p[i]!;
    }
    terms[t] = s;
  }
  return { len, avgLen: chunks.length ? len.reduce((a, b) => a + b, 0) / chunks.length : 0, terms };
}
