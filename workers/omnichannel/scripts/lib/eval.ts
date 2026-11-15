/** Retrieval eval over `<knowledge repo>/eval/kb.jsonl`; pure metrics, no I/O besides `parseEvalSet`. */

export const ONE_STEP_GROUPS = ["overview", "detail", "alias", "conflict"] as const;
const HIT_TOP = 5;
const EVIDENCE_TOP = 10;

export interface EvalQuery {
  id: string;
  group: string;
  q: string;
  any: string[];
  all?: string[];
  holdout: boolean;
  why?: string;
}

/** A search hit as far as the eval cares; `path` is missing on hits from builds before topics existed. */
export interface EvalHit {
  ref: string;
  path?: string;
  score: number;
  chars?: number;
  snippet?: string;
}

/** One query's results, as the agent sees them: the first 5 and 10 hits of `kb_search`. */
export interface RankedQuery {
  query: EvalQuery;
  /** Distinct documents (knowledge-root-relative paths) of the top-5 hits, in rank order. */
  docs5: string[];
  /** Distinct documents of the top-10 hits, in rank order. */
  docs10: string[];
  /** Top score; 0 without hits. */
  top: number;
  /** Characters of the top-5 hit chunks together (context cost). */
  chars: number;
}

export interface Bucket {
  n: number;
  hit5: number;
  evidence: number;
  meanChars: number;
}

export interface Report {
  /** `<group>` → bucket, for non-holdout, holdout and both. */
  groups: Record<"all" | "tuned" | "holdout", Record<string, Bucket>>;
  /** Combined bucket of overview + detail + alias + conflict, per split. */
  oneStep: Record<"all" | "tuned" | "holdout", Bucket>;
  ook: { id: string; top: number; confident: boolean }[];
  medianTop: number;
  failures: { id: string; docs: string[] }[];
  /** Multi queries whose evidence is incomplete, with the `all` paths missing from the top-10 hits. */
  gaps: { id: string; missing: string[] }[];
}

/** Maps hits to documents: the hit `path`, else the path registered for its `ref`; order kept, duplicates dropped. */
export function hitDocs(hits: EvalHit[], pathOfRef?: ReadonlyMap<string, string>): string[] {
  const docs: string[] = [];
  for (const h of hits) {
    const p = h.path ?? pathOfRef?.get(h.ref);
    if (p === undefined) throw new Error(`hit ${h.ref} has no path`);
    if (!docs.includes(p)) docs.push(p);
  }
  return docs;
}

/** Packs one search result list into what the metrics need. */
export function rankQuery(query: EvalQuery, hits: EvalHit[], pathOfRef?: ReadonlyMap<string, string>): RankedQuery {
  return {
    query,
    docs5: hitDocs(hits.slice(0, HIT_TOP), pathOfRef),
    docs10: hitDocs(hits.slice(0, EVIDENCE_TOP), pathOfRef),
    top: hits[0]?.score ?? 0,
    chars: hits.slice(0, HIT_TOP).reduce((a, h) => a + (h.chars ?? h.snippet?.length ?? 0), 0),
  };
}

/** Hit@5: any acceptable document among the documents of the top-5 hits. */
export function isHit(r: RankedQuery): boolean {
  return r.query.any.some((p) => r.docs5.includes(p));
}

/** Evidence complete: multi → every `all` path among the top-10 hits' documents; others → any `any` path there. */
export function isEvidence(r: RankedQuery): boolean {
  const { all, any } = r.query;
  return all && all.length > 0 ? all.every((p) => r.docs10.includes(p)) : any.some((p) => r.docs10.includes(p));
}

function bucket(rs: RankedQuery[]): Bucket {
  const chars = rs.map((r) => r.chars);
  return {
    n: rs.length,
    hit5: rs.filter(isHit).length,
    evidence: rs.filter(isEvidence).length,
    meanChars: chars.length ? chars.reduce((a, b) => a + b, 0) / chars.length : 0,
  };
}

export function median(xs: number[]): number {
  if (xs.length === 0) return 0;
  const s = [...xs].sort((a, b) => a - b);
  const m = s.length >> 1;
  return s.length % 2 ? s[m]! : (s[m - 1]! + s[m]!) / 2;
}

/** Hit@5, evidence-complete and context cost per group and split; ook confidence against the answerable median. */
export function metrics(ranked: RankedQuery[]): Report {
  const answerable = ranked.filter((r) => r.query.group !== "ook");
  const medianTop = median(answerable.map((r) => r.top));
  const splits = {
    all: () => true,
    tuned: (r: RankedQuery) => !r.query.holdout,
    holdout: (r: RankedQuery) => r.query.holdout,
  };
  const groups = {} as Report["groups"];
  const oneStep = {} as Report["oneStep"];
  for (const [name, keep] of Object.entries(splits) as [keyof typeof splits, (r: RankedQuery) => boolean][]) {
    const rs = answerable.filter(keep);
    groups[name] = {};
    for (const g of [...new Set(rs.map((r) => r.query.group))].sort()) groups[name][g] = bucket(rs.filter((r) => r.query.group === g));
    oneStep[name] = bucket(rs.filter((r) => (ONE_STEP_GROUPS as readonly string[]).includes(r.query.group)));
  }
  return {
    groups,
    oneStep,
    ook: ranked.filter((r) => r.query.group === "ook").map((r) => ({ id: r.query.id, top: r.top, confident: r.top >= medianTop })),
    medianTop,
    failures: answerable.filter((r) => !isHit(r)).map((r) => ({ id: r.query.id, docs: r.docs5 })),
    gaps: answerable
      .filter((r) => r.query.all?.length && !isEvidence(r))
      .map((r) => ({ id: r.query.id, missing: r.query.all!.filter((p) => !r.docs10.includes(p)) })),
  };
}

/** Parses `kb.jsonl` (one JSON object per line; blank lines ignored). */
export function parseEvalSet(text: string): EvalQuery[] {
  return text
    .split(/\r?\n/)
    .map((l, i) => ({ l: l.trim(), i }))
    .filter(({ l }) => l !== "")
    .map(({ l, i }) => {
      const o = JSON.parse(l) as Partial<EvalQuery>;
      if (typeof o.id !== "string" || typeof o.q !== "string" || typeof o.group !== "string" || !Array.isArray(o.any)) throw new Error(`eval line ${i + 1}: needs id, group, q, any`);
      return { id: o.id, group: o.group, q: o.q, any: o.any, ...(o.all ? { all: o.all } : {}), holdout: o.holdout === true, ...(o.why ? { why: o.why } : {}) };
    });
}
