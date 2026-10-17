import { expect, test } from "vitest";
import { loadCore } from "./helpers";

const core = loadCore();
const IDS = ["tiktok", "zalo", "website-email"];

test("plan for three channels stays inside them and lists outbound opportunities", () => {
  const r = core.plan(["TikTok", "Zalo", "Website, email"]);
  expect(r.unknownChannels).toEqual([]);
  expect(r.channels.map((c) => c.id)).toEqual(IDS);
  const blocks = r.phases.flatMap((p) => p.blocks);
  expect(blocks.length).toBeGreaterThan(0);
  for (const b of blocks) expect(IDS).toContain(b.channel);
  expect(r.internalLinks.length).toBeGreaterThan(0);
  for (const l of r.internalLinks) {
    expect(IDS).toContain(l.from.channel);
    expect(IDS).toContain(l.to.channel);
  }
  expect(r.outboundOpportunities.length).toBeGreaterThan(0);
  for (const o of r.outboundOpportunities) {
    expect(IDS).not.toContain(o.channel.id);
    for (const l of o.links) {
      expect(IDS).toContain(l.from.channel);
      expect(l.to.channel).toBe(o.channel.id);
    }
  }
});

test("a platform expands to its channels", () => {
  expect(core.plan(["Meta"]).channels).toHaveLength(4);
});

test("unknown channels are reported, not guessed", () => {
  expect(core.plan(["Không có"]).unknownChannels).toEqual(["Không có"]);
});
