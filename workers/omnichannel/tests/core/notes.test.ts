import { expect, test } from "vitest";
import { loadCore } from "./helpers";

const core = loadCore();

test("all six note groups with updatedAt and disclaimer", () => {
  const r = core.notes();
  expect(r.groups).toHaveLength(6);
  expect(r.updatedAt).toBe("2026-09-30");
  expect(r.disclaimer.length).toBeGreaterThan(0);
  for (const g of r.groups) expect(g.url.endsWith(`?notes=${g.id}`)).toBe(true);
});

test.each(["pháp lý", "phap ly"])("topic %s filters diacritic-insensitively", (topic) => {
  const groups = core.notes(topic).groups;
  expect(groups.length).toBeGreaterThanOrEqual(1);
  expect(groups.length).toBeLessThan(6);
  expect(groups.map((g) => g.id)).toContain("phap-ly-quang-cao-2026");
});
