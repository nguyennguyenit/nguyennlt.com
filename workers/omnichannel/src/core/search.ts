import type { Model } from "./model";
import { normalizeVi } from "./normalize";
import type { SearchHit, SearchResult } from "./types";

const DEFAULT_LIMIT = 20;
const MAX_LIMIT = 50;
const SNIPPET = 160;

const snippet = (s: string) => (s.length > SNIPPET ? `${s.slice(0, SNIPPET - 1)}…` : s);

/** Rank 2–4 for a name/title match, or undefined. */
function nameRank(name: string, q: string): number | undefined {
  const n = normalizeVi(name);
  if (n === q) return 2;
  if (n.startsWith(q)) return 3;
  if (n.includes(q)) return 4;
  return undefined;
}

/**
 * Ranked diacritic-insensitive search. Lower rank wins; ties keep data order
 * (blocks, channels, platforms, links by order, notes).
 */
export function search(m: Model, query: string, limit = DEFAULT_LIMIT): SearchResult {
  const q = normalizeVi(query);
  if (q === "") return { query, hits: [] };
  const ranked: { rank: number; hit: SearchHit }[] = [];
  const add = (rank: number | undefined, hit: SearchHit) => {
    if (rank !== undefined) ranked.push({ rank, hit });
  };

  for (const b of m.data.blocks) {
    const rank = b.id === q ? 1 : (nameRank(b.name, q) ?? (normalizeVi(b.tactic).includes(q) ? 5 : undefined));
    add(rank, { kind: "block", id: b.id, title: b.name, snippet: snippet(b.tactic), url: m.url("block", b.id) });
  }
  for (const c of m.data.channels) {
    add(c.id === q ? 1 : nameRank(c.name, q), { kind: "channel", id: c.id, title: c.name, snippet: snippet(c.covers), url: m.url("channel", c.id) });
  }
  for (const p of m.data.platforms) {
    const names = m.data.channels.filter((c) => c.platform === p.id).map((c) => c.name);
    add(p.id === q ? 1 : nameRank(p.name, q), { kind: "platform", id: p.id, title: p.name, snippet: snippet(names.join(", ")), url: m.url("platform", p.id) });
  }
  for (const l of m.data.links) {
    const rank = l.id === q ? 1 : normalizeVi(l.label).includes(q) || normalizeVi(l.why).includes(q) ? 6 : undefined;
    add(rank, { kind: "link", id: l.id, title: l.label, snippet: snippet(l.why), url: m.url("link", l.id) });
  }
  for (const g of m.data.notes) {
    const item = g.items.find((i) => normalizeVi(i.text).includes(q));
    const rank = g.id === q ? 1 : (nameRank(g.title, q) ?? (item ? 7 : undefined));
    add(rank, { kind: "notes", id: g.id, title: g.title, snippet: snippet((item ?? g.items[0]!).text), url: m.url("notes", g.id) });
  }

  const max = Math.min(Math.max(1, Math.floor(limit)), MAX_LIMIT);
  // Array.prototype.sort is stable, so equal ranks keep data order.
  return { query, hits: ranked.sort((a, b) => a.rank - b.rank).slice(0, max).map((r) => r.hit) };
}
