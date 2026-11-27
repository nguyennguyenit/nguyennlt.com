import { h } from "./dom";
import { createEdges } from "./edges";
import type { App } from "./app";
import { select } from "./state";

export interface GridElements {
  wrap: HTMLElement;
  svg: SVGSVGElement;
}

/** Builds the phase × channel matrix once; selection and filters only toggle classes. */
export function buildGrid(app: App): GridElements {
  const { data } = app;
  const grid = h("div", { class: "grid", role: "grid" });
  grid.append(
    h(
      "div",
      { class: "grid-row grid-head" },
      h("div", { class: "row-label" }, "Kênh / Pha"),
      ...data.phases.map((p) => {
        const col = h("button", { type: "button", class: "phase-col", "data-phase-col": p.id }, h("strong", {}, p.id), " ", p.name);
        col.addEventListener("click", () => app.set(select(app.state, "phase", p.id)));
        return col;
      }),
    ),
  );

  for (const platform of data.platforms) {
    const toggle = h("button", { type: "button", class: "collapse", "aria-expanded": "true" }, "▾");
    toggle.addEventListener("click", () => {
      const collapsed = app.state.collapsed.includes(platform.id)
        ? app.state.collapsed.filter((id) => id !== platform.id)
        : [...app.state.collapsed, platform.id];
      app.set({ ...app.state, collapsed });
    });
    const name = h("button", { type: "button", class: "platform-name" }, platform.name);
    name.addEventListener("click", () => app.set(select(app.state, "platform", platform.id)));
    grid.append(h("div", { class: "platform-head", "data-platform": platform.id }, toggle, name));

    for (const channel of data.channels.filter((c) => c.platform === platform.id)) {
      const label = h("button", { type: "button", class: "row-label" }, channel.name);
      label.addEventListener("click", () => app.set(select(app.state, "channel", channel.id)));
      const row = h("div", { class: "grid-row", "data-channel-row": channel.id, "data-row-platform": platform.id }, label);
      for (const phase of data.phases) {
        const cell = h("div", { class: "cell" });
        for (const b of data.blocks.filter((x) => x.channel === channel.id && x.phase === phase.id)) {
          const btn = h(
            "button",
            { type: "button", class: "block", "data-block": b.id, "data-kind": b.kind, "data-channel": b.channel, "data-phase": b.phase },
            b.name,
          );
          btn.addEventListener("click", () => app.set(select(app.state, "block", b.id)));
          cell.append(btn);
        }
        row.append(cell);
      }
      grid.append(row);
    }
  }

  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.classList.add("edges");
  svg.setAttribute("aria-hidden", "true");
  const phaseOf = new Map(data.blocks.map((b) => [b.id, b.phase]));
  createEdges(svg, data.links, (id) => phaseOf.get(id)!);
  const wrap = h("div", { class: "grid-wrap" }, grid);
  wrap.append(svg);
  return { wrap, svg };
}

/** Applies filter/collapse visibility to cells, rows and edges. */
export function applyVisibility(app: App, wrap: HTMLElement, svg: SVGSVGElement): void {
  const { kinds, types, collapsed } = app.state;
  for (const row of wrap.querySelectorAll<HTMLElement>("[data-channel-row]")) {
    row.classList.toggle("is-hidden", collapsed.includes(row.dataset.rowPlatform!));
  }
  for (const head of wrap.querySelectorAll<HTMLElement>("[data-platform]")) {
    const isCollapsed = collapsed.includes(head.dataset.platform!);
    head.classList.toggle("is-collapsed", isCollapsed);
    head.querySelector("button.collapse")!.setAttribute("aria-expanded", String(!isCollapsed));
  }
  const kindSet = new Set<string>(kinds);
  const typeSet = new Set<string>(types);
  const visible = new Set<string>();
  for (const el of wrap.querySelectorAll<HTMLElement>("[data-block]")) {
    const hidden =
      (kindSet.size > 0 && !kindSet.has(el.dataset.kind!)) || el.closest("[data-channel-row]")!.classList.contains("is-hidden");
    el.classList.toggle("is-hidden", hidden);
    if (!hidden) visible.add(el.dataset.block!);
  }
  for (const p of svg.querySelectorAll<SVGPathElement>("path[data-link]")) {
    const [from, to] = p.dataset.link!.split("--");
    const typeHidden = typeSet.size > 0 && !typeSet.has(p.dataset.type!);
    p.classList.toggle("is-hidden", typeHidden || !visible.has(from!) || !visible.has(to!));
  }
}
