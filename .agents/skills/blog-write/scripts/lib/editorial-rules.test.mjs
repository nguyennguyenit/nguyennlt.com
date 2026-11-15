import assert from "node:assert/strict";
import test from "node:test";

import { evalSearch, fold, loadSearchEval, searchRules } from "./editorial-rules.mjs";

function rule(id, overrides = {}) {
  return { id, stages: ["draft"], tier: "default", severity: null, tags: ["misc"], rule: "Placeholder.", source: "test", ...overrides };
}

const dataset = {
  version: 1,
  rules: [
    rule("sapo-default", { tags: ["sapo", "opening"], rule: "Viết sapo gồm hai đoạn sau callout.", tier: "taste" }),
    rule("tieu-de-meta", { tags: ["title-meta"], rule: "Tiêu đề bài viết nêu rõ chủ đề, không giật gân." }),
    rule("anchor-quality", { tags: ["links"], rule: "Viết anchor text mô tả đích đến của liên kết." }),
    rule("text-only-image", { tags: ["images"], rule: "Chữ quan trọng nằm trong text, không nằm trong ảnh." }),
    rule("page-title-seo", { stages: ["publish"], tags: ["seo"], rule: "Tiêu chí kiểm tra trang trước khi xuất bản." }),
    rule("no-faq-schema", { tags: ["faq", "schema"], rule: "Không thêm FAQPage schema để tìm kết quả nâng cao." }),
    rule("generic-one", { rule: "Giữ bài ngắn gọn cho người đọc." }),
    rule("generic-two", { rule: "Giữ ví dụ nhất quán cho người đọc." }),
    rule("generic-three", { rule: "Giữ giọng văn dễ hiểu cho người đọc." }),
  ],
};

const ids = (hits) => hits.map((hit) => hit.id);

test("fold maps đ to d and strips tone marks", () => {
  assert.equal(fold("Đường dẫn Sapô"), "duong dan sapo");
});

test("search is diacritic-insensitive in both directions", () => {
  assert.equal(ids(searchRules(dataset, "tiêu đề"))[0], "tieu-de-meta");
  assert.equal(ids(searchRules(dataset, "tieu de"))[0], "tieu-de-meta");
  assert.equal(ids(searchRules(dataset, "SAPÔ"))[0], "sapo-default");
});

test("an adjacent-syllable bigram outranks a single shared syllable", () => {
  // "anchor text" appears as a pair in anchor-quality; text-only-image has "text" and page-title-seo has "tieu chi" only.
  assert.equal(ids(searchRules(dataset, "anchor text"))[0], "anchor-quality");
  // "tiêu đề" is a compound; "tiêu chí" shares only the syllable "tiêu" and must rank below it.
  const hits = ids(searchRules(dataset, "tiêu đề"));
  assert.ok(hits.indexOf("tieu-de-meta") < hits.indexOf("page-title-seo"));
});

test("a draft query scores sentences so a mistake buried in a long paragraph still finds its rule", () => {
  // Each generic rule's words are scattered one per sentence: scored as one blob they add up past the
  // real hit, scored per sentence none of them matches more than a word or two.
  const filler = [
    "Trời hôm nay đẹp để giữ lại vài kỷ niệm.",
    "Cuốn sách này bài nào cũng thú vị.",
    "Con đường ngắn nhưng nhiều cảnh lạ.",
    "Chiếc bánh gọn trong lòng bàn tay.",
    "Mỗi người một sở thích riêng.",
    "Chúng ta thường đọc báo vào buổi sáng.",
    "Ví dụ này nhất quán với kinh nghiệm cũ.",
    "Giọng hát ấy dễ nghe và dễ nhớ.",
    "Cuộc trò chuyện hiểu nhau thật quý.",
  ];
  const draft = [...filler, "Cuối bài mình thêm FAQPage schema cho phần câu hỏi.", ...filler].join(" ");
  assert.ok(ids(searchRules(dataset, draft)).slice(0, 3).includes("no-faq-schema"));
});

test("stage, tier and tag filters still narrow the results", () => {
  const all = ids(searchRules(dataset, "tiêu"));
  assert.ok(all.includes("page-title-seo") && all.includes("tieu-de-meta"));
  assert.deepEqual(ids(searchRules(dataset, "tiêu", { stage: "publish" })), ["page-title-seo"]);
  assert.deepEqual(ids(searchRules(dataset, "sapo", { tier: "default" })), []);
  assert.deepEqual(ids(searchRules(dataset, "tiêu", { tag: "title-meta" })), ["tieu-de-meta"]);
});

test("equal scores break ties by tier, then id", () => {
  const tied = { version: 1, rules: [rule("b-default", { rule: "alpha beta" }), rule("a-taste", { tier: "taste", rule: "alpha beta" }), rule("a-default", { rule: "alpha beta" })] };
  assert.deepEqual(ids(searchRules(tied, "alpha beta")), ["a-taste", "a-default", "b-default"]);
});

test("empty, punctuation-only, stopword-only, and unknown-term queries return no rules", () => {
  assert.deepEqual(searchRules(dataset, ""), []);
  assert.deepEqual(searchRules(dataset, "?!... -- ,,"), []);
  assert.deepEqual(searchRules(dataset, "là gì và của cho"), []);
  assert.deepEqual(searchRules(dataset, "la gi va cua the nao"), []);
  assert.deepEqual(searchRules(dataset, "xyzzy qwertyuiop"), []);
});

test("the shipped search eval file is well-formed", () => {
  const cases = loadSearchEval();
  assert.ok(cases.filter((item) => item.expect).length >= 20);
  assert.ok(cases.filter((item) => item.reject || item.expectEmpty).length >= 8);
  assert.ok(cases.every((item) => item.id && (item.q ?? item.file_text)));
  assert.equal(new Set(cases.map((item) => item.id)).size, cases.length);
});

test("evalSearch scores positives by top-3 and negatives by reject or empty", () => {
  const report = evalSearch(dataset, [
    { id: "p-hit", q: "sapo", expect: ["sapo-default"] },
    { id: "p-miss", q: "sapo", expect: ["no-faq-schema"] },
    { id: "n-ok", q: "sapo", reject: ["no-faq-schema"] },
    { id: "n-bad", q: "sapo", reject: ["sapo-default"] },
    { id: "n-empty", q: "la gi", expectEmpty: true },
  ]);
  assert.deepEqual(report.results.map((item) => item.pass), [true, false, true, false, true]);
});
