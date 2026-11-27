import { createCore } from "../../src/core/index";
import type { App } from "./app";
import { DataError, loadData } from "./data";
import { renderSelection } from "./detail";
import { h } from "./dom";
import { layoutEdges } from "./edges";
import { buildFilters, syncFilters } from "./filters";
import { applyVisibility, buildGrid } from "./grid";
import { buildNotes, showNotes } from "./notes";
import { buildSearch } from "./search";
import { parseState, select, serializeState, type View, type ViewState } from "./state";
import { buildLinks, syncLinks } from "./views/links";
import { buildPhases } from "./views/phases";

const NARROW = 1024;
const root = document.getElementById("app")!;

function initialState(): ViewState {
  const state = parseState(location.search);
  if (window.innerWidth < NARROW && !new URLSearchParams(location.search).has("view")) state.view = "phases";
  return state;
}

async function start() {
  let data;
  try {
    data = await loadData();
  } catch (e) {
    const status = e instanceof DataError ? e.status : 0;
    root.replaceChildren(h("p", { id: "data-error", role: "alert" }, `Không tải được dữ liệu (HTTP ${status}).`));
    return;
  }

  const app: App = {
    data,
    core: createCore(data, { baseUrl: location.origin }),
    state: initialState(),
    set(next) {
      app.state = next;
      const qs = serializeState(next);
      history.replaceState(null, "", qs ? `?${qs}` : location.pathname);
      render();
    },
  };

  const { wrap, svg } = buildGrid(app);
  const gridView = h("section", { id: "grid-view" }, wrap);
  const phasesView = h("section", { id: "phases" });
  const linksView = h("section", { id: "links" });
  buildPhases(app, phasesView);
  buildLinks(app, linksView);
  const detail = h("aside", { id: "detail", "aria-live": "polite" });
  const notesPanel = h("aside", { id: "notes-panel" });
  buildNotes(app, notesPanel);

  const views: [View, string][] = [
    ["grid", "Sơ đồ"],
    ["phases", "Theo pha"],
    ["links", "Danh sách liên kết"],
  ];
  const tabs = views.map(([view, label]) => {
    const b = h("button", { type: "button", "data-view": view }, label);
    b.addEventListener("click", () => app.set({ ...app.state, view }));
    return b;
  });
  const notesButton = h("button", { type: "button", id: "open-notes" }, "Ghi chú");
  notesButton.addEventListener("click", () => app.set(select(app.state, "notes", data.notes[0]!.id)));
  const copy = h("button", { type: "button", id: "copy-link" }, "Sao chép liên kết");
  copy.addEventListener("click", async () => {
    await navigator.clipboard.writeText(location.href);
    copy.textContent = "Đã sao chép";
    setTimeout(() => (copy.textContent = "Sao chép liên kết"), 1500);
  });
  const fullscreen = h("button", { type: "button", id: "fullscreen" }, "Toàn màn hình");
  fullscreen.addEventListener("click", () => void document.documentElement.requestFullscreen());
  const filters = buildFilters(app);

  root.replaceChildren(
    h(
      "header",
      { class: "toolbar" },
      h("h1", {}, data.meta.title),
      buildSearch(app),
      h("nav", { class: "tabs" }, ...tabs),
      notesButton,
      copy,
      fullscreen,
    ),
    h("p", { class: "narrow-hint" }, "Mở trên máy tính để xem trọn sơ đồ."),
    filters,
    h("div", { class: "layout" }, h("main", {}, gridView, phasesView, linksView), detail),
    notesPanel,
  );

  const layout = () => {
    if (app.state.view === "grid") layoutEdges(svg, wrap);
  };
  let frame = 0;
  const relayout = () => {
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(layout);
  };
  new ResizeObserver(relayout).observe(wrap);
  new ResizeObserver(relayout).observe(wrap.querySelector(".grid")!);
  wrap.addEventListener("scroll", relayout, { passive: true });

  function render() {
    const { view } = app.state;
    gridView.hidden = view !== "grid";
    phasesView.hidden = view !== "phases";
    linksView.hidden = view !== "links";
    for (const t of tabs) t.setAttribute("aria-pressed", String(t.dataset.view === view));
    syncFilters(app, filters);
    applyVisibility(app, wrap, svg);
    showNotes(notesPanel, renderSelection(app, detail, wrap, svg));
    syncLinks(app, linksView);
    layout();
  }

  window.addEventListener("popstate", () => {
    app.state = parseState(location.search);
    render();
  });
  render();
}

void start();
