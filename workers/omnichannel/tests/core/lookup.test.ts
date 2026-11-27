import { describe, expect, test } from "vitest";
import { createCore } from "../../src/core/index";
import { loadSourceData } from "../../src/schema/load";
import { toPublic } from "../../src/schema/public";
import { BASE, loadCore } from "./helpers";

const core = loadCore();

describe("overview", () => {
  test("counts match the baseline and platforms carry platform urls", () => {
    const o = core.overview();
    expect(o.counts).toEqual({ phases: 6, platforms: 10, channels: 19, blocks: 69, links: 219, noteItems: 42 });
    for (const p of o.platforms) expect(p.url.endsWith(`?platform=${p.id}`)).toBe(true);
  });
});

describe("block", () => {
  test.each(["Meta CPAS", "meta cpas", "p4-meta-cpas"])("%s resolves to the CPAS anchor", (q) => {
    const r = core.block(q);
    if ("error" in r) throw new Error(r.error);
    expect(r.block.id).toBe("p4-meta-cpas");
    expect(r.inputs).toHaveLength(4);
    expect(r.outputs).toHaveLength(2);
    expect(r.block.url).toBe(`${BASE}/?block=p4-meta-cpas`);
  });

  test("CPAS outputs are one data-insight and one flow", () => {
    const r = core.block("p4-meta-cpas");
    if ("error" in r) throw new Error(r.error);
    expect(r.outputs.map((l) => l.type).sort()).toEqual(["data-insight", "flow"]);
  });

  test("a repeated name is ambiguous, never resolved silently", () => {
    const r = core.block("Meta Ads");
    expect("error" in r && r.error).toBe("ambiguous");
    if ("error" in r && r.error === "ambiguous") expect(r.candidates).toHaveLength(4);
  });

  test("an unknown block is not_found with suggestions", () => {
    const r = core.block("không tồn tại");
    expect("error" in r && r.error).toBe("not_found");
    if ("error" in r && r.error === "not_found") expect(Array.isArray(r.suggestions)).toBe(true);
  });
});

test("phase carries a phase url", () => {
  const r = core.phase("P4");
  if ("error" in r) throw new Error(r.error);
  expect(r.phase.url).toBe(`${BASE}/?phase=P4`);
});

describe("channel", () => {
  test("a platform name resolves to the platform", () => {
    const r = core.channel("Meta");
    if ("error" in r || r.kind !== "platform") throw new Error("expected platform");
    expect(r.channels).toHaveLength(4);
    expect(r.platform.url.endsWith("?platform=meta")).toBe(true);
  });

  test("a channel id resolves to the channel", () => {
    const r = core.channel("zalo");
    if ("error" in r || r.kind !== "channel") throw new Error("expected channel");
    expect(r.channel.url.endsWith("?channel=zalo")).toBe(true);
  });
});

test("link carries a link url", () => {
  const b = core.block("p4-meta-cpas");
  if ("error" in b) throw new Error(b.error);
  const id = b.outputs[0]!.id;
  const r = core.link(id);
  if ("error" in r) throw new Error(r.error);
  expect(r.link.url.endsWith(`?link=${id}`)).toBe(true);
});

test("createCore deep-freezes its data", () => {
  const data = toPublic(loadSourceData());
  createCore(data, { baseUrl: BASE });
  expect(() => data.blocks.push({ ...data.blocks[0]! })).toThrow();
  expect(() => {
    data.blocks[0]!.name = "x";
  }).toThrow();
});
