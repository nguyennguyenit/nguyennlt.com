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
  title: string;
  section: string;
  snippet: string;
  score: number;
}

export interface KbSearchResult {
  query: string;
  hits: KbHit[];
  hint?: string;
}

export interface KbNoteResult {
  ref: string;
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
  read(ref: string, section?: string): KbNoteResult | KbMiss;
}
