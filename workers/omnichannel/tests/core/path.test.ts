import { describe, expect, test } from "vitest";
import { createCore, type LinkRef } from "../../src/core/index";
import { loadSourceData } from "../../src/schema/load";
import { toPublic } from "../../src/schema/public";
import { BASE, loadCore } from "./helpers";

function expectChained(path: LinkRef[]) {
  for (let i = 1; i < path.length; i++) expect(path[i]!.from.id).toBe(path[i - 1]!.to.id);
}

describe("path on real data", () => {
  const core = loadCore();

  test("channel to channel: 1–3 shortest paths of equal length", () => {
    const r = core.path("tiktok", "website-email");
    if ("error" in r) throw new Error(r.error);
    expect(r.paths.length).toBeGreaterThanOrEqual(1);
    expect(r.paths.length).toBeLessThanOrEqual(3);
    expect(new Set(r.paths.map((p) => p.length)).size).toBe(1);
    for (const p of r.paths) {
      expect(p[0]!.from.channel).toBe("tiktok");
      expect(p.at(-1)!.to.channel).toBe("website-email");
      expectChained(p);
    }
  });

  test("same block is same_node", () => {
    const r = core.path("p4-meta-cpas", "p4-meta-cpas");
    expect(r).toMatchObject({ paths: [], reason: "same_node" });
  });

  test("unknown endpoint is not_found", () => {
    expect(core.path("x-khong-co", "tiktok")).toMatchObject({ error: "not_found" });
  });

  test("maxPaths is honoured", () => {
    const r = core.path("tiktok", "website-email", 5);
    if ("error" in r) throw new Error(r.error);
    expect(r.paths.length).toBeLessThanOrEqual(5);
  });
});

describe("path graph edge cases (synthetic)", () => {
  const data = toPublic(loadSourceData("tests/fixtures/mini"));
  const block = (id: string, name: string) => ({ id, name, phase: "P1" as const, channel: "tiktok", kind: "organic" as const, tactic: "t" });
  const link = (from: string, to: string, order: number) => ({
    id: `${from}--${to}`,
    order,
    from,
    to,
    type: "flow" as const,
    label: "l",
    why: "w",
  });
  data.blocks.push(block("p1-tiktok-live", "Live"), block("p1-island", "Đảo"), block("p1-dup-a", "Trùng tên"), block("p1-dup-b", "Trùng tên"));
  data.links.push(
    link("p0-website", "p1-tiktok-live", 3),
    link("p1-tiktok-live", "p1-website", 4),
    link("p1-website", "p0-website", 5), // cycle back
  );
  const core = createCore(data, { baseUrl: BASE });

  test("block endpoints enumerate every equally short route in data order", () => {
    const r = core.path("p0-website", "p1-website");
    if ("error" in r) throw new Error(r.error);
    expect(r.from).toMatchObject({ kind: "block", id: "p0-website" });
    expect(r.paths.map((p) => p.map((l) => l.id))).toEqual([
      ["p0-website--p1-tiktok-video", "p1-tiktok-video--p1-website"],
      ["p0-website--p1-tiktok-live", "p1-tiktok-live--p1-website"],
    ]);
  });

  test("maxPaths stops enumeration", () => {
    const r = core.path("p0-website", "p1-website", 1);
    if ("error" in r) throw new Error(r.error);
    expect(r.paths).toHaveLength(1);
  });

  test("cycles terminate and follow direction", () => {
    const r = core.path("p1-website", "p1-tiktok-video");
    if ("error" in r) throw new Error(r.error);
    expect(r.paths.map((p) => p.map((l) => l.id))).toEqual([["p1-website--p0-website", "p0-website--p1-tiktok-video"]]);
  });

  test("a disconnected block yields no_path", () => {
    expect(core.path("p0-website", "p1-island")).toMatchObject({ paths: [], reason: "no_path" });
  });

  test("an ambiguous block name is never picked silently", () => {
    const r = core.path("Trùng tên", "p1-website");
    expect(r).toMatchObject({ error: "ambiguous" });
    if ("error" in r && r.error === "ambiguous") expect(r.candidates).toHaveLength(2);
  });

  test("block name resolves after channel names", () => {
    const r = core.path("Live", "p1-website");
    if ("error" in r) throw new Error(r.error);
    expect(r.from).toMatchObject({ kind: "block", id: "p1-tiktok-live" });
    expect(r.paths).toHaveLength(1);
  });
});
