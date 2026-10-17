import { BLOCK_KIND_LABEL, LINK_TYPE_LABEL } from "../schema/labels";
import type { PublicBlock, PublicChannel, PublicData, PublicLink, PublicPlatform } from "../schema/public";
import { deepFreeze } from "./freeze";
import { normalizeVi } from "./normalize";
import type { Ambiguous, BlockRef, ChannelSummary, LinkRef, NamedRef, UrlKind } from "./types";
import { urlFor } from "./urls";

/** Indexed, frozen view of the data shared by every Core module. */
export interface Model {
  data: PublicData;
  url(kind: UrlKind, id: string): string;
  blocks: Map<string, PublicBlock>;
  channels: Map<string, PublicChannel>;
  platforms: Map<string, PublicPlatform>;
  links: Map<string, PublicLink>;
  linksIn: Map<string, PublicLink[]>;
  linksOut: Map<string, PublicLink[]>;
  blockRef(id: string): BlockRef;
  linkRef(id: string): LinkRef;
  channelSummary(c: PublicChannel): ChannelSummary;
  platformRef(p: PublicPlatform): NamedRef;
}

export function buildModel(data: PublicData, baseUrl: string): Model {
  deepFreeze(data);
  const url = (kind: UrlKind, id: string) => urlFor(baseUrl, kind, id);
  const byId = <T extends { id: string }>(items: readonly T[]) => new Map(items.map((i) => [i.id, i]));
  const blocks = byId(data.blocks);
  const channels = byId(data.channels);
  const links = byId(data.links);
  const linksIn = new Map<string, PublicLink[]>(data.blocks.map((b) => [b.id, []]));
  const linksOut = new Map<string, PublicLink[]>(data.blocks.map((b) => [b.id, []]));
  for (const l of data.links) {
    linksOut.get(l.from)!.push(l);
    linksIn.get(l.to)!.push(l);
  }

  const blockRefs = new Map<string, BlockRef>();
  const blockRef = (id: string): BlockRef => {
    let ref = blockRefs.get(id);
    if (!ref) {
      const b = blocks.get(id)!;
      ref = deepFreeze({
        id: b.id,
        name: b.name,
        phase: b.phase,
        channel: b.channel,
        channelName: channels.get(b.channel)!.name,
        kind: b.kind,
        kindLabel: BLOCK_KIND_LABEL[b.kind],
        url: url("block", b.id),
      });
      blockRefs.set(id, ref);
    }
    return ref;
  };
  const linkRefs = new Map<string, LinkRef>();
  const linkRef = (id: string): LinkRef => {
    let ref = linkRefs.get(id);
    if (!ref) {
      const l = links.get(id)!;
      ref = deepFreeze({
        id: l.id,
        order: l.order,
        from: blockRef(l.from),
        to: blockRef(l.to),
        type: l.type,
        typeLabel: LINK_TYPE_LABEL[l.type],
        label: l.label,
        why: l.why,
        url: url("link", l.id),
      });
      linkRefs.set(id, ref);
    }
    return ref;
  };

  return {
    data,
    url,
    blocks,
    channels,
    platforms: byId(data.platforms),
    links,
    linksIn,
    linksOut,
    blockRef,
    linkRef,
    channelSummary: (c) => ({ id: c.id, name: c.name, covers: c.covers, url: url("channel", c.id) }),
    platformRef: (p) => ({ id: p.id, name: p.name, url: url("platform", p.id) }),
  };
}

export type ChannelMatch = { kind: "channel"; channel: PublicChannel } | { kind: "platform"; platform: PublicPlatform };

/** Channel id → platform id → channel name → platform name, all normalized. */
export function resolveChannel(m: Model, q: string): ChannelMatch | undefined {
  const n = normalizeVi(q);
  const channel = m.channels.get(n);
  if (channel) return { kind: "channel", channel };
  const platform = m.platforms.get(n);
  if (platform) return { kind: "platform", platform };
  const byName = m.data.channels.find((c) => normalizeVi(c.name) === n);
  if (byName) return { kind: "channel", channel: byName };
  const platformByName = m.data.platforms.find((p) => normalizeVi(p.name) === n);
  return platformByName && { kind: "platform", platform: platformByName };
}

/** Channels covered by a channel match (a platform expands to its channels). */
export function channelsOf(m: Model, match: ChannelMatch): PublicChannel[] {
  return match.kind === "channel" ? [match.channel] : m.data.channels.filter((c) => c.platform === match.platform.id);
}

/** Block id → unique normalized name; several equal names are ambiguous. */
export function resolveBlockByName(m: Model, q: string): PublicBlock | Ambiguous | undefined {
  const n = normalizeVi(q);
  const byId = m.blocks.get(n);
  if (byId) return byId;
  const named = m.data.blocks.filter((b) => normalizeVi(b.name) === n);
  if (named.length > 1) return { error: "ambiguous", query: q, candidates: named.map((b) => m.blockRef(b.id)) };
  return named[0];
}
