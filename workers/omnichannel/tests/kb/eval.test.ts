import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { afterAll, beforeAll, describe, expect, test } from "vitest";
import { loadKnowFiles } from "../../scripts/lib/kb";
import { hitDocs, isEvidence, isHit, metrics, parseEvalSet, rankQuery, type EvalQuery } from "../../scripts/lib/eval";
import { buildKb } from "../../src/kb/build";
import { createKb, type KbData, type KbNote } from "../../src/kb/index";

let root: string;
const put = (rel: string, text: string) => {
  const p = join(root, rel);
  mkdirSync(join(p, ".."), { recursive: true });
  writeFileSync(p, text);
};

beforeAll(() => {
  root = mkdtempSync(join(tmpdir(), "know-"));
  put("marketing/sources/khoa-a/notes/bai-01-capi.md", "# Bài 01 — Khoá A: CAPI\n\n## 1. Tóm tắt\n\n- CAPI đẩy sự kiện từ máy chủ về dataset.\n");
  put("marketing/sources/khoa-a/transcripts/bai-01.md", "# Transcript\n\n## 1. Lời thoại\n\nxin chào capi capi capi\n");
  put("marketing/sources/khoa-a/notes/frames/x.txt", "không phải md");
  put(
    "marketing/topics/dataset-capi/co-ban.md",
    `---
title: Dataset và CAPI cơ bản
domain: marketing
aliases: [conversion api, đẩy sự kiện server]
applies_as_of: 2026-10
reviewed:
  marketing/sources/khoa-a/notes/bai-01-capi.md: deadbeef1234
---

# Dataset và CAPI cơ bản

> Dataset là kho sự kiện quảng cáo.

## Cốt lõi

- CAPI gửi sự kiện, xem [bài 1](../../sources/khoa-a/notes/bai-01-capi.md).
`,
  );
  // Filler so no query term is common enough to be left out of the index.
  for (let i = 0; i < 12; i++) put(`marketing/sources/khoa-b/notes/bai-${i}.md`, `# Bài ${i} — Khoá B: Chủ đề ${i}\n\n## 1. Nội dung\n\n- Nội dung riêng số ${i} về đề tài${i}x.\n`);
  put("ai/topics/n8n/co-ban.md", "# n8n cơ bản\n\n## Cốt lõi\n\n- Workflow chạy trên n8n, đọc [CAPI](../../../marketing/topics/dataset-capi/co-ban.md).\n");
});
afterAll(() => rmSync(root, { recursive: true, force: true }));

describe("loadKnowFiles", () => {
  test("picks notes and topics with root-relative paths and ignores transcripts", () => {
    expect(loadKnowFiles(root).map((f) => f.path).filter((p) => !p.includes("khoa-b"))).toEqual([
      "ai/topics/n8n/co-ban.md",
      "marketing/sources/khoa-a/notes/bai-01-capi.md",
      "marketing/topics/dataset-capi/co-ban.md",
    ]);
  });
});

describe("topics in the kb", () => {
  let data: KbData;
  let kb: ReturnType<typeof createKb>;
  let topic: KbNote;
  beforeAll(() => {
    data = buildKb(loadKnowFiles(root));
    kb = createKb(data);
    topic = data.notes.find((n) => n.path === "marketing/topics/dataset-capi/co-ban.md")!;
  });

  test("title from frontmatter, lead kept as the section Tổng quan, kind and path set", () => {
    expect(topic).toMatchObject({ kind: "topic", title: "Dataset và CAPI cơ bản", aliases: ["conversion api", "đẩy sự kiện server"] });
    expect(topic.sections.map((s) => s.heading)).toEqual(["Tổng quan", "Cốt lõi"]);
    expect(topic.body).toContain("## Tổng quan\n\n> Dataset là kho sự kiện quảng cáo.");
    expect(data.notes.find((n) => n.path.includes("/notes/"))).toMatchObject({ kind: "note" });
  });

  test("aliases are searchable and land on the overview chunk", () => {
    const hit = kb.search("conversion api", 3).hits[0]!;
    expect(hit).toMatchObject({ path: topic.path, kind: "topic", section: "Tổng quan" });
  });

  test("the reviewed hash map is not indexed or shown", () => {
    expect(kb.search("deadbeef1234").hits).toEqual([]);
    expect(topic.body).not.toContain("deadbeef1234");
  });

  test("a topic outranks the note it cites for the same words", () => {
    const hits = kb.search("capi su kien", 5).hits;
    expect(hits[0]).toMatchObject({ kind: "topic" });
    expect(hits.some((h) => h.kind === "note")).toBe(true);
  });

  test("links in topics become related across domains", () => {
    const n8n = data.notes.find((n) => n.path === "ai/topics/n8n/co-ban.md")!;
    const r = kb.read(n8n.path);
    expect("related" in r && r.related.map((x) => x.ref)).toEqual([topic.ref]);
    const t = kb.read(topic.ref);
    expect("related" in t && t.related).toHaveLength(2);
  });

  test("kb.read by path, with section, and a bad path is not_found", () => {
    expect(kb.read(topic.path, "cot loi")).toMatchObject({ ref: topic.ref, path: topic.path, kind: "topic", section: "Cốt lõi" });
    expect(kb.read("marketing/nope.md")).toMatchObject({ error: "not_found" });
  });

  test("a copy's path reads the shared note and hits carry the canonical path", () => {
    const d = buildKb([
      { path: "x/sources/a/notes/n.md", text: "# n\n\n## 1. A\n\nxin chào\n" },
      { path: "x/sources/b/notes/n.md", text: "# n\n\n## 1. A\n\nxin chào\n" },
    ]);
    const k = createKb(d);
    expect(d.notes).toHaveLength(1);
    expect(d.notes[0]).toMatchObject({ path: "x/sources/a/notes/n.md", copies: ["x/sources/b/notes/n.md"] });
    expect(k.read("x/sources/b/notes/n.md")).toMatchObject({ path: "x/sources/a/notes/n.md" });
  });
});

describe("eval metrics", () => {
  const q = (id: string, group: string, any: string[], extra: Partial<EvalQuery> = {}): EvalQuery => ({ id, group, q: id, any, holdout: false, ...extra });
  const hit = (path: string, score = 1, chars = 100) => ({ ref: path, path, score, chars });

  test("hitDocs dedupes by document in order and maps refs without a path", () => {
    expect(hitDocs([hit("a"), hit("b"), hit("a")])).toEqual(["a", "b"]);
    expect(hitDocs([{ ref: "r1", score: 1 }], new Map([["r1", "p1"]]))).toEqual(["p1"]);
    expect(() => hitDocs([{ ref: "zz", score: 1 }])).toThrow();
  });

  test("Hit@5 looks at the documents of the top five hits, evidence at the top ten", () => {
    const hits = ["1", "2", "3", "4", "5", "6", "7"].map((p) => hit(p));
    expect(isHit(rankQuery(q("a", "detail", ["5"]), hits))).toBe(true);
    expect(isHit(rankQuery(q("b", "detail", ["6"]), hits))).toBe(false);
    expect(isEvidence(rankQuery(q("b", "detail", ["6"]), hits))).toBe(true);
    // Five chunks of one document fill the first page the agent reads.
    const crowded = [...Array(5).fill(hit("1")), hit("2")];
    expect(isHit(rankQuery(q("c", "detail", ["2"]), crowded))).toBe(false);
  });

  test("multi needs every `all` path in the top ten", () => {
    const hits = ["1", "2", "3"].map((p) => hit(p));
    expect(isEvidence(rankQuery(q("m", "multi", ["1", "9"], { all: ["1", "9"] }), hits))).toBe(false);
    expect(isEvidence(rankQuery(q("m", "multi", ["1", "2"], { all: ["1", "2"] }), hits))).toBe(true);
  });

  test("splits holdout, groups one-step queries and applies the ook confidence rule", () => {
    const ranked = [
      rankQuery(q("o1", "overview", ["a"]), [hit("a", 10, 200)]),
      rankQuery(q("d1", "detail", ["a"], { holdout: true }), [hit("x", 6, 400)]),
      rankQuery(q("m1", "multi", ["a", "b"], { all: ["a", "b"] }), [hit("a", 8), hit("b", 2)]),
      rankQuery(q("m2", "multi", ["a", "c"], { all: ["a", "c"] }), [hit("a", 8)]),
      rankQuery(q("k1", "ook", []), [hit("z", 8)]),
      rankQuery(q("k2", "ook", []), [hit("z", 7.9)]),
      rankQuery(q("k3", "ook", []), []),
    ];
    const r = metrics(ranked);
    expect(r.medianTop).toBe(8);
    expect(r.ook).toEqual([
      { id: "k1", top: 8, confident: true },
      { id: "k2", top: 7.9, confident: false },
      { id: "k3", top: 0, confident: false },
    ]);
    expect(r.oneStep.all).toMatchObject({ n: 2, hit5: 1 });
    expect(r.oneStep.tuned).toMatchObject({ n: 1, hit5: 1, meanChars: 200 });
    expect(r.oneStep.holdout).toMatchObject({ n: 1, hit5: 0, evidence: 0, meanChars: 400 });
    expect(r.groups.tuned.multi).toMatchObject({ n: 2, hit5: 2, evidence: 1 });
    expect(r.groups.all.ook).toBeUndefined();
    expect(r.failures).toEqual([{ id: "d1", docs: ["x"] }]);
    expect(r.gaps).toEqual([{ id: "m2", missing: ["c"] }]);
  });

  test("parseEvalSet reads jsonl and rejects malformed lines", () => {
    const set = parseEvalSet(`{"id":"a-01","group":"ook","q":"x","any":[],"holdout":true}\n\n{"id":"a-02","group":"multi","q":"y","any":["p","q"],"all":["p","q"],"holdout":false,"why":"w"}\n`);
    expect(set.map((s) => [s.id, s.holdout, s.all])).toEqual([["a-01", true, undefined], ["a-02", false, ["p", "q"]]]);
    expect(() => parseEvalSet(`{"id":"a"}`)).toThrow(/needs/);
  });
});
