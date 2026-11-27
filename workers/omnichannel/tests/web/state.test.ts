import { describe, expect, test } from "vitest";
import { parseState, serializeState } from "../../web/src/state";

describe("URL state", () => {
  test("empty search yields defaults", () => {
    expect(parseState("")).toEqual({ view: "grid", kinds: [], types: [], collapsed: [] });
  });

  test.each([
    "view=links&type=flow,loop",
    "block=p4-meta-cpas",
    "kind=paid&q=cpas",
    "notes=phap-ly-quang-cao-2026",
    "view=phases&channel=zalo&collapsed=offline,meta",
  ])("round-trips %s", (s) => {
    expect(serializeState(parseState(s))).toBe(s);
    expect(serializeState(parseState(`?${s}`))).toBe(s);
  });

  test("unknown kind, type and view values are dropped", () => {
    const s = parseState("kind=paid,bogus&type=loop,nope&view=weird");
    expect(s.kinds).toEqual(["paid"]);
    expect(s.types).toEqual(["loop"]);
    expect(s.view).toBe("grid");
  });

  test("serializeState omits view=grid and uses canonical order", () => {
    expect(serializeState({ view: "grid", kinds: ["owned"], types: [], collapsed: [], q: "a b", block: "x" })).toBe("block=x&kind=owned&q=a+b");
  });
});
