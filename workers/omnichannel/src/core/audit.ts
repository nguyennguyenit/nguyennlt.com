import { channelsOf, resolveBlockByName, resolveChannel, type Model } from "./model";
import type { AuditInput, AuditResult, BlockRef, Status } from "./types";

/**
 * Coverage mode (no in-scope block statuses) never concludes a broken chain;
 * chain mode marks links broken only when both ends are in scope and one is absent.
 * A channel's own status overrides the status of its platform, whatever the input order.
 */
export function audit(m: Model, input: AuditInput): AuditResult {
  const unknownInputs: AuditResult["unknownInputs"] = [];
  const byChannel = new Map<string, Status>();
  const byPlatform = new Map<string, Status>();
  for (const { channel, status } of input.channels) {
    const match = resolveChannel(m, channel);
    if (!match) {
      unknownInputs.push({ query: channel, reason: "not_found" });
      continue;
    }
    const target = match.kind === "channel" ? byChannel : byPlatform;
    for (const c of channelsOf(m, match)) if (!target.has(c.id)) target.set(c.id, status);
  }
  const channelStatus = (id: string) => byChannel.get(id) ?? byPlatform.get(id);

  const scope = new Set(m.data.channels.filter((c) => channelStatus(c.id) === "present").map((c) => c.id));
  const excludedChannels = m.data.channels.flatMap((c) => {
    const status = channelStatus(c.id);
    return status && status !== "present" ? [{ channel: c.id, status }] : [];
  });
  const inScope = (blockId: string) => scope.has(m.blocks.get(blockId)!.channel);

  const blockStatus = new Map<string, Status>();
  for (const { block, status } of input.blocks ?? []) {
    const b = resolveBlockByName(m, block);
    if (!b) unknownInputs.push({ query: block, reason: "not_found" });
    else if ("error" in b) unknownInputs.push({ query: block, reason: "ambiguous", candidates: b.candidates });
    else if (!inScope(b.id)) unknownInputs.push({ query: block, reason: "out_of_scope" });
    else blockStatus.set(b.id, status);
  }
  const mode = blockStatus.size > 0 ? "chain" : "coverage";
  const statusOf = (blockId: string): Status => blockStatus.get(blockId) ?? "unknown";

  const phases = m.data.phases.map((p) => {
    const buckets: Record<Status, BlockRef[]> = { present: [], absent: [], unknown: [], not_applicable: [] };
    for (const b of m.data.blocks) if (b.phase === p.id && scope.has(b.channel)) buckets[statusOf(b.id)].push(m.blockRef(b.id));
    return { phase: p.id, covered: buckets.present, missing: buckets.absent, unverified: buckets.unknown, notApplicable: buckets.not_applicable };
  });

  const links: AuditResult["links"] = { active: [], broken: [], unverified: [], opportunities: [] };
  for (const l of m.data.links) {
    if (!inScope(l.from)) continue;
    const ref = m.linkRef(l.id);
    if (!inScope(l.to)) links.opportunities.push(ref);
    else if (mode === "chain" && statusOf(l.from) === "present" && statusOf(l.to) === "present") links.active.push(ref);
    else if (mode === "chain" && (statusOf(l.from) === "absent" || statusOf(l.to) === "absent")) links.broken.push(ref);
    else links.unverified.push(ref);
  }

  const blockCount = m.data.blocks.filter((b) => scope.has(b.channel)).length;
  const summary =
    mode === "coverage"
      ? `Chế độ coverage: ${scope.size} kênh, ${blockCount} khối, không kết luận đứt chuỗi.`
      : `Chế độ chain: ${scope.size} kênh, ${blockCount} khối; ${links.active.length} liên kết chạy, ${links.broken.length} liên kết đứt, ${links.unverified.length} chưa xác minh.`;

  return { mode, scopeChannels: [...scope], excludedChannels, unknownInputs, phases, links, summary };
}
