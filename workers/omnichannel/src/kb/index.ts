import { normalizeVi } from "../core/normalize";
import { foldKeepLength, tokenize } from "./text";
import type { Kb, KbData, KbHit } from "./types";

export type * from "./types";

const DEFAULT_LIMIT = 10;
const MAX_LIMIT = 30;
/** Candidates re-ranked with the phrase bonus. */
const RERANK = 50;
const SNIPPET = 320;
const K1 = 1.2;
const B = 0.75;
/**
 * Preference for synthesized topics, applied after BM25 so tuning never touches the index.
 * A topic chunk scores TOPIC_BOOST × its BM25 score, so it wins over a note chunk when the raw
 * scores are within that factor of each other.
 */
const TOPIC_BOOST = 1.15;
/**
 * Field boost: the score is multiplied by 1 + TITLE_BOOST × (share of the distinct query terms
 * found in the note title and, for topics, aliases). A query that names the topic outranks
 * chunks that merely mention the words.
 */
const TITLE_BOOST = 0.5;
/** A body longer than this is returned as an outline unless a section is asked for. */
const BODY_MAX = 30_000;

/** Answers the kb_* MCP tools over a prebuilt `KbData`. */
export function createKb(data: KbData): Kb {
  const byRef = new Map(data.notes.map((n) => [n.ref, n]));
  const byPath = new Map(data.notes.flatMap((n) => [n.path, ...(n.copies ?? [])].map((p) => [p, n] as const)));
  // Title + alias tokens per note, for the field boost.
  const headTerms = data.notes.map((n) => new Set(tokenize([n.title, ...(n.aliases ?? [])].join("\n"))));
  const n = data.chunks.length;

  return {
    search(query, limit = DEFAULT_LIMIT) {
      const max = Math.min(Math.max(1, Math.floor(limit)), MAX_LIMIT);
      const terms = [...new Set(tokenize(query))];
      const indexed = terms.filter((t) => data.index.terms[t] !== undefined);
      const scores = new Map<number, number>();
      for (const term of indexed) {
        const entries = data.index.terms[term]!.split(",");
        entries.pop();
        const idf = Math.log(1 + (n - entries.length + 0.5) / (entries.length + 0.5));
        let id = 0;
        for (const e of entries) {
          const dot = e.indexOf(".");
          id += parseInt(dot < 0 ? e : e.slice(0, dot), 36);
          const tf = dot < 0 ? 1 : parseInt(e.slice(dot + 1), 36);
          const norm = tf + K1 * (1 - B + (B * data.index.len[id]!) / data.index.avgLen);
          scores.set(id, (scores.get(id) ?? 0) + (idf * tf * (K1 + 1)) / norm);
        }
      }

      const phrase = normalizeVi(query);
      const exact = query.trim().toLowerCase();
      const textOf = (id: number) => {
        const c = data.chunks[id]!;
        return data.notes[c.n]!.body.slice(c.a, c.b);
      };
      const hits: KbHit[] = [...scores]
        .sort((a, b) => b[1] - a[1])
        .slice(0, RERANK)
        .map(([id, score]) => {
          const x = textOf(id);
          const note = data.notes[data.chunks[id]!.n]!;
          let bonus = note.kind === "topic" ? TOPIC_BOOST : 1;
          if (indexed.length > 0) {
            const head = headTerms[data.chunks[id]!.n]!;
            bonus *= 1 + (TITLE_BOOST * indexed.filter((t) => head.has(t)).length) / indexed.length;
          }
          if (terms.length > 1 && normalizeVi(x).includes(phrase)) bonus += 1;
          if (x.toLowerCase().includes(exact)) bonus += 0.25;
          return { id, score: score * bonus };
        })
        .sort((a, b) => b.score - a.score)
        .slice(0, max)
        .map(({ id, score }) => {
          const c = data.chunks[id]!;
          const note = data.notes[c.n]!;
          return {
            ref: note.ref,
            path: note.path,
            kind: note.kind,
            title: note.title,
            section: note.sections[c.s]!.heading,
            snippet: snippet(textOf(id), phrase, indexed),
            chars: c.b - c.a,
            score: Math.round(score * 100) / 100,
          };
        });
      return {
        query,
        hits,
        ...(terms.length > 0 && indexed.length === 0 ? { hint: "Không có từ khoá nào trong kho hoặc chỉ toàn từ quá phổ biến; thử từ cụ thể hơn." } : {}),
      };
    },

    read(ref, sectionQ) {
      const key = ref.trim();
      const note = byRef.get(key.toLowerCase()) ?? byPath.get(key.replace(/\\/g, "/").replace(/^\.\//, ""));
      if (!note) return { error: "not_found", query: ref, hint: "Lấy `ref` hoặc `path` từ kb_search." };
      const base = {
        ref: note.ref,
        path: note.path,
        kind: note.kind,
        title: note.title,
        sections: note.sections.map((s) => s.heading),
        related: note.related.map((r) => ({ ref: r, title: byRef.get(r)!.title })),
      };
      if (sectionQ !== undefined) {
        const q = normalizeVi(sectionQ);
        // "3" → the section numbered "3."; otherwise exact, then substring heading match.
        const i = /^\d+$/.test(q)
          ? note.sections.findIndex((s) => s.heading.startsWith(`${q}.`))
          : [(h: string) => h === q, (h: string) => h.includes(q)].map((f) => note.sections.findIndex((s) => f(normalizeVi(s.heading)))).find((x) => x >= 0) ?? -1;
        if (i < 0) return { error: "not_found", query: sectionQ, hint: `Mục có trong ghi chú: ${base.sections.join(" | ")}` };
        const s = note.sections[i]!;
        return { ...base, section: s.heading, body: note.body.slice(s.start, note.sections[i + 1]?.start ?? note.body.length).trim() };
      }
      if (note.body.length > BODY_MAX) {
        return { ...base, body: note.body.slice(0, BODY_MAX), truncated: true, hint: "Ghi chú dài: gọi lại với `section` (tên hoặc số mục)." };
      }
      return { ...base, body: note.body };
    },
  };
}

/** Window around the phrase, else the first indexed term, else the chunk start. */
function snippet(text: string, phrase: string, terms: string[]): string {
  const folded = foldKeepLength(text);
  let at = phrase ? folded.indexOf(phrase) : -1;
  for (const t of terms) {
    if (at >= 0) break;
    at = folded.search(new RegExp(`(?<![\\p{L}\\p{N}])${t}(?![\\p{L}\\p{N}])`, "u"));
  }
  const begin = Math.max(0, at - SNIPPET / 3);
  const end = Math.min(text.length, begin + SNIPPET);
  return `${begin > 0 ? "…" : ""}${text.slice(begin, end).replace(/\s+/g, " ").trim()}${end < text.length ? "…" : ""}`;
}
