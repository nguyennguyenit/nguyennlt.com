import type { SourceData } from "./framework";

type Strip<T> = T extends (infer U)[]
  ? Strip<U>[]
  : T extends object
    ? { [K in keyof T as K extends "rewritten" ? never : K]: Strip<T[K]> }
    : T;

/** SourceData with every internal `rewritten` key removed. */
export type PublicData = Strip<SourceData>;
export type PublicPhase = PublicData["phases"][number];
export type PublicPlatform = PublicData["platforms"][number];
export type PublicChannel = PublicData["channels"][number];
export type PublicBlock = PublicData["blocks"][number];
export type PublicLink = PublicData["links"][number];
export type PublicNoteGroup = PublicData["notes"][number];

function strip({ rewritten: _, ...rest }: { rewritten: boolean } & Record<string, unknown>) {
  return rest;
}

export function toPublic(data: SourceData): PublicData {
  return {
    meta: { ...data.meta, noteSources: [...data.meta.noteSources] },
    phases: data.phases.map((p) => ({ ...strip(p), producesForNextPhase: [...p.producesForNextPhase] })),
    platforms: data.platforms.map((p) => ({ ...p })),
    channels: data.channels.map(strip),
    blocks: data.blocks.map(strip),
    links: data.links.map(strip),
    notes: data.notes.map((g) => ({ id: g.id, title: g.title, items: g.items.map(strip) })),
  } as PublicData;
}
