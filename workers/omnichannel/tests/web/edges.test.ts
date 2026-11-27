import { expect, test } from "vitest";
import { edgePath } from "../../web/src/edges";

const from = { x: 100, y: 200, width: 80, height: 40 };
const later = { x: 400, y: 120, width: 80, height: 40 };
const below = { x: 100, y: 320, width: 80, height: 40 };

/** Parses "M x y C x1 y1 x2 y2 x y" into points. */
function points(d: string): [number, number][] {
  const n = d.match(/-?\d+(?:\.\d+)?/g)!.map(Number);
  const pts: [number, number][] = [];
  for (let i = 0; i < n.length; i += 2) pts.push([n[i]!, n[i + 1]!]);
  return pts;
}

/** Samples a cubic Bézier given its four points. */
function sample([p0, p1, p2, p3]: [number, number][]): [number, number][] {
  const out: [number, number][] = [];
  for (let i = 0; i <= 50; i++) {
    const t = i / 50;
    const u = 1 - t;
    const f = (k: 0 | 1) => u * u * u * p0![k] + 3 * u * u * t * p1![k] + 3 * u * t * t * p2![k] + t * t * t * p3![k];
    out.push([f(0), f(1)]);
  }
  return out;
}

test("a forward edge runs from the right-middle of from to the left-middle of to", () => {
  const pts = points(edgePath(from, later, "forward"));
  expect(pts[0]).toEqual([180, 220]);
  expect(pts.at(-1)).toEqual([400, 140]);
});

test("a same-phase edge bows out horizontally", () => {
  const pts = points(edgePath(from, below, "same-phase"));
  const xs = sample(pts as [number, number][]).map(([x]) => x);
  expect(Math.max(...xs)).toBeGreaterThan(Math.max(pts[0]![0], pts.at(-1)![0]));
});

test("a loop edge is routed above both rects", () => {
  const pts = points(edgePath(later, from, "loop"));
  const ys = sample(pts as [number, number][]).map(([, y]) => y);
  expect(Math.min(...ys)).toBeLessThan(Math.min(from.y, later.y));
});
