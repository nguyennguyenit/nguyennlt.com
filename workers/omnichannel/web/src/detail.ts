import type { BlockRef, LinkRef } from "../../src/core/index";
import type { PublicPhase } from "../../src/schema/public";
import type { App } from "./app";
import { h } from "./dom";
import { select, selectionOf, type SelectionKey } from "./state";

export const NOT_FOUND_TEXT = "Không tìm thấy mục này.";

/** Grid highlight for the current selection. */
interface Highlight {
  selected: Set<string>;
  related: Set<string>;
  activeLinks: Set<string>;
  channelRow?: string;
  phaseCol?: string;
}

interface Resolved {
  highlight?: Highlight;
  detail: HTMLElement[];
  notesGroup?: string;
}

export function selectButton(app: App, key: SelectionKey, id: string, text: string): HTMLButtonElement {
  const b = h("button", { type: "button", class: "link-button" }, text);
  b.addEventListener("click", () => app.set(select(app.state, key, id)));
  return b;
}

const blockLabel = (b: BlockRef) => `${b.phase} · ${b.name}`;

function linkItem(app: App, l: LinkRef, other: BlockRef): HTMLLIElement {
  return h(
    "li",
    { "data-link": l.id, "data-type": l.type },
    selectButton(app, "block", other.id, blockLabel(other)),
    h("span", { class: "chip" }, l.typeLabel),
    h("p", { class: "label" }, selectButton(app, "link", l.id, l.label)),
    h("p", { class: "why" }, l.why),
  );
}

export function phaseDetail(p: PublicPhase): HTMLElement[] {
  return [
    h("h2", {}, `${p.id} ${p.name}`),
    h("p", { class: "question" }, p.customerQuestion),
    h("h3", {}, "Tạo ra cho pha sau"),
    h("ul", { class: "produces" }, ...p.producesForNextPhase.map((x) => h("li", {}, x))),
    h("h3", {}, "Nhịp mùa bán"),
    h("p", {}, p.saleSeasonRhythm),
  ];
}

function resolve(app: App): Resolved {
  const sel = selectionOf(app.state);
  if (!sel) return { detail: [h("p", { class: "hint" }, "Chọn một khối, kênh hoặc pha để xem liên kết.")] };
  const { core, data } = app;
  const notFound: Resolved = { detail: [h("p", { class: "not-found" }, NOT_FOUND_TEXT)] };

  switch (sel.key) {
    case "block": {
      // URL ids are exact; names (possibly ambiguous) are for search only.
      if (!data.blocks.some((b) => b.id === sel.id)) return notFound;
      const r = core.block(sel.id);
      if ("error" in r) return notFound;
      const ends = [...r.inputs.map((l) => l.from.id), ...r.outputs.map((l) => l.to.id)];
      return {
        highlight: {
          selected: new Set([r.block.id]),
          related: new Set(ends.filter((id) => id !== r.block.id)),
          activeLinks: new Set([...r.inputs, ...r.outputs].map((l) => l.id)),
        },
        detail: [
          h("h2", {}, r.block.name),
          h("p", { class: "meta" }, `${r.block.phase} · ${r.block.channelName} · ${r.block.kindLabel}`),
          h("p", { class: "tactic" }, r.block.tactic),
          h("h3", {}, `Đầu vào (${r.inputs.length})`),
          h("ul", { class: "inputs" }, ...r.inputs.map((l) => linkItem(app, l, l.from))),
          h("h3", {}, `Đầu ra (${r.outputs.length})`),
          h("ul", { class: "outputs" }, ...r.outputs.map((l) => linkItem(app, l, l.to))),
        ],
      };
    }
    case "link": {
      const r = core.link(sel.id);
      if ("error" in r) return notFound;
      const l = r.link;
      return {
        highlight: { selected: new Set(), related: new Set([l.from.id, l.to.id]), activeLinks: new Set([l.id]) },
        detail: [
          h("h2", {}, l.label),
          h("p", { class: "meta" }, l.typeLabel),
          h("p", { class: "ends" }, selectButton(app, "block", l.from.id, blockLabel(l.from)), " → ", selectButton(app, "block", l.to.id, blockLabel(l.to))),
          h("p", { class: "why" }, l.why),
        ],
      };
    }
    case "channel": {
      if (!data.channels.some((c) => c.id === sel.id)) return notFound;
      const r = core.channel(sel.id);
      if ("error" in r || r.kind !== "channel") return notFound;
      return {
        highlight: { selected: new Set(), related: new Set(r.blocks.map((b) => b.id)), activeLinks: new Set(), channelRow: r.channel.id },
        detail: [
          h("h2", {}, r.channel.name),
          h("p", { class: "meta" }, `${r.channel.platform.name} · ${r.channel.covers}`),
          ...data.phases.flatMap((p) => {
            const blocks = r.blocks.filter((b) => b.phase === p.id);
            if (blocks.length === 0) return [];
            return [h("h3", {}, `${p.id} ${p.name}`), h("ul", { class: "blocks" }, ...blocks.map((b) => h("li", {}, selectButton(app, "block", b.id, b.name))))];
          }),
        ],
      };
    }
    case "platform": {
      // Platform ids can equal channel ids, so resolve against platforms directly.
      const platform = data.platforms.find((p) => p.id === sel.id);
      if (!platform) return notFound;
      const channels = data.channels.filter((c) => c.platform === platform.id);
      const ids = new Set(channels.map((c) => c.id));
      return {
        highlight: {
          selected: new Set(),
          related: new Set(data.blocks.filter((b) => ids.has(b.channel)).map((b) => b.id)),
          activeLinks: new Set(),
        },
        detail: [
          h("h2", {}, platform.name),
          h("ul", { class: "channels" }, ...channels.map((c) => h("li", {}, selectButton(app, "channel", c.id, c.name), ` — ${c.covers}`))),
        ],
      };
    }
    case "phase": {
      const phase = data.phases.find((p) => p.id === sel.id);
      if (!phase) return notFound;
      return {
        highlight: {
          selected: new Set(),
          related: new Set(data.blocks.filter((b) => b.phase === phase.id).map((b) => b.id)),
          activeLinks: new Set(),
          phaseCol: phase.id,
        },
        detail: phaseDetail(phase),
      };
    }
    case "notes": {
      if (!data.notes.some((g) => g.id === sel.id)) return notFound;
      return { detail: [h("p", { class: "hint" }, "Ghi chú đang mở bên dưới.")], notesGroup: sel.id };
    }
  }
}

/** Renders `#detail` and the grid highlight; returns the notes group to show, if any. */
export function renderSelection(app: App, detail: HTMLElement, wrap: HTMLElement, svg: SVGSVGElement): string | undefined {
  const r = resolve(app);
  detail.replaceChildren(...r.detail);
  const hl = r.highlight;
  for (const el of wrap.querySelectorAll<HTMLElement>("[data-block]")) {
    const id = el.dataset.block!;
    const selected = !!hl?.selected.has(id);
    const related = !!hl?.related.has(id);
    el.classList.toggle("is-selected", selected);
    el.classList.toggle("is-related", related);
    el.classList.toggle("is-dimmed", !!hl && !selected && !related);
  }
  for (const row of wrap.querySelectorAll<HTMLElement>("[data-channel-row]")) {
    row.classList.toggle("is-selected", hl?.channelRow === row.dataset.channelRow);
  }
  for (const col of wrap.querySelectorAll<HTMLElement>("[data-phase-col]")) {
    col.classList.toggle("is-selected", hl?.phaseCol === col.dataset.phaseCol);
  }
  svg.classList.toggle("has-selection", !!hl);
  for (const p of svg.querySelectorAll<SVGPathElement>("path[data-link]")) {
    p.classList.toggle("is-active", !!hl?.activeLinks.has(p.dataset.link!));
  }
  return r.notesGroup;
}
