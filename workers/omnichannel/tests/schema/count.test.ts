import { readFileSync } from "node:fs";
import { expect, test } from "vitest";
import { countRewritten, countsOf } from "../../src/schema/count";
import { loadSourceData } from "../../src/schema/load";

const DIR = "tests/fixtures/mini";
const fixture = loadSourceData(DIR);

test("countsOf matches the fixture baseline", () => {
  expect(countsOf(fixture)).toEqual(JSON.parse(readFileSync(`${DIR}/baseline.json`, "utf8")));
});

test("countRewritten tallies rewritten blocks against the total", () => {
  const d = structuredClone(fixture);
  d.blocks[1]!.rewritten = true;
  expect(countRewritten(d).blocks).toEqual({ rewritten: 1, total: 3 });
  expect(countRewritten(d).noteItems).toEqual({ rewritten: 0, total: 1 });
});
