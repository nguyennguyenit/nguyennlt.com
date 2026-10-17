import { z } from "zod";
import { PhaseId, SourceData, type Block, type Channel, type Link, type NoteGroup, type Phase } from "../schema/framework";
import { channelIdByLetter, channelIdByName, mapKind, mapLinkType, platformIdByName, slugify } from "./maps";
import { clean } from "./sanitize";

export const PHASE_IDS = PhaseId.options;

// Source payload shapes (observed 2026-10-17). Unknown keys (credit, url, relatedPosts, …) are dropped by zod.
const SourceOverview = z.object({
  idea: z.string(),
  counts: z.object({ phases: z.number(), channels: z.number(), blocks: z.number(), links: z.number() }),
  phases: z.array(
    z.object({
      phase: PhaseId,
      name: z.string(),
      customerQuestion: z.string(),
      producesForNextPhase: z.array(z.string()),
      saleSeasonRhythm: z.string(),
    }),
  ),
  platforms: z.array(
    z.object({
      platform: z.string(),
      channels: z.array(z.object({ id: z.string(), name: z.string(), covers: z.string(), platform: z.string() })),
    }),
  ),
});
const SourceRef = z.object({ id: z.string() });
const SourcePhase = z.object({
  blocksByChannel: z.array(
    z.object({
      blocks: z.array(
        z.object({ id: z.string(), name: z.string(), channel: z.string(), phase: z.string(), kind: z.string(), tactic: z.string() }),
      ),
    }),
  ),
  outgoingLinks: z.array(
    z.object({ no: z.number(), from: SourceRef, to: SourceRef, type: z.string(), label: z.string(), why: z.string() }),
  ),
});
const SourceNotes = z.object({
  updatedAt: z.string().regex(/^\d{2}\/\d{2}\/\d{4}$/),
  sources: z.string(),
  notes: z.array(z.object({ title: z.string(), items: z.array(z.string()) })),
});

export type RawSource = { overview: unknown; phases: Partial<Record<PhaseId, unknown>>; notes: unknown };

export const TITLE = "Framework marketing đa kênh";
export const DISCLAIMER =
  "Framework mang tính tham khảo. Chính sách nền tảng và quy định pháp lý thay đổi thường xuyên; đối chiếu trang chính thức trước khi áp dụng cho khách.";

/** Source counts declared by the overview; the importer cross-checks them against the result. */
export function overviewCounts(overview: unknown) {
  return SourceOverview.parse(overview).counts;
}

/** Pure mapping from source payloads to our schema; every kept string goes through `clean`. */
export function transform(raw: RawSource): SourceData {
  const overview = SourceOverview.parse(raw.overview);
  const notes = SourceNotes.parse(raw.notes);
  const phasePayloads = Object.values(raw.phases).map((p) => SourcePhase.parse(p));

  const phases: Phase[] = overview.phases.map((p) => ({
    id: p.phase,
    name: clean(p.name),
    customerQuestion: clean(p.customerQuestion),
    producesForNextPhase: p.producesForNextPhase.map(clean),
    saleSeasonRhythm: clean(p.saleSeasonRhythm),
    rewritten: false,
  }));

  const platforms = overview.platforms.map((p) => ({ id: platformIdByName(p.platform), name: clean(p.platform) }));
  const channels: Channel[] = overview.platforms.flatMap((p) =>
    p.channels.map((c) => ({
      id: channelIdByLetter(c.id),
      name: clean(c.name),
      covers: clean(c.covers),
      platform: platformIdByName(c.platform),
      rewritten: false,
    })),
  );

  const blockIdBySource = new Map<string, string>();
  const usedBlockIds = new Set<string>();
  const blocks: Block[] = phasePayloads.flatMap((p) =>
    p.blocksByChannel.flatMap((g) =>
      g.blocks.map((b) => {
        const phase = PhaseId.parse(b.phase.trim().split(/\s+/)[0]);
        const name = clean(b.name);
        const id = slugify(`${phase} ${name}`);
        if (usedBlockIds.has(id)) throw new Error(`BLOCK_ID_COLLISION ${id}`);
        usedBlockIds.add(id);
        blockIdBySource.set(b.id, id);
        return { id, name, phase, channel: channelIdByName(clean(b.channel)), kind: mapKind(b.kind), tactic: clean(b.tactic), rewritten: false };
      }),
    ),
  );

  const blockId = (sourceId: string) => {
    const id = blockIdBySource.get(sourceId);
    if (!id) throw new Error(`UNMAPPED block: ${sourceId}`);
    return id;
  };
  const links: Link[] = phasePayloads
    .flatMap((p) => p.outgoingLinks)
    .map((l) => {
      const from = blockId(l.from.id);
      const to = blockId(l.to.id);
      return { id: `${from}--${to}`, order: l.no, from, to, type: mapLinkType(clean(l.type)), label: clean(l.label), why: clean(l.why), rewritten: false };
    })
    .sort((a, b) => a.order - b.order);

  const noteGroups: NoteGroup[] = notes.notes.map((g) => ({
    id: slugify(clean(g.title)),
    title: clean(g.title),
    items: g.items.map((text) => ({ text: clean(text), rewritten: false })),
  }));

  const [dd, mm, yyyy] = notes.updatedAt.split("/");
  return SourceData.parse({
    meta: {
      title: TITLE,
      idea: clean(overview.idea),
      updatedAt: `${yyyy}-${mm}-${dd}`,
      disclaimer: DISCLAIMER,
      noteSources: notes.sources.split(",").map(clean).filter((s) => s.length > 0),
    },
    phases,
    platforms,
    channels,
    blocks,
    links,
    notes: noteGroups,
  });
}
