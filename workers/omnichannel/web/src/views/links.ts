import { LINK_TYPE_LABEL } from "../../../src/schema/labels";
import type { App } from "../app";
import { h } from "../dom";
import { select } from "../state";

/** `#links`: every link as a table row; rows of filtered-out types are hidden. */
export function buildLinks(app: App, root: HTMLElement): void {
  const { data } = app;
  const name = new Map(data.blocks.map((b) => [b.id, `${b.phase} · ${b.name}`]));
  const head = h("tr", {}, ...["#", "Từ", "Đến", "Loại", "Liên kết", "Vì sao"].map((t) => h("th", { scope: "col" }, t)));
  const rows = data.links.map((l) => {
    const tr = h(
      "tr",
      { "data-link": l.id, "data-type": l.type },
      h("td", {}, String(l.order)),
      h("td", {}, name.get(l.from)!),
      h("td", {}, name.get(l.to)!),
      h("td", {}, LINK_TYPE_LABEL[l.type]),
      h("td", {}, l.label),
      h("td", {}, l.why),
    );
    tr.addEventListener("click", () => app.set(select(app.state, "link", l.id)));
    return tr;
  });
  root.replaceChildren(h("table", {}, h("thead", {}, head), h("tbody", {}, ...rows)));
}

export function syncLinks(app: App, root: HTMLElement): void {
  const types = new Set<string>(app.state.types);
  for (const tr of root.querySelectorAll<HTMLElement>("tbody tr[data-link]")) {
    tr.hidden = types.size > 0 && !types.has(tr.dataset.type!);
    tr.classList.toggle("is-selected", tr.dataset.link === app.state.link);
  }
}
