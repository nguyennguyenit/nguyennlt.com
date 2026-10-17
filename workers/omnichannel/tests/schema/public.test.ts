import { expect, test } from "vitest";
import { loadSourceData } from "../../src/schema/load";
import { toPublic } from "../../src/schema/public";

const fixture = loadSourceData("tests/fixtures/mini");

function stripRewritten(value: unknown): unknown {
  if (Array.isArray(value)) return value.map(stripRewritten);
  if (value !== null && typeof value === "object") {
    return Object.fromEntries(
      Object.entries(value)
        .filter(([k]) => k !== "rewritten")
        .map(([k, v]) => [k, stripRewritten(v)]),
    );
  }
  return value;
}

test("toPublic removes every rewritten key, including note items", () => {
  expect(JSON.stringify(toPublic(fixture))).not.toContain('"rewritten"');
});

test("toPublic keeps every other field", () => {
  expect(toPublic(fixture)).toEqual(stripRewritten(fixture));
});

test("toPublic does not mutate its input", () => {
  const before = structuredClone(fixture);
  toPublic(fixture);
  expect(fixture).toEqual(before);
});
