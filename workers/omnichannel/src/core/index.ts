import { BlockKind, LinkType } from "../schema/framework";
import { BLOCK_KIND_LABEL, LINK_TYPE_LABEL } from "../schema/labels";
import type { PublicChannel, PublicData, PublicPhase } from "../schema/public";
import { audit } from "./audit";
import { resolveEndpoint, shortestPaths } from "./graph";
import { buildModel, channelsOf, resolveBlockByName, resolveChannel, type Model } from "./model";
import { normalizeVi } from "./normalize";
import { search } from "./search";
import type { Core, NamedRef, NotFound, PhaseResult, PhaseWithUrl } from "./types";

export type * from "./types";

const SUGGESTIONS = 5;

function notFound(m: Model, query: string): NotFound {
  return { error: "not_found", query, suggestions: search(m, query, SUGGESTIONS).hits };
}

/** Deep-freezes `data` once and answers every query the MCP tools and the diagram need. */
export function createCore(data: PublicData, opts: { baseUrl: string }): Core {
  const m = buildModel(data, opts.baseUrl);
  const phaseWithUrl = (p: PublicPhase): PhaseWithUrl => ({ ...p, url: m.url("phase", p.id) });
  const channelRef = (c: PublicChannel): NamedRef => ({ id: c.id, name: c.name, url: m.url("channel", c.id) });

  return {
    overview() {
      return {
        meta: data.meta,
        counts: {
          phases: data.phases.length,
          platforms: data.platforms.length,
          channels: data.channels.length,
          blocks: data.blocks.length,
          links: data.links.length,
          noteItems: data.notes.reduce((n, g) => n + g.items.length, 0),
        },
        phases: data.phases.map(phaseWithUrl),
        platforms: data.platforms.map((p) => ({
          ...m.platformRef(p),
          channels: data.channels.filter((c) => c.platform === p.id).map(m.channelSummary),
        })),
        blockKinds: BlockKind.options.map((kind) => ({
          kind,
          label: BLOCK_KIND_LABEL[kind],
          count: data.blocks.filter((b) => b.kind === kind).length,
        })),
        linkTypes: LinkType.options.map((type) => ({
          type,
          label: LINK_TYPE_LABEL[type],
          count: data.links.filter((l) => l.type === type).length,
        })),
      };
    },

    phase(id) {
      const phase = data.phases.find((p) => p.id === id.trim().toUpperCase());
      if (!phase) return notFound(m, id);
      const inPhase = data.blocks.filter((b) => b.phase === phase.id);
      const ids = new Set(inPhase.map((b) => b.id));
      const blocksByChannel: PhaseResult["blocksByChannel"] = data.channels
        .map((c) => ({
          channel: channelRef(c),
          blocks: inPhase.filter((b) => b.channel === c.id).map((b) => m.blockRef(b.id)),
        }))
        .filter((g) => g.blocks.length > 0);
      return {
        phase: phaseWithUrl(phase),
        blocksByChannel,
        outgoingLinks: data.links.filter((l) => ids.has(l.from)).map((l) => m.linkRef(l.id)),
        incomingFromOtherPhases: data.links.filter((l) => ids.has(l.to) && !ids.has(l.from)).length,
      };
    },

    channel(q) {
      const match = resolveChannel(m, q);
      if (!match) return notFound(m, q);
      const blocksOf = (channelIds: Set<string>) =>
        data.blocks.filter((b) => channelIds.has(b.channel)).map((b) => m.blockRef(b.id));
      if (match.kind === "platform") {
        const channels = channelsOf(m, match);
        return {
          kind: "platform",
          platform: m.platformRef(match.platform),
          channels: channels.map(m.channelSummary),
          blocks: blocksOf(new Set(channels.map((c) => c.id))),
        };
      }
      const c = match.channel;
      return {
        kind: "channel",
        channel: { ...m.channelSummary(c), platform: m.platformRef(m.platforms.get(c.platform)!) },
        blocks: blocksOf(new Set([c.id])),
        linksIn: data.links.filter((l) => m.blocks.get(l.to)!.channel === c.id).map((l) => m.linkRef(l.id)),
        linksOut: data.links.filter((l) => m.blocks.get(l.from)!.channel === c.id).map((l) => m.linkRef(l.id)),
      };
    },

    block(q) {
      const b = resolveBlockByName(m, q);
      if (!b) return notFound(m, q);
      if ("error" in b) return b;
      return {
        block: { ...m.blockRef(b.id), tactic: b.tactic },
        inputs: m.linksIn.get(b.id)!.map((l) => m.linkRef(l.id)),
        outputs: m.linksOut.get(b.id)!.map((l) => m.linkRef(l.id)),
      };
    },

    link(id) {
      const l = m.links.get(id.trim());
      return l ? { link: m.linkRef(l.id) } : notFound(m, id);
    },

    search: (q, limit) => search(m, q, limit),

    path(from, to, maxPaths) {
      const a = resolveEndpoint(m, from);
      if (!a) return notFound(m, from);
      if ("error" in a) return a;
      const b = resolveEndpoint(m, to);
      if (!b) return notFound(m, to);
      if ("error" in b) return b;
      const ends = { from: a.endpoint, to: b.endpoint };
      if (a.blocks.some((id) => b.blocks.includes(id))) return { ...ends, paths: [], reason: "same_node" };
      const paths = shortestPaths(m, a.blocks, b.blocks, maxPaths);
      return paths.length > 0 ? { ...ends, paths } : { ...ends, paths: [], reason: "no_path" };
    },

    plan(queries) {
      const unknownChannels: string[] = [];
      const scope = new Set<string>();
      for (const q of queries) {
        const match = resolveChannel(m, q);
        if (!match) unknownChannels.push(q);
        else for (const c of channelsOf(m, match)) scope.add(c.id);
      }
      const inScope = (blockId: string) => scope.has(m.blocks.get(blockId)!.channel);
      const outbound = data.links.filter((l) => inScope(l.from) && !inScope(l.to));
      return {
        channels: data.channels.filter((c) => scope.has(c.id)).map(channelRef),
        unknownChannels,
        phases: data.phases.map((p) => ({
          phase: p.id,
          url: m.url("phase", p.id),
          blocks: data.blocks.filter((b) => b.phase === p.id && scope.has(b.channel)).map((b) => m.blockRef(b.id)),
        })),
        internalLinks: data.links.filter((l) => inScope(l.from) && inScope(l.to)).map((l) => m.linkRef(l.id)),
        outboundOpportunities: data.channels
          .map((c) => ({
            channel: channelRef(c),
            links: outbound.filter((l) => m.blocks.get(l.to)!.channel === c.id).map((l) => m.linkRef(l.id)),
          }))
          .filter((o) => o.links.length > 0),
      };
    },

    audit: (input) => audit(m, input),

    notes(topic) {
      const q = normalizeVi(topic ?? "");
      const groups = data.notes.filter(
        (g) => q === "" || normalizeVi(g.title).includes(q) || g.items.some((i) => normalizeVi(i.text).includes(q)),
      );
      return {
        updatedAt: data.meta.updatedAt,
        disclaimer: data.meta.disclaimer,
        sources: [...data.meta.noteSources],
        groups: groups.map((g) => ({ id: g.id, title: g.title, url: m.url("notes", g.id), items: g.items.map((i) => i.text) })),
      };
    },
  };
}
