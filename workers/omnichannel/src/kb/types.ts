/** `generated/kb.json`: knowledge notes with a prebuilt search index. */
export interface KbData {
  notes: KbNote[];
  /** Search units: note sections, split at ~1600 chars. */
  chunks: KbChunk[];
  index: KbIndex;
}

export interface KbNote {
  /** Stable 8-hex id derived from the source path. */
  ref: string;
  /** Canonical source path, relative to the knowledge root (`marketing/topics/x/y.md`). */
  path: string;
  /** Topics (`/topics/` in the path) are synthesized pages; notes are single course lessons. */
  kind: "topic" | "note";
  /** Other source paths whose body is identical to this note (lessons copied between courses). */
  copies?: string[];
  /** Topic frontmatter `aliases`; searchable with the title and overview, not part of `body`. */
  aliases?: string[];
  title: string;
  /** Markdown with the source header removed and links to other notes turned into plain text. */
  body: string;
  /** `## ` headings in order; `start` is the character offset in `body`. */
  sections: { heading: string; start: number }[];
  /** Refs of notes linked from or to this one. */
  related: string[];
}

export interface KbChunk {
  /** Index into `notes`. */
  n: number;
  /** Index into the note's `sections`. */
  s: number;
  /** `[a, b)` character range of the note's `body`. */
  a: number;
  b: number;
}

export interface KbIndex {
  /** Folded-token count per chunk. */
  len: number[];
  avgLen: number;
  /**
   * term → postings `"<delta chunk id base36>[.<tf base36>],…"`. Terms in more than
   * `STOP_DF` of chunks are left out; phrase matching still sees them.
   */
  terms: Record<string, string>;
}

export interface KbMiss {
  error: "not_found";
  query: string;
  hint?: string;
}

export interface KbHit {
  ref: string;
  path: string;
  kind: "topic" | "note";
  title: string;
  section: string;
  snippet: string;
  /** Length in characters of the matching chunk (what kb_read would add as context). */
  chars: number;
  score: number;
}

export interface KbSearchResult {
  query: string;
  hits: KbHit[];
  hint?: string;
}

export interface KbNoteResult {
  ref: string;
  path: string;
  kind: "topic" | "note";
  title: string;
  sections: string[];
  related: { ref: string; title: string }[];
  /** Section returned, when `section` was given. */
  section?: string;
  body: string;
  truncated?: true;
  hint?: string;
}

export interface Kb {
  search(query: string, limit?: number): KbSearchResult;
  /** `ref` is a hit ref or a knowledge-root-relative source path. */
  read(ref: string, section?: string): KbNoteResult | KbMiss;
}
