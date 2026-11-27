import { BLOCK_KINDS, LINK_TYPES } from "../../src/schema/enums";
import type { BlockKind, LinkType } from "../../src/schema/framework";

export type View = "grid" | "phases" | "links";

export interface ViewState {
  view: View;
  /** Selection; precedence block > link > channel > platform > phase > notes. */
  block?: string;
  link?: string;
  channel?: string;
  platform?: string;
  phase?: string;
  notes?: string;
  kinds: BlockKind[];
  types: LinkType[];
  q?: string;
  collapsed: string[];
}

export const SELECTION_KEYS = ["block", "link", "channel", "platform", "phase", "notes"] as const;
export type SelectionKey = (typeof SELECTION_KEYS)[number];
const VIEWS: readonly View[] = ["grid", "phases", "links"];

const list = (v: string | null) => (v ? v.split(",").filter((x) => x.length > 0) : []);
const oneOf = <T extends string>(allowed: readonly T[], values: string[]) =>
  values.filter((v): v is T => (allowed as readonly string[]).includes(v));

export function parseState(search: string): ViewState {
  const p = new URLSearchParams(search);
  const state: ViewState = {
    view: oneOf(VIEWS, [p.get("view") ?? ""])[0] ?? "grid",
    kinds: oneOf(BLOCK_KINDS, list(p.get("kind"))),
    types: oneOf(LINK_TYPES, list(p.get("type"))),
    collapsed: list(p.get("collapsed")),
  };
  for (const key of SELECTION_KEYS) {
    const v = p.get(key);
    if (v) state[key] = v;
  }
  const q = p.get("q");
  if (q) state.q = q;
  return state;
}

/** Canonical order view,block,link,channel,platform,phase,notes,kind,type,q,collapsed; defaults omitted. */
export function serializeState(s: ViewState): string {
  const p = new URLSearchParams();
  if (s.view !== "grid") p.set("view", s.view);
  for (const key of SELECTION_KEYS) {
    const v = s[key];
    if (v) p.set(key, v);
  }
  if (s.kinds.length > 0) p.set("kind", s.kinds.join(","));
  if (s.types.length > 0) p.set("type", s.types.join(","));
  if (s.q) p.set("q", s.q);
  if (s.collapsed.length > 0) p.set("collapsed", s.collapsed.join(","));
  return p.toString().replaceAll("%2C", ",");
}

/** The single active selection, by precedence. */
export function selectionOf(s: ViewState): { key: SelectionKey; id: string } | undefined {
  for (const key of SELECTION_KEYS) {
    const id = s[key];
    if (id) return { key, id };
  }
  return undefined;
}

/** Copy of `s` with every selection cleared and `key` set to `id`. */
export function select(s: ViewState, key: SelectionKey, id: string): ViewState {
  const next: ViewState = { ...s };
  for (const k of SELECTION_KEYS) delete next[k];
  next[key] = id;
  return next;
}
