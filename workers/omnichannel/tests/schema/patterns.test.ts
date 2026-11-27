import { describe, expect, test } from "vitest";
import { INVISIBLE_RE_G, scanText } from "../../src/schema/patterns";

describe("scanText", () => {
  test("flags the source domain", () => {
    expect(scanText("Framework by noti.vn")).toContain("BRAND");
  });

  test("flags the source brand name case-insensitively", () => {
    expect(scanText("Noti Education")).toContain("BRAND");
  });

  test("does not flag words that merely start with the brand letters", () => {
    expect(scanText("notification")).toEqual([]);
  });

  test("flags source block ids", () => {
    expect(scanText("x P4_CPAS y")).toContain("SOURCE_ID");
  });

  test("flags invisible code points", () => {
    expect(scanText("a\u2063b")).toContain("INVISIBLE");
  });
});

test("INVISIBLE_RE_G strips every invisible code point", () => {
  expect("a\u200Bb".replace(INVISIBLE_RE_G, "")).toBe("ab");
});
