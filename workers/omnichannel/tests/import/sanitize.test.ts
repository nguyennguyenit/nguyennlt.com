import { expect, test } from "vitest";
import { clean } from "../../src/import/sanitize";

test("clean strips invisible code points and collapses whitespace", () => {
  expect(clean("a\u200Bb\u2063 c  ")).toBe("ab c");
});

test("clean normalizes to NFC", () => {
  expect(clean("e\u0301")).toBe("\u00e9");
});
