import type { PhaseId } from "../../src/schema/framework";
import type { PublicLink } from "../../src/schema/public";

export interface Rect {
  x: number;
  y: number;
  width: number;
  height: number;
}
export type EdgeKind = "forward" | "same-phase" | "loop";

const BOW = 36;
const LIFT = 28;

const r1 = (n: number) => Math.round(n * 10) / 10;
const curve = (sx: number, sy: number, c1x: number, c1y: number, c2x: number, c2y: number, tx: number, ty: number) =>
  `M ${r1(sx)} ${r1(sy)} C ${r1(c1x)} ${r1(c1y)} ${r1(c2x)} ${r1(c2y)} ${r1(tx)} ${r1(ty)}`;

/** SVG path for one edge, in the same coordinate system as the rects. */
export function edgePath(a: Rect, b: Rect, kind: EdgeKind): string {
  if (kind === "loop") {
    // Top-middle to top-middle, lifted above both cells.
    const sx = a.x + a.width / 2;
    const tx = b.x + b.width / 2;
    const top = Math.min(a.y, b.y) - LIFT - Math.abs(sx - tx) * 0.08;
    return curve(sx, a.y, sx, top, tx, top, tx, b.y);
  }
  const sx = a.x + a.width;
  const sy = a.y + a.height / 2;
  if (kind === "same-phase") {
    const tx = b.x + b.width;
    const ty = b.y + b.height / 2;
    const out = Math.max(sx, tx) + BOW;
    return curve(sx, sy, out, sy, out, ty, tx, ty);
  }
  const tx = b.x;
  const ty = b.y + b.height / 2;
  const mid = (tx - sx) / 2;
  return curve(sx, sy, sx + mid, sy, tx - mid, ty, tx, ty);
}

export function edgeKind(fromPhase: PhaseId, toPhase: PhaseId, type: PublicLink["type"]): EdgeKind {
  if (type === "loop" || toPhase < fromPhase) return "loop";
  return toPhase === fromPhase ? "same-phase" : "forward";
}

const SVG_NS = "http://www.w3.org/2000/svg";

/** Rect of `el` in `container` content coordinates (stable under container scroll). */
function rectIn(el: Element, container: HTMLElement, origin: DOMRect): Rect {
  const r = el.getBoundingClientRect();
  return { x: r.left - origin.left + container.scrollLeft, y: r.top - origin.top + container.scrollTop, width: r.width, height: r.height };
}

/** Creates one `<path data-link data-type data-edge>` per link inside `svg`. */
export function createEdges(svg: SVGSVGElement, links: readonly PublicLink[], phaseOf: (blockId: string) => PhaseId): void {
  svg.replaceChildren(
    ...links.map((l) => {
      const p = document.createElementNS(SVG_NS, "path");
      p.dataset.link = l.id;
      p.dataset.type = l.type;
      p.dataset.edge = edgeKind(phaseOf(l.from), phaseOf(l.to), l.type);
      return p;
    }),
  );
}

/** Recomputes every edge `d` from the current cell positions. Hidden endpoints keep their last geometry. */
export function layoutEdges(svg: SVGSVGElement, container: HTMLElement): void {
  const origin = container.getBoundingClientRect();
  svg.setAttribute("width", String(container.scrollWidth));
  svg.setAttribute("height", String(container.scrollHeight));
  const cells = new Map<string, Rect>();
  for (const el of container.querySelectorAll<HTMLElement>("[data-block]")) {
    if (el.offsetParent !== null) cells.set(el.dataset.block!, rectIn(el, container, origin));
  }
  for (const p of svg.querySelectorAll<SVGPathElement>("path[data-link]")) {
    const [from, to] = p.dataset.link!.split("--");
    const a = cells.get(from!);
    const b = cells.get(to!);
    if (a && b) p.setAttribute("d", edgePath(a, b, p.dataset.edge as EdgeKind));
  }
}
