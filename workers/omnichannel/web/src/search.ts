import type { SearchHit } from "../../src/core/index";
import type { App } from "./app";
import { h } from "./dom";
import { select } from "./state";

const DEBOUNCE_MS = 120;
const LIMIT = 20;
const KIND_LABEL: Record<SearchHit["kind"], string> = {
  block: "Khối",
  channel: "Kênh",
  platform: "Nhóm kênh",
  link: "Liên kết",
  notes: "Ghi chú",
};

/** `#search` + `#search-results`; Enter or click selects a hit by its kind. */
export function buildSearch(app: App): HTMLElement {
  const input = h("input", { id: "search", type: "search", placeholder: "Tìm khối, kênh, liên kết…", autocomplete: "off", "aria-label": "Tìm kiếm" });
  const results = h("ul", { id: "search-results", role: "listbox" });
  let hits: SearchHit[] = [];
  let timer: ReturnType<typeof setTimeout> | undefined;

  const choose = (hit: SearchHit) => {
    results.replaceChildren();
    app.set(select(app.state, hit.kind, hit.id));
  };
  const run = () => {
    clearTimeout(timer);
    const q = input.value;
    hits = app.core.search(q, LIMIT).hits;
    results.replaceChildren(
      ...hits.map((hit) => {
        const li = h("li", { "data-kind": hit.kind, "data-id": hit.id, role: "option" }, h("span", { class: "chip" }, KIND_LABEL[hit.kind]), hit.title);
        li.addEventListener("mousedown", (e) => {
          e.preventDefault();
          choose(hit);
        });
        return li;
      }),
    );
    const next = { ...app.state };
    if (q.trim()) next.q = q;
    else delete next.q;
    app.set(next);
  };

  input.value = app.state.q ?? "";
  input.addEventListener("input", () => {
    clearTimeout(timer);
    timer = setTimeout(run, DEBOUNCE_MS);
  });
  input.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      run();
      if (hits[0]) choose(hits[0]);
    } else if (e.key === "Escape") {
      results.replaceChildren();
    }
  });
  return h("div", { class: "search" }, input, results);
}
