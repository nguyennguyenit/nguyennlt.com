import { describe, expect, test } from "vitest";
import { buildKb, cleanTitle, ranges } from "../../src/kb/build";
import { createKb } from "../../src/kb/index";

const capi = `# Bài 04 — Super Ads: Dataset và CAPI

> Nguồn: \`Bài 4 Super Ads – Dataset và CAPI.mp4\`. Liên quan: [Bài 05](bai-05-co-che.md).

## 1. Tóm tắt

- **Dataset** là kho chứa sự kiện; **CAPI** là phương thức đẩy sự kiện về dataset.

## 2. Lưu ý

- Đẩy dữ liệu cũ lên dataset trong vòng 7 ngày. Xem [Bài 05](bai-05-co-che.md).
`;

const files = [
  { path: "a/notes/bai-04-dataset-va-capi.md", text: capi },
  { path: "a/notes/bai-05-co-che.md", text: "# Bài 05 — Super Ads: Cơ chế dataset\n\n## 1. Tóm tắt\n\n- Dataset nhận sự kiện từ tin nhắn, website, offline.\n" },
  // Same lesson copied into another folder with its own header: one note, links merged.
  { path: "b/notes/bai-04-dataset-va-capi.md", text: capi.replace("> Nguồn:", "> Bản chép từ khoá khác. [Gốc](../../c/notes/bai-01-chatbot.md)\n> Nguồn:") },
  { path: "c/notes/bai-01-chatbot.md", text: "# Bài 01 — Chatbot\n\n## 1. Bán hàng qua chatbot\n\n- Chatbot gửi tin nhắn bán hàng tự động trên Messenger và Zalo.\n" },
  // Pointer note without sections: skipped.
  { path: "c/notes/bai-02-trung.md", text: "# Bài 02 — Trùng\n\n> Xem [Bài 01](bai-01-chatbot.md).\n" },
];

const data = buildKb(files);
const kb = createKb(data);
const refOf = (title: string) => data.notes.find((n) => n.title === title)!.ref;

describe("buildKb", () => {
  test("keeps one note per distinct body and skips notes without sections", () => {
    expect(data.notes.map((n) => n.title).sort()).toEqual(["Chatbot", "Cơ chế dataset", "Dataset và CAPI"]);
  });

  test("drops the source header and turns note links into plain text", () => {
    const body = data.notes.find((n) => n.title === "Dataset và CAPI")!.body;
    expect(body.startsWith("# Dataset và CAPI\n\n## 1. Tóm tắt")).toBe(true);
    expect(body).not.toContain("Nguồn");
    expect(body).not.toContain(".md");
    expect(body).toContain("Xem Bài 05.");
  });

  test("related links run both ways and include links from duplicate copies", () => {
    const capiRef = refOf("Dataset và CAPI");
    expect(new Set(data.notes.find((n) => n.ref === capiRef)!.related)).toEqual(new Set([refOf("Cơ chế dataset"), refOf("Chatbot")]));
    expect(data.notes.find((n) => n.title === "Chatbot")!.related).toEqual([capiRef]);
  });

  test("cleanTitle strips the lesson number and course prefix only", () => {
    expect(cleanTitle("Bài 04 — Super Ads: Dataset và CAPI")).toBe("Dataset và CAPI");
    expect(cleanTitle("Bài 10 — Zoom Content AI")).toBe("Zoom Content AI");
    expect(cleanTitle("Đáp án bài kiểm tra")).toBe("Đáp án bài kiểm tra");
  });

  test("ranges cover the text in pieces no longer than max, cut at blank lines", () => {
    const text = Array.from({ length: 10 }, (_, i) => `đoạn ${i} ${"x".repeat(30)}`).join("\n\n");
    const r = ranges(text, 0, text.length, 100);
    expect(r[0]![0]).toBe(0);
    expect(r.at(-1)![1]).toBe(text.length);
    for (const [a, b] of r) expect(b - a).toBeLessThanOrEqual(100);
    for (let i = 1; i < r.length; i++) expect(text.slice(r[i]![0], r[i]![0] + 2)).toBe("\n\n");
  });
});

describe("kb.search", () => {
  test("is diacritic-insensitive and returns ref, title and section", () => {
    const hit = kb.search("du lieu cu", 5).hits[0]!;
    expect(hit).toMatchObject({ ref: refOf("Dataset và CAPI"), title: "Dataset và CAPI", section: "2. Lưu ý" });
    expect(hit.snippet).toContain("dữ liệu cũ");
  });

  test("ranks a chunk holding the exact phrase above scattered terms", () => {
    expect(kb.search("tin nhắn bán hàng").hits[0]!.ref).toBe(refOf("Chatbot"));
  });

  test("a query of unknown words returns no hits and a hint", () => {
    const r = kb.search("qwertyuiop");
    expect(r.hits).toEqual([]);
    expect(r.hint).toBeDefined();
  });

  test("limit is clamped to 1..30", () => {
    expect(kb.search("messenger", 0).hits).toHaveLength(1);
    expect(kb.search("messenger", 500).hits.length).toBeLessThanOrEqual(30);
  });
});

describe("kb.read", () => {
  const ref = refOf("Dataset và CAPI");

  test("returns the whole note with sections and related titles", () => {
    const r = kb.read(ref);
    expect(r).toMatchObject({ ref, title: "Dataset và CAPI", sections: ["1. Tóm tắt", "2. Lưu ý"] });
    expect("related" in r && r.related.map((x) => x.title).sort()).toEqual(["Chatbot", "Cơ chế dataset"]);
  });

  test("returns one section by number or by name without diacritics", () => {
    for (const q of ["2", "luu y"]) {
      const r = kb.read(ref, q);
      expect(r).toMatchObject({ section: "2. Lưu ý" });
      expect("body" in r && r.body.startsWith("## 2. Lưu ý")).toBe(true);
      expect("body" in r && r.body).not.toContain("Tóm tắt");
    }
  });

  test("unknown ref or section is not_found with a hint", () => {
    expect(kb.read("ffffffff")).toMatchObject({ error: "not_found" });
    const miss = kb.read(ref, "không có");
    expect(miss).toMatchObject({ error: "not_found" });
    expect("hint" in miss && miss.hint).toContain("1. Tóm tắt");
  });
});
