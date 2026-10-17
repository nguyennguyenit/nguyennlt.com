import { expect, test } from "vitest";
import { scanText } from "../../src/schema/patterns";
import { loadCore } from "./helpers";

const core = loadCore();

const calls: [string, () => unknown][] = [
  ["overview", () => core.overview()],
  ["phase", () => core.phase("P4")],
  ["phase not found", () => core.phase("P9")],
  ["channel", () => core.channel("zalo")],
  ["platform", () => core.channel("Meta")],
  ["block", () => core.block("Meta CPAS")],
  ["block ambiguous", () => core.block("Meta Ads")],
  ["block not found", () => core.block("không tồn tại")],
  ["link", () => core.link("p1-kenh-tiktok-thuong-hieu--p2-zalo-oa-tu-van")],
  ["search", () => core.search("meta", 50)],
  ["path", () => core.path("tiktok", "website-email", 5)],
  ["plan", () => core.plan(["TikTok", "Zalo", "Website, email"])],
  ["audit coverage", () => core.audit({ channels: [{ channel: "tiktok", status: "present" }] })],
  [
    "audit chain",
    () =>
      core.audit({
        channels: [{ channel: "tiktok", status: "present" }],
        blocks: [{ block: "p1-kenh-tiktok-thuong-hieu", status: "present" }],
      }),
  ],
  ["notes", () => core.notes()],
];

test.each(calls)("%s: object result with no source trace and no rewritten key", (_name, call) => {
  const result = call();
  expect(typeof result).toBe("object");
  expect(Array.isArray(result)).toBe(false);
  const text = JSON.stringify(result);
  expect(scanText(text)).toEqual([]);
  expect(text).not.toContain('"rewritten"');
});
