import { BLOCK_KINDS, LINK_TYPES } from "../../src/schema/enums";
import { BLOCK_KIND_LABEL, LINK_TYPE_LABEL } from "../../src/schema/labels";
import type { App } from "./app";
import { h } from "./dom";

function group(name: "kind" | "type", legend: string, labels: Record<string, string>, onChange: (checked: string[]) => void) {
  const fieldset = h("fieldset", { class: `filter filter-${name}` }, h("legend", {}, legend));
  for (const [value, label] of Object.entries(labels)) {
    const input = h("input", { type: "checkbox", name, value });
    input.addEventListener("change", () => onChange([...fieldset.querySelectorAll<HTMLInputElement>("input:checked")].map((i) => i.value)));
    fieldset.append(h("label", {}, input, label));
  }
  return fieldset;
}

/** Kind and link-type checkboxes. All checked ⇔ empty filter in the URL. */
export function buildFilters(app: App): HTMLElement {
  return h(
    "div",
    { class: "filters" },
    group("kind", "Loại khối", BLOCK_KIND_LABEL, (checked) => {
      const kinds = BLOCK_KINDS.filter((k) => checked.includes(k));
      app.set({ ...app.state, kinds: kinds.length === BLOCK_KINDS.length ? [] : kinds });
    }),
    group("type", "Loại liên kết", LINK_TYPE_LABEL, (checked) => {
      const types = LINK_TYPES.filter((t) => checked.includes(t));
      app.set({ ...app.state, types: types.length === LINK_TYPES.length ? [] : types });
    }),
  );
}

export function syncFilters(app: App, root: HTMLElement): void {
  const kinds = new Set<string>(app.state.kinds);
  const types = new Set<string>(app.state.types);
  for (const input of root.querySelectorAll<HTMLInputElement>('input[name="kind"]')) input.checked = kinds.size === 0 || kinds.has(input.value);
  for (const input of root.querySelectorAll<HTMLInputElement>('input[name="type"]')) input.checked = types.size === 0 || types.has(input.value);
}
