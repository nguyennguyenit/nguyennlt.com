import { readFileSync } from "node:fs";
import { describe, expect, test } from "vitest";
import { payloadOf } from "../../src/import/rpc";
import { transform } from "../../src/import/transform";
import { countsOf } from "../../src/schema/count";
import { SourceData } from "../../src/schema/framework";
import { scanText } from "../../src/schema/patterns";
import { validateDataset } from "../../src/schema/validate";

const fixture = (name: string) =>
  payloadOf(JSON.parse(readFileSync(`tests/fixtures/source/${name}.json`, "utf8")));

const raw = {
  overview: fixture("framework_overview"),
  phases: { P0: fixture("framework_phase.P0"), P1: fixture("framework_phase.P1") },
  notes: fixture("framework_notes"),
};
const result = transform(raw);
const text = JSON.stringify(result);

describe("transform", () => {
  test("output parses as SourceData and validates against its own counts", () => {
    expect(() => SourceData.parse(result)).not.toThrow();
    expect(validateDataset(result, countsOf(result))).toEqual([]);
    expect(countsOf(result)).toEqual({ phases: 2, platforms: 2, channels: 2, blocks: 3, links: 2, noteItems: 1 });
  });

  test.each(["credit", "http", "relatedPosts", "Kết thúc câu trả lời"])("drops %s", (needle) => {
    expect(text).not.toContain(needle);
  });

  test("leaves no brand, source id or invisible character", () => {
    expect(scanText(text)).toEqual([]);
  });

  test("maps ids, link ids and order from the source", () => {
    expect(result.blocks.map((b) => b.id)).toEqual(["p0-website-chuan", "p1-video-ngan", "p1-trang-dich"]);
    expect(result.links.map((l) => [l.id, l.order, l.type])).toEqual([
      ["p0-website-chuan--p1-video-ngan", 1, "content-reuse"],
      ["p1-video-ngan--p1-trang-dich", 2, "flow"],
    ]);
    for (const l of result.links) expect(l.id).toBe(`${l.from}--${l.to}`);
  });

  test("maps channels, platforms, kinds and meta", () => {
    expect(result.channels).toEqual([
      { id: "tiktok", name: "TikTok", covers: "Video ngắn", platform: "tiktok", rewritten: false },
      { id: "website-email", name: "Website, email", covers: "Trang chủ, email", platform: "website-email", rewritten: false },
    ]);
    expect(result.blocks.map((b) => b.kind)).toEqual(["owned", "organic", "paid"]);
    expect(result.meta.updatedAt).toBe("2026-09-30");
    expect(result.meta.noteSources).toEqual(["example.com", "example.org"]);
    expect(result.meta.idea).toBe("Kênh nối kênh qua từng pha.");
    expect(result.notes).toEqual([
      { id: "do-xuyen-kenh", title: "Đo xuyên kênh", items: [{ text: "Gắn UTM cho mọi liên kết.", rewritten: false }] },
    ]);
  });

  test("throws UNMAPPED for an unknown channel", () => {
    const bad = JSON.parse(JSON.stringify(raw).replaceAll('"channel":"TikTok"', '"channel":"Snapchat"'));
    expect(() => transform(bad)).toThrow(/^UNMAPPED/);
  });
});
