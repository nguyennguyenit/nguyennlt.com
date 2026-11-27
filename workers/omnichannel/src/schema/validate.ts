import { countsOf } from "./count";
import type { Baseline, SourceData } from "./framework";
import { scanText } from "./patterns";
import { walkStrings } from "./walk";

function dupIds(kind: string, items: { id: string }[], errors: string[]) {
  const seen = new Set<string>();
  for (const { id } of items) {
    if (seen.has(id)) errors.push(`DUP_ID ${kind} ${id}`);
    seen.add(id);
  }
}

/** Returns human-readable errors; an empty array means the dataset is valid. */
export function validateDataset(data: SourceData, baseline: Baseline): string[] {
  const errors: string[] = [];

  dupIds("phase", data.phases, errors);
  dupIds("platform", data.platforms, errors);
  dupIds("channel", data.channels, errors);
  dupIds("block", data.blocks, errors);
  dupIds("link", data.links, errors);
  dupIds("note", data.notes, errors);

  const phases = new Set(data.phases.map((p) => p.id));
  const platforms = new Set(data.platforms.map((p) => p.id));
  const channels = new Set(data.channels.map((c) => c.id));
  const blocks = new Set(data.blocks.map((b) => b.id));

  for (const c of data.channels) {
    if (!platforms.has(c.platform)) errors.push(`BAD_REF channel ${c.id} platform ${c.platform}`);
  }
  for (const b of data.blocks) {
    if (!phases.has(b.phase)) errors.push(`BAD_REF block ${b.id} phase ${b.phase}`);
    if (!channels.has(b.channel)) errors.push(`BAD_REF block ${b.id} channel ${b.channel}`);
  }
  const orders = new Set<number>();
  for (const l of data.links) {
    if (!blocks.has(l.from)) errors.push(`BAD_REF link ${l.id} from ${l.from}`);
    if (!blocks.has(l.to)) errors.push(`BAD_REF link ${l.id} to ${l.to}`);
    if (l.id !== `${l.from}--${l.to}`) errors.push(`LINK_ID ${l.id} expected ${l.from}--${l.to}`);
    if (orders.has(l.order)) errors.push(`ORDER duplicate ${l.order} at ${l.id}`);
    orders.add(l.order);
  }

  const counts = countsOf(data);
  for (const key of Object.keys(baseline) as (keyof Baseline)[]) {
    if (counts[key] !== baseline[key]) errors.push(`COUNT ${key} ${counts[key]} != baseline ${baseline[key]}`);
  }

  walkStrings(data, (s, path) => {
    for (const hit of scanText(s)) errors.push(`${hit} at ${path}`);
  });

  const linked = new Set(data.links.flatMap((l) => [l.from, l.to]));
  for (const b of data.blocks) {
    if (!linked.has(b.id)) errors.push(`ORPHAN block ${b.id}`);
  }

  return errors;
}
