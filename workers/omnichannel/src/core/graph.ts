import type { PublicLink } from "../schema/public";
import { channelsOf, resolveBlockByName, resolveChannel, type Model } from "./model";
import type { Ambiguous, Endpoint, LinkRef } from "./types";

const DEFAULT_PATHS = 3;
const MAX_PATHS = 5;

/** Block id → channel/platform → unique block name. */
export function resolveEndpoint(m: Model, q: string): { endpoint: Endpoint; blocks: string[] } | Ambiguous | undefined {
  const blockEndpoint = (id: string, name: string) => ({
    endpoint: { kind: "block" as const, id, name, url: m.url("block", id) },
    blocks: [id],
  });
  const byId = m.blocks.get(q.trim());
  if (byId) return blockEndpoint(byId.id, byId.name);
  const match = resolveChannel(m, q);
  if (match) {
    const channelIds = new Set(channelsOf(m, match).map((c) => c.id));
    const { id, name } = match.kind === "channel" ? match.channel : match.platform;
    return {
      endpoint: { kind: match.kind, id, name, url: m.url(match.kind, id) },
      blocks: m.data.blocks.filter((b) => channelIds.has(b.channel)).map((b) => b.id),
    };
  }
  const named = resolveBlockByName(m, q);
  if (!named || "error" in named) return named;
  return blockEndpoint(named.id, named.name);
}

/**
 * Directed multi-source BFS. Keeps only predecessors at minimal depth and stops
 * enumerating once `maxPaths` shortest paths are found.
 */
export function shortestPaths(m: Model, sources: string[], targets: string[], maxPaths = DEFAULT_PATHS): LinkRef[][] {
  const max = Math.min(Math.max(1, Math.floor(maxPaths)), MAX_PATHS);
  const targetSet = new Set(targets);
  const dist = new Map<string, number>(sources.map((s) => [s, 0]));
  const preds = new Map<string, PublicLink[]>();
  let frontier = sources;
  let reached: string[] = [];

  for (let depth = 1; frontier.length > 0 && reached.length === 0; depth++) {
    const next: string[] = [];
    for (const node of frontier) {
      for (const l of m.linksOut.get(node)!) {
        const seen = dist.get(l.to);
        if (seen === undefined) {
          dist.set(l.to, depth);
          preds.set(l.to, [l]);
          next.push(l.to);
        } else if (seen === depth) {
          preds.get(l.to)!.push(l);
        }
      }
    }
    // Targets in data order keep enumeration deterministic.
    reached = m.data.blocks.filter((b) => targetSet.has(b.id) && dist.get(b.id) === depth).map((b) => b.id);
    frontier = next;
  }

  // Predecessors were pushed in frontier order; restore data (link) order.
  for (const list of preds.values()) list.sort((a, b) => a.order - b.order);

  const paths: LinkRef[][] = [];
  const walk = (node: string, suffix: PublicLink[]) => {
    if (paths.length >= max) return;
    if (dist.get(node) === 0) {
      paths.push(suffix.map((l) => m.linkRef(l.id)));
      return;
    }
    for (const l of preds.get(node)!) walk(l.from, [l, ...suffix]);
  };
  for (const t of reached) walk(t, []);
  return paths;
}
