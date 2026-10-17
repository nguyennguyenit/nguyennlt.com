import { describe, expect, test } from "vitest";
import { channelIdByLetter, channelIdByName, mapKind, mapLinkType, platformIdByName, slugify } from "../../src/import/maps";

describe("slugify", () => {
  test.each([
    ["P4 Meta CPAS", "p4-meta-cpas"],
    ["P2 Đo lường: tệp", "p2-do-luong-tep"],
    ["Pháp lý quảng cáo 2026", "phap-ly-quang-cao-2026"],
  ])("%s -> %s", (input, out) => {
    expect(slugify(input)).toBe(out);
  });
});

describe("maps", () => {
  test("link type label maps to its key", () => {
    expect(mapLinkType("Luồng khách")).toBe("flow");
  });

  test("unknown link type throws UNMAPPED", () => {
    expect(() => mapLinkType("x")).toThrow(/^UNMAPPED/);
  });

  test("kind uses the first word", () => {
    expect(mapKind("Paid - trả phí (quảng cáo)")).toBe("paid");
  });

  test("unknown kind throws UNMAPPED", () => {
    expect(() => mapKind("Rented - x")).toThrow(/^UNMAPPED/);
  });

  test("channel by name and by letter agree", () => {
    expect(channelIdByName("Dữ liệu, đo lường")).toBe("du-lieu-do-luong");
    expect(channelIdByLetter("G")).toBe("du-lieu-do-luong");
  });

  test("unknown channel and platform throw UNMAPPED", () => {
    expect(() => channelIdByName("Snapchat")).toThrow(/^UNMAPPED/);
    expect(() => platformIdByName("Snapchat")).toThrow(/^UNMAPPED/);
  });

  test("platform by name", () => {
    expect(platformIdByName("Tìm kiếm và AI")).toBe("tim-kiem-va-ai");
  });
});
