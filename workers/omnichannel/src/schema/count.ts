import type { Baseline, SourceData } from "./framework";

export function countsOf(data: SourceData): Baseline {
  return {
    phases: data.phases.length,
    platforms: data.platforms.length,
    channels: data.channels.length,
    blocks: data.blocks.length,
    links: data.links.length,
    noteItems: data.notes.reduce((n, g) => n + g.items.length, 0),
  };
}

export type RewrittenEntity = "phases" | "channels" | "blocks" | "links" | "noteItems";

export function countRewritten(data: SourceData): Record<RewrittenEntity, { rewritten: number; total: number }> {
  const tally = (items: { rewritten: boolean }[]) => ({
    rewritten: items.filter((i) => i.rewritten).length,
    total: items.length,
  });
  return {
    phases: tally(data.phases),
    channels: tally(data.channels),
    blocks: tally(data.blocks),
    links: tally(data.links),
    noteItems: tally(data.notes.flatMap((g) => g.items)),
  };
}
