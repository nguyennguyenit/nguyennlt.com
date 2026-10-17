import type { App } from "./app";
import { h } from "./dom";

/** Builds `#notes-panel` content once: every group, `updatedAt`, disclaimer and sources. */
export function buildNotes(app: App, panel: HTMLElement): void {
  const n = app.core.notes();
  panel.replaceChildren(
    h("h2", {}, "Ghi chú triển khai"),
    h("p", { class: "meta" }, `Cập nhật ${n.updatedAt}. ${n.disclaimer}`),
    ...n.groups.map((g) => h("section", { "data-notes": g.id }, h("h3", {}, g.title), h("ul", {}, ...g.items.map((i) => h("li", {}, i))))),
    h("p", { class: "sources" }, `Nguồn tham khảo: ${n.sources.join(", ")}`),
  );
}

export function showNotes(panel: HTMLElement, group: string | undefined): void {
  panel.hidden = group === undefined;
  for (const s of panel.querySelectorAll<HTMLElement>("section[data-notes]")) {
    s.classList.toggle("is-selected", s.dataset.notes === group);
  }
  if (group) panel.querySelector(`section[data-notes="${CSS.escape(group)}"]`)?.scrollIntoView({ block: "nearest" });
}
