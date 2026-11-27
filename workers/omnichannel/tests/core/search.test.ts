import { expect, test } from "vitest";
import { normalizeVi } from "../../src/core/normalize";
import { BASE, loadCore } from "./helpers";

const core = loadCore();

test("a name match outranks tactic matches in earlier phases", () => {
  expect(core.search("cpas").hits[0]!.id).toBe("p4-meta-cpas");
});

test("search is diacritic-insensitive", () => {
  const hits = core.search("do luong").hits;
  expect(hits.length).toBeGreaterThanOrEqual(1);
  expect(hits.some((h) => normalizeVi(h.title).includes("do luong"))).toBe(true);
});

test("an exact id ranks first", () => {
  expect(core.search("zalo").hits[0]).toMatchObject({ kind: "channel", id: "zalo" });
});

test("a blank query returns no hits", () => {
  expect(core.search("  ")).toEqual({ query: "  ", hits: [] });
});

test("limit caps the hits and is clamped to 50", () => {
  expect(core.search("meta", 5).hits.length).toBeLessThanOrEqual(5);
  expect(core.search("a", 500).hits.length).toBeLessThanOrEqual(50);
});

test("every hit links into the diagram", () => {
  for (const h of core.search("meta").hits) expect(h.url.startsWith(`${BASE}/?`)).toBe(true);
});
