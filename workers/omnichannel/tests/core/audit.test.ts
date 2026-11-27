import { describe, expect, test } from "vitest";
import type { Status } from "../../src/core/index";
import { loadCore } from "./helpers";

const core = loadCore();
const A = "p1-kenh-tiktok-thuong-hieu";
const B = "p2-zalo-oa-tu-van";
const LINK = `${A}--${B}`;
const present = (channel: string) => ({ channel, status: "present" as Status });
const SCOPE = [present("tiktok"), present("zalo"), present("website-email")];

describe("audit", () => {
  test("coverage mode never reports broken links", () => {
    const r = core.audit({ channels: SCOPE });
    expect(r.mode).toBe("coverage");
    expect(r.links.broken).toEqual([]);
    expect(r.links.active).toEqual([]);
    expect(r.scopeChannels).toEqual(["tiktok", "zalo", "website-email"]);
    const unverified = new Set(r.phases.flatMap((p) => p.unverified.map((b) => b.id)));
    const inScope = core.plan(["tiktok", "zalo", "website-email"]).phases.flatMap((p) => p.blocks);
    for (const b of inScope) expect(unverified.has(b.id)).toBe(true);
    for (const p of r.phases) expect(p.missing).toEqual([]);
    expect(r.links.unverified.map((l) => l.id)).toContain(LINK);
    expect(r.summary).toMatch(/không kết luận đứt chuỗi/);
  });

  test("chain mode reports a link with an absent end as broken", () => {
    const r = core.audit({
      channels: SCOPE,
      blocks: [
        { block: A, status: "present" },
        { block: B, status: "absent" },
      ],
    });
    expect(r.mode).toBe("chain");
    expect(r.links.broken.map((l) => l.id)).toContain(LINK);
    expect(r.phases.flatMap((p) => p.covered.map((b) => b.id))).toContain(A);
    expect(r.phases.flatMap((p) => p.missing.map((b) => b.id))).toEqual([B]);
  });

  test("chain mode with both ends present marks the link active", () => {
    const r = core.audit({
      channels: SCOPE,
      blocks: [
        { block: A, status: "present" },
        { block: B, status: "present" },
      ],
    });
    expect(r.links.active.map((l) => l.id)).toEqual([LINK]);
    expect(r.links.broken).toEqual([]);
  });

  test("a not_applicable channel contributes no missing blocks", () => {
    const r = core.audit({
      channels: [present("tiktok"), { channel: "meta-ads", status: "not_applicable" }],
      blocks: [{ block: A, status: "absent" }],
    });
    expect(r.excludedChannels).toEqual([{ channel: "meta-ads", status: "not_applicable" }]);
    const missing = r.phases.flatMap((p) => p.missing);
    expect(missing.some((b) => b.channel === "meta-ads")).toBe(false);
  });

  test("links leaving the scope are opportunities", () => {
    const r = core.audit({ channels: [present("tiktok")] });
    expect(r.links.opportunities.length).toBeGreaterThan(0);
    for (const l of r.links.opportunities) {
      expect(l.from.channel).toBe("tiktok");
      expect(l.to.channel).not.toBe("tiktok");
    }
  });

  test("an unknown channel is reported", () => {
    const r = core.audit({ channels: [present("Không có")] });
    expect(r.unknownInputs[0]).toMatchObject({ query: "Không có", reason: "not_found" });
  });

  test("an ambiguous block is reported with candidates and does not switch to chain mode", () => {
    const r = core.audit({ channels: SCOPE, blocks: [{ block: "Meta Ads", status: "present" }] });
    expect(r.unknownInputs[0]).toMatchObject({ query: "Meta Ads", reason: "ambiguous" });
    expect(r.unknownInputs[0]!.candidates).toHaveLength(4);
    expect(r.mode).toBe("coverage");
  });

  test("a channel status overrides its platform's status regardless of order", () => {
    for (const channels of [
      [present("Meta"), { channel: "threads", status: "absent" as Status }],
      [{ channel: "threads", status: "absent" as Status }, present("Meta")],
    ]) {
      const r = core.audit({ channels });
      expect(r.scopeChannels).not.toContain("threads");
      expect(r.scopeChannels).toContain("meta-ads");
      expect(r.excludedChannels).toEqual([{ channel: "threads", status: "absent" }]);
    }
  });

  test("a block outside the selected channels is reported, not silently dropped", () => {
    const r = core.audit({ channels: [present("tiktok")], blocks: [{ block: B, status: "absent" }] });
    expect(r.unknownInputs).toEqual([{ query: B, reason: "out_of_scope" }]);
    expect(r.mode).toBe("coverage");
    expect(r.links.broken).toEqual([]);
  });
});
