import { describe, expect, test } from "vitest";
import { loadBaseline, loadSourceData } from "../../src/schema/load";
import { validateDataset } from "../../src/schema/validate";
import type { Baseline, SourceData } from "../../src/schema/framework";

const DIR = "tests/fixtures/mini";
const fixture = loadSourceData(DIR);
const baseline = loadBaseline(DIR);

function mutate(fn: (d: SourceData, b: Baseline) => void): string[] {
  const d = structuredClone(fixture);
  const b = structuredClone(baseline);
  fn(d, b);
  return validateDataset(d, b);
}

function expectPrefix(errors: string[], prefix: string) {
  expect(errors.some((e) => e.startsWith(prefix)), errors.join("\n")).toBe(true);
}

describe("validateDataset", () => {
  test("the mini fixture is valid", () => {
    expect(validateDataset(fixture, baseline)).toEqual([]);
  });

  test("DUP_ID: duplicate block id", () => {
    expectPrefix(
      mutate((d, b) => {
        d.blocks.push({ ...d.blocks[0]! });
        b.blocks += 1;
      }),
      "DUP_ID",
    );
  });

  test("BAD_REF: link to a missing block", () => {
    expectPrefix(
      mutate((d) => {
        const l = d.links[0]!;
        l.to = "missing-block";
        l.id = `${l.from}--missing-block`;
      }),
      "BAD_REF",
    );
  });

  test("LINK_ID: id differs from from--to", () => {
    expectPrefix(
      mutate((d) => {
        d.links[0]!.id = "p0-website--p1-website";
      }),
      "LINK_ID",
    );
  });

  test("ORDER: duplicate link order", () => {
    expectPrefix(
      mutate((d) => {
        d.links[1]!.order = d.links[0]!.order;
      }),
      "ORDER",
    );
  });

  test("COUNT: baseline blocks off by one", () => {
    expectPrefix(
      mutate((_d, b) => {
        b.blocks += 1;
      }),
      "COUNT",
    );
  });

  test("INVISIBLE: invisible code point inside a why", () => {
    expectPrefix(
      mutate((d) => {
        d.links[0]!.why = "Lý do\u2063 ẩn";
      }),
      "INVISIBLE",
    );
  });

  test("BRAND: source brand inside a label", () => {
    expectPrefix(
      mutate((d) => {
        d.links[0]!.label = "Framework by noti.vn";
      }),
      "BRAND",
    );
  });

  test("SOURCE_ID: source block id inside a tactic", () => {
    expectPrefix(
      mutate((d) => {
        d.blocks[0]!.tactic = "Xem P4_CPAS";
      }),
      "SOURCE_ID",
    );
  });

  test("ORPHAN: block without any link", () => {
    expectPrefix(
      mutate((d, b) => {
        d.blocks.push({ ...d.blocks[0]!, id: "p1-lonely" });
        b.blocks += 1;
      }),
      "ORPHAN",
    );
  });
});
