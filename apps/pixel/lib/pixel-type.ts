// Pixel types: how each pixel of a component's stepped outline is drawn.
// A component is a grid of pixels: the outer ring is its border, the rest its
// face. A type turns that grid into two SVG fragments, the face and the line
// (border), and pixelTypeCss() cuts them into the nine mask layers that the
// px-rounded-sm/md, px-border-sm/md and px-ring utilities in app/globals.css
// draw. Ported from the ui-sdk-testing pixel editor.

import { BASE_FONT, type Font, findFont, fontFamily } from "@/lib/pixel-font";
import type { Texture } from "@/lib/pixel-texture";

export const PIXEL_TYPES = [
  { id: "regular", name: "Regular" },
  { id: "cross", name: "Cross-stitch" },
  { id: "checker", name: "Checker" },
  { id: "fine", name: "Fine checker" },
  { id: "plus", name: "Plus" },
  { id: "corners", name: "Corners" },
  { id: "pillars", name: "Pillars" },
  { id: "pinwheel", name: "Pinwheel" },
] as const;

export type PixelType = (typeof PIXEL_TYPES)[number]["id"];

export function isPixelType(value: unknown): value is PixelType {
  return PIXEL_TYPES.some((type) => type.id === value);
}

// The top-left corner of each shape; the other corners mirror it, and its last
// row and column carry on along the edges.
const CORNERS = {
  sm: [
    [0, 1],
    [1, 1],
  ],
  md: [
    [0, 0, 1],
    [0, 1, 1],
    [1, 1, 1],
  ],
  steps3: [
    [0, 0, 0, 1],
    [0, 0, 1, 1],
    [0, 1, 1, 1],
    [1, 1, 1, 1],
  ],
  notch: [
    [0, 0, 1],
    [0, 0, 1],
    [1, 1, 1],
  ],
  // A corner pixel floating apart from the edge, a step in from the cut.
  speck: [
    [1, 0, 1],
    [0, 1, 1],
    [1, 1, 1],
  ],
};

type Size = keyof typeof CORNERS;

// The shape px-rounded-md components take. px-rounded-sm ones (inputs,
// checkboxes, small thumbs) always keep the 1-step corner.
export const CORNER_SHAPES = [
  { id: "md", name: "2 steps" },
  { id: "sm", name: "1 step" },
  { id: "steps3", name: "3 steps" },
  { id: "notch", name: "Notch" },
  { id: "speck", name: "Speck" },
] as const satisfies readonly { id: Size; name: string }[];

export type CornerShape = (typeof CORNER_SHAPES)[number]["id"];

export function isCornerShape(value: unknown): value is CornerShape {
  return CORNER_SHAPES.some((corner) => corner.id === value);
}

// A hard shadow under buttons: a copy of the face's shape, in a darker shade
// of the face color, moved by whole pixels. Ledge sits straight below, like
// the button's raised side.
export const SHADOWS = [
  { id: "none", name: "None", x: 0, y: 0 },
  { id: "ledge", name: "Ledge", x: 0, y: 1 },
] as const;

export type Shadow = (typeof SHADOWS)[number]["id"];

export function isShadow(value: unknown): value is Shadow {
  return SHADOWS.some((shadow) => shadow.id === value);
}

const shadowOffset = (id: Shadow) =>
  SHADOWS.find((shadow) => shadow.id === id) ?? SHADOWS[0];

type Kind = 0 | 1 | 2; // empty, face, ring
type Grid = Kind[][];
interface Fragments {
  face: string;
  line: string;
}

// A whole component, small enough to cut tiles from: corners, three pixels of
// each edge and the middle. Tiles are cut from this, not drawn on their own,
// so marks that reach across a tile's edge still meet.
function miniGrid(corner: number[][]) {
  const n = corner.length;
  const w = 2 * n + 3;
  const filled = (x: number, y: number) => {
    if (x < 0 || y < 0 || x >= w || y >= w) {
      return false;
    }
    const fx = Math.min(x, w - 1 - x);
    const fy = Math.min(y, w - 1 - y);
    return corner[Math.min(fy, n - 1)]?.[Math.min(fx, n - 1)] === 1;
  };
  const grid: Grid = Array.from({ length: w }, (_, y) =>
    Array.from({ length: w }, (__, x) => {
      if (!filled(x, y)) {
        return 0;
      }
      const edge = !(
        filled(x - 1, y) &&
        filled(x + 1, y) &&
        filled(x, y - 1) &&
        filled(x, y + 1)
      );
      return edge ? 2 : 1;
    })
  );
  return { n, w, grid };
}

const at = (grid: Grid, x: number, y: number): Kind => grid[y]?.[x] ?? 0;

function cells(grid: Grid, keep: (kind: Kind) => boolean) {
  const out: [number, number][] = [];
  for (const [y, row] of grid.entries()) {
    for (const [x, kind] of row.entries()) {
      if (keep(kind)) {
        out.push([x, y]);
      }
    }
  }
  return out;
}

const fill = (d: string) => (d ? `<path fill="currentColor" d="${d}"/>` : "");
const stroke = (d: string, width: number) =>
  d
    ? `<path fill="none" stroke="currentColor" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round" d="${d}"/>`
    : "";
const square = ([x, y]: [number, number]) => `M${x} ${y}h1v1h-1z`;

function regular(grid: Grid): Fragments {
  return {
    face: fill(
      cells(grid, (k) => k > 0)
        .map(square)
        .join("")
    ),
    line: fill(
      cells(grid, (k) => k === 2)
        .map(square)
        .join("")
    ),
  };
}

// The other types draw a mark in each border pixel. The face keeps its inner
// pixels solid and takes the same marks around them, so an element with a
// transparent border still shows the marked edge.
function marked(grid: Grid, marks: string): Fragments {
  return {
    face:
      fill(
        cells(grid, (k) => k === 1)
          .map(square)
          .join("")
      ) + marks,
    line: marks,
  };
}

const round3 = (v: number) => +v.toFixed(3);

const each = (grid: Grid, mark: (x: number, y: number) => string) =>
  cells(grid, (k) => k === 2)
    .map(([x, y]) => mark(x, y))
    .join("");

// The types from here on split each border pixel into smaller pixels or
// shapes, drawn in the pixel's own box from its top-left corner.
const rect = (x: number, y: number, w: number, h: number) =>
  `M${round3(x)} ${round3(y)}h${round3(w)}v${round3(h)}h${round3(-w)}z`;

const tri = (points: [number, number][]) =>
  `M${points.map(([px, py]) => `${round3(px)} ${round3(py)}`).join("L")}z`;

const THIRD = 1 / 3;

// A checkerboard of four half-size pixels.
const checker = (x: number, y: number) =>
  rect(x, y, 0.5, 0.5) + rect(x + 0.5, y + 0.5, 0.5, 0.5);

// A checkerboard of nine third-size pixels, five of them filled.
const fine = (x: number, y: number) =>
  [0, 1, 2]
    .flatMap((j) =>
      [0, 1, 2].map((i) =>
        (i + j) % 2 === 0
          ? rect(x + i * THIRD, y + j * THIRD, THIRD, THIRD)
          : ""
      )
    )
    .join("");

const plus = (x: number, y: number) =>
  rect(x + THIRD, y, THIRD, 1) + rect(x, y + THIRD, 1, THIRD);

const cornerDots = (x: number, y: number) =>
  [0, 2 * THIRD]
    .flatMap((oy) =>
      [0, 2 * THIRD].map((ox) => rect(x + ox, y + oy, THIRD, THIRD))
    )
    .join("");

const pillars = (x: number, y: number) =>
  rect(x, y, 0.35, 1) + rect(x + 0.65, y, 0.35, 1);

const pinwheel = (x: number, y: number) => {
  const c: [number, number] = [x + 0.5, y + 0.5];
  return (
    tri([[x, y], [x + 0.5, y], c]) +
    tri([[x + 1, y], [x + 1, y + 0.5], c]) +
    tri([[x + 1, y + 1], [x + 0.5, y + 1], c]) +
    tri([[x, y + 1], [x, y + 0.5], c])
  );
};

const RENDERERS: Record<PixelType, (grid: Grid) => Fragments> = {
  regular: (grid) => regular(grid),
  cross: (grid) =>
    marked(
      grid,
      stroke(
        each(
          grid,
          (x, y) => `M${round3(x + 0.2)} ${round3(y + 0.2)}l.6 .6m0 -.6l-.6 .6`
        ),
        0.26
      )
    ),
  checker: (grid) => marked(grid, fill(each(grid, checker))),
  fine: (grid) => marked(grid, fill(each(grid, fine))),
  plus: (grid) => marked(grid, fill(each(grid, plus))),
  corners: (grid) => marked(grid, fill(each(grid, cornerDots))),
  pillars: (grid) => marked(grid, fill(each(grid, pillars))),
  pinwheel: (grid) => marked(grid, fill(each(grid, pinwheel))),
};

/**
 * The given pixels of a w x h tile, drawn the way the type draws a
 * component's border pixels (a solid square for Regular, its mark for the
 * rest), as an SVG body. Textures draw with it, so their pixels match the
 * components' (lib/pixel-texture.ts).
 */
export function pixelMarks(
  type: PixelType,
  w: number,
  h: number,
  pixels: readonly (readonly [number, number])[]
): string {
  const grid: Grid = Array.from({ length: h }, () =>
    Array.from({ length: w }, (): Kind => 0)
  );
  for (const [x, y] of pixels) {
    const row = grid[y];
    if (row) {
      row[x] = 2;
    }
  }
  return RENDERERS[type](grid).line;
}

// Quoted, because encodeURIComponent leaves the parentheses of url(#t) as
// they are.
function svgUrl(attrs: string, body: string) {
  return `url("data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" ${attrs}>${body}</svg>`
  )}")`;
}

const tile = (body: string, x: number, y: number, n: number) =>
  svgUrl(`viewBox="${x} ${y} ${n} ${n}" preserveAspectRatio="none"`, body);

// A corner with no cut at all, for the square corners of shadows.
const squareCorner = (n: number) =>
  Array.from({ length: n }, () => Array.from({ length: n }, () => 1));

// ---------------------------------------------------------------------------
// Holes
//
// The marked types draw a mark in every border pixel; the rest of the pixel
// is a hole. The shape itself is a polygon (below), and the holes are cut
// out of it by a mask: a solid layer minus the hole tiles. The tiles only
// ever add holes, so where two of them meet, the worst a partly covered
// device pixel can do is leave a hole a little fainter. It can never open a
// line through a solid fill.
//
// Every pixel on the box's outer row and column is an edge pixel with the
// same hole, so one edge tile, --pxt-hole-edge, covers all four edges: the
// utilities repeat it along each edge with mask-repeat: round, which scales
// it so a whole number of pixels fits the edge exactly. The pattern then
// starts and ends at the box's corners whatever the box's size, and meets a
// flush neighbour's edge (the next item of a group) without a break. The
// corner tiles add only the holes of the pixels inside the box's outer row
// and column: a rounded corner's steps. They're anchored to their corners,
// like the outline's steps.

// A shape's holes: every border pixel minus its mark, as an SVG body. The
// marks render in black inside a luminance mask over the white pixels.
function holeBody(grid: Grid, w: number, type: PixelType) {
  const squares = cells(grid, (k) => k === 2)
    .map(square)
    .join("");
  const marks = RENDERERS[type](grid).line.replaceAll("currentColor", "#000");
  const box = `x="-1" y="-1" width="${w + 2}" height="${w + 2}"`;
  return `<mask id="h" maskUnits="userSpaceOnUse" ${box}><path fill="#fff" d="${squares}"/>${marks}</mask><rect ${box} mask="url(#h)"/>`;
}

// The edge tile: one border pixel's hole.
const edgeVar = (type: PixelType) =>
  `--pxt-hole-edge:${tile(holeBody([[2]], 1, type), 0, 0, 1)}`;

const onRim = (x: number, y: number, w: number) =>
  x === 0 || y === 0 || x === w - 1 || y === w - 1;

// One shape's corner tiles as CSS variables, --pxt-{name}-hole-{corner}: the
// holes of its border pixels off the box's outer row and column, which the
// edge tile covers.
function holeVars(name: string, corner: number[][], type: PixelType) {
  const { n, w, grid } = miniGrid(corner);
  const steps = grid.map((row, y) =>
    row.map((kind, x): Kind => (kind === 2 && onRim(x, y, w) ? 1 : kind))
  );
  const body = holeBody(steps, w, type);
  const far = w - n;
  return [
    `--pxt-${name}-hole-tl:${tile(body, 0, 0, n)}`,
    `--pxt-${name}-hole-tr:${tile(body, far, 0, n)}`,
    `--pxt-${name}-hole-bl:${tile(body, 0, far, n)}`,
    `--pxt-${name}-hole-br:${tile(body, far, far, n)}`,
  ];
}

// ---------------------------------------------------------------------------
// Outlines
//
// Every shape is one clip-path polygon, so nothing is stitched together and
// no join can show as a seam at any zoom or display scale. A utility builds
// its polygon from four corner fragments, --pxs-{size}-{corner} (with the
// 2-step and 1-step points as fallbacks), so one-sided variants mix shaped
// and square corners. pixelTypeCss() traces the picked shape's outline and
// declares the fragments on every element that draws pixels.

type Unit = [number, number];
type Dir = [number, number];
type CornerId = "tl" | "tr" | "br" | "bl";

// A length along one axis: a pixels (--px), b face offsets (--pxt-ro) and c
// line widths (--pxi), measured from the near edge (left, top) or the far
// one (right, bottom).
interface Coord {
  a: number;
  b: number;
  c: number;
  far: boolean;
}

// A run of outline points around one corner.
interface Fragment {
  points: Unit[];
}

const unitKey = ([x, y]: Unit) => `${x},${y}`;
const edgeKey = (from: Unit, to: Unit) => `${unitKey(from)}>${unitKey(to)}`;

// A cell's four sides: the neighbour across each, and the side as an edge
// that runs clockwise around the cell (the cell on its right).
const cellSides = (x: number, y: number): [Unit, Unit, Unit][] => [
  [
    [x, y - 1],
    [x, y],
    [x + 1, y],
  ],
  [
    [x + 1, y],
    [x + 1, y],
    [x + 1, y + 1],
  ],
  [
    [x, y + 1],
    [x + 1, y + 1],
    [x, y + 1],
  ],
  [
    [x - 1, y],
    [x, y + 1],
    [x, y],
  ],
];

// Every side between a cell of the set and one outside it, keyed by the
// vertex it starts from.
function boundaryEdges(
  on: (x: number, y: number) => boolean,
  w: number,
  h: number
) {
  const edges = new Map<string, Unit[]>();
  for (let y = 0; y < h; y += 1) {
    for (let x = 0; x < w; x += 1) {
      if (!on(x, y)) {
        continue;
      }
      for (const [[nx, ny], from, to] of cellSides(x, y)) {
        if (on(nx, ny)) {
          continue;
        }
        const list = edges.get(unitKey(from));
        if (list) {
          list.push(to);
        } else {
          edges.set(unitKey(from), [to]);
        }
      }
    }
  }
  return edges;
}

// Follows edges from origin -> target until it runs out, marking them used.
// Where two cells touch only at a corner, two edges leave the vertex; the
// walk turns left, which keeps the cells in one loop: a figure eight
// through that corner, like Speck's floating pixel.
function walkLoop(
  edges: Map<string, Unit[]>,
  used: Set<string>,
  origin: Unit,
  target: Unit
) {
  const loop: Unit[] = [origin];
  let from = origin;
  let to = target;
  used.add(edgeKey(from, to));
  for (;;) {
    const here = to;
    const next = (edges.get(unitKey(here)) ?? []).filter(
      (n) => !used.has(edgeKey(here, n))
    );
    const left: Dir = [here[1] - from[1], -(here[0] - from[0])];
    const pick =
      next.find(
        (n) => n[0] - here[0] === left[0] && n[1] - here[1] === left[1]
      ) ?? next[0];
    if (!pick) {
      return loop;
    }
    loop.push(here);
    from = here;
    to = pick;
    used.add(edgeKey(from, to));
  }
}

// The boundary of a set of cells as closed loops, clockwise on screen (the
// cells on the right).
function traceLoops(
  on: (x: number, y: number) => boolean,
  w: number,
  h: number
): Unit[][] {
  const edges = boundaryEdges(on, w, h);
  const used = new Set<string>();
  const loops: Unit[][] = [];
  for (const [start, targets] of edges) {
    const [x = 0, y = 0] = start.split(",").map(Number);
    for (const target of targets) {
      if (!used.has(edgeKey([x, y], target))) {
        loops.push(walkLoop(edges, used, [x, y], target));
      }
    }
  }
  return loops;
}

const direction = (from: Unit, to: Unit): Dir => [
  Math.sign(to[0] - from[0]),
  Math.sign(to[1] - from[1]),
];

const sameDir = (a: Dir, b: Dir) => a[0] === b[0] && a[1] === b[1];

// The loop's point i, wrapping around.
const pointAt = (loop: Unit[], i: number): Unit =>
  loop[((i % loop.length) + loop.length) % loop.length] ?? [0, 0];

// Drops the points in the middle of straight runs.
function corners(loop: Unit[]) {
  return loop.filter(
    (point, i) =>
      !sameDir(
        direction(pointAt(loop, i - 1), point),
        direction(point, pointAt(loop, i + 1))
      )
  );
}

// The indices of the loop's edges that run along `axis` (0: vertical, the
// same x; 1: horizontal) across the middle line.
function crossings(loop: Unit[], axis: 0 | 1, mid: number) {
  const along = axis === 0 ? 1 : 0;
  return loop
    .map((_, i) => i)
    .filter((i) => {
      const p = pointAt(loop, i);
      const q = pointAt(loop, i + 1);
      return p[axis] === q[axis] && (p[along] - mid) * (q[along] - mid) < 0;
    });
}

// Of some edges, the one furthest toward the start (or end) of `axis`.
const extreme = (loop: Unit[], edges: number[], axis: 0 | 1, last: boolean) =>
  edges.reduce((best, i) => {
    const a = pointAt(loop, i)[axis];
    const b = pointAt(loop, best)[axis];
    return (last ? a > b : a < b) ? i : best;
  });

// Splits a loop around a shape at its four straight edges (the runs that
// cross the middle line `mid`) into the four corners' fragments.
function splitCorners(loop: Unit[], mid: number): Record<CornerId, Fragment> {
  const n = loop.length;
  const vertical = crossings(loop, 0, mid);
  const horizontal = crossings(loop, 1, mid);
  const left = extreme(loop, vertical, 0, false);
  const right = extreme(loop, vertical, 0, true);
  const top = extreme(loop, horizontal, 1, false);
  const bottom = extreme(loop, horizontal, 1, true);
  const run = (from: number, to: number): Fragment => {
    const points: Unit[] = [];
    const end = to > from ? to : to + n;
    for (let i = from + 1; i <= end; i += 1) {
      points.push(pointAt(loop, i));
    }
    return { points };
  };
  return {
    tl: run(left, top),
    tr: run(top, right),
    br: run(right, bottom),
    bl: run(bottom, left),
  };
}

// A grid unit is half a pixel, or a face offset (--pxt-ro) at the
// boundaries where an inset copy of the shape starts, so lengths come out
// as whole pixels plus at most one offset. `size` is the element's width in
// units.
function toCoord(u: number, size: number): Coord {
  const far = u > size / 2;
  const v = far ? size - u : u;
  const a = Math.floor(v / 2);
  return { a, b: v - 2 * a, c: 0, far };
}

const decimal = (v: number) => +v.toFixed(4);

function cssLength({ a, b, c, far }: Coord) {
  const terms = (
    [
      [a, "var(--px)"],
      [b, "var(--pxt-ro)"],
      [c, "var(--pxi)"],
    ] as const
  ).filter(([k]) => Math.abs(k) > 1e-6);
  if (terms.length === 0) {
    return far ? "100%" : "0";
  }
  const [only] = terms;
  if (!far && terms.length === 1 && only && decimal(only[0]) === 1) {
    return only[1];
  }
  let sum = far ? "100%" : "";
  for (const [k, name] of terms) {
    const signed = far ? -k : k;
    const magnitude =
      decimal(Math.abs(signed)) === 1
        ? name
        : `${name} * ${decimal(Math.abs(signed))}`;
    if (sum) {
      sum += ` ${signed < 0 ? "-" : "+"} ${magnitude}`;
    } else {
      sum = signed < 0 ? `0px - ${magnitude}` : magnitude;
    }
  }
  return `calc(${sum})`;
}

const cssPoints = (points: [Coord, Coord][]) =>
  points.map(([x, y]) => `${cssLength(x)} ${cssLength(y)}`).join(",");

// A copy of a shape on the half-pixel grid: its cells, how many it has
// across, and where its top-left corner sits, in units.
interface Copy {
  cells: number;
  on: (x: number, y: number) => boolean;
  x: number;
  y: number;
}

// Cells of a shape `size` cells across with `corner` in all four corners;
// the corners' last row and column carry on along the edges.
const shapeCells =
  (corner: number[][], size: number) => (x: number, y: number) => {
    if (x < 0 || y < 0 || x >= size || y >= size) {
      return false;
    }
    const n = corner.length;
    const fx = Math.min(x, size - 1 - x);
    const fy = Math.min(y, size - 1 - y);
    return corner[Math.min(fy, n - 1)]?.[Math.min(fx, n - 1)] === 1;
  };

// The cells of a shape with all four neighbours inside it.
const interiorCells =
  (on: (x: number, y: number) => boolean) => (x: number, y: number) =>
    on(x, y) && on(x - 1, y) && on(x + 1, y) && on(x, y - 1) && on(x, y + 1);

// Cells across the traced test shape: enough that the corners (and a
// shadow's offset) never reach its middle.
const TRACE_CELLS = 20;

// The four corner fragments of the union of some copies of a shape, as unit
// points, and the element's width in units.
function traceUnion(copies: Copy[]) {
  const size = 2 * TRACE_CELLS;
  const extent = size + 8;
  const on = (x: number, y: number) =>
    copies.some((copy) => {
      const cx = Math.floor((x - copy.x) / 2);
      const cy = Math.floor((y - copy.y) / 2);
      return x >= copy.x && y >= copy.y && copy.on(cx, cy);
    });
  const loops = traceLoops(on, extent, extent).map(corners);
  // The outline is the loop reaching furthest left.
  const outline = loops.reduce((best, loop) =>
    Math.min(...loop.map((p) => p[0])) < Math.min(...best.map((p) => p[0]))
      ? loop
      : best
  );
  return { fragments: splitCorners(outline, size / 2), size };
}

// Every corner's fragment as CSS polygon points, backwards for an inner
// edge, which a border's ring polygon walks the other way round.
function cornerCss(
  fragments: Record<CornerId, Fragment>,
  size: number,
  reversed = false
) {
  const out = {} as Record<CornerId, string>;
  for (const id of ["tl", "tr", "br", "bl"] as const) {
    const { points } = fragments[id];
    out[id] = cssPoints(
      (reversed ? [...points].reverse() : points).map(
        ([x, y]): [Coord, Coord] => [toCoord(x, size), toCoord(y, size)]
      )
    );
  }
  return out;
}

const outerCopy = (corner: number[][]): Copy => ({
  cells: TRACE_CELLS,
  on: shapeCells(corner, TRACE_CELLS),
  x: 0,
  y: 0,
});

// The shape inset by the face offset (--pxt-ro, px-ring's face), moved by
// (dx, dy) whole pixels. One cell narrower, so it ends the same offset
// short of the far edge.
const insetCopy = (corner: number[][], dx = 0, dy = 0): Copy => ({
  cells: TRACE_CELLS - 1,
  on: shapeCells(corner, TRACE_CELLS - 1),
  x: 1 + 2 * dx,
  y: 1 + 2 * dy,
});

// The fragments pixelTypeCss declares for one size (sm or md), by who
// reads them:
//   --pxs-{size}-{corner}      the outline (clockwise)
//   --pxs-{size}-i{corner}     the inner edge of a one-pixel border, in the
//                              order a border's ring polygon walks it
//   --pxs-{size}-{corner}-u    the outline joined with px-ring's inset
//                              face, where the face pokes out (Speck)
function shapeFragments(
  name: string,
  corner: number[][],
  { outer: withOuter, ring: withRing }: { outer: boolean; ring: boolean }
) {
  const outer: string[] = [];
  const inner: string[] = [];
  const ring: string[] = [];
  if (withOuter) {
    const traced = traceUnion([outerCopy(corner)]);
    const css = cornerCss(traced.fragments, traced.size);
    for (const id of ["tl", "tr", "br", "bl"] as const) {
      outer.push(`--pxs-${name}-${id}:${css[id]}`);
    }
  }
  const interior = traceUnion([
    {
      ...outerCopy(corner),
      on: interiorCells(shapeCells(corner, TRACE_CELLS)),
    },
  ]);
  const innerCss = cornerCss(interior.fragments, interior.size, true);
  for (const id of ["tl", "tr", "br", "bl"] as const) {
    inner.push(`--pxs-${name}-i${id}:${innerCss[id]}`);
  }
  if (withRing) {
    const union = traceUnion([outerCopy(corner), insetCopy(corner)]);
    const css = cornerCss(union.fragments, union.size);
    for (const id of ["tl", "tr", "br", "bl"] as const) {
      ring.push(`--pxs-${name}-${id}-u:${css[id]}`);
    }
  }
  return { outer, inner, ring };
}

// A shadowed button's outlines: its face joined with the face moved by the
// shadow (--pxs-{size}-{corner}-sh), and, focused, with its whole shape too
// (-shf). `name` sq is for the square corners of one-sided variants.
function shadowFragments(
  name: string,
  corner: number[][],
  dx: number,
  dy: number
) {
  const vars: string[] = [];
  const face = [insetCopy(corner), insetCopy(corner, dx, dy)];
  for (const [suffix, copies] of [
    ["sh", face],
    ["shf", [...face, outerCopy(corner)]],
  ] as const) {
    const union = traceUnion([...copies]);
    const css = cornerCss(union.fragments, union.size);
    for (const id of ["tl", "tr", "br", "bl"] as const) {
      vars.push(`--pxs-${name}-${id}-${suffix}:${css[id]}`);
    }
  }
  return vars;
}

export interface PixelSettings {
  corner: CornerShape;
  font: Font;
  // Replaces every component's own --pixel-size, in px.
  pixelSize: number;
  shadow: Shadow;
  // --ui-scale in percent: how big every component is drawn.
  size: number;
  // The pattern behind the docs' main section (lib/pixel-texture.ts).
  texture: Texture;
  type: PixelType;
}

export const DEFAULT_PIXEL_SETTINGS: PixelSettings = {
  // What a first visit (and Reset) draws the components in.
  type: "fine",
  pixelSize: 5,
  corner: "speck",
  shadow: "none",
  size: 120,
  font: "cloude",
  // What a first visit (and Reset) shows behind the docs.
  texture: "argyle",
};

export const UI_SIZE = { min: 100, max: 140, step: 10 };

// The pixel sizes Pixel settings offers. Bigger ones overlap the corners of
// small controls like checkboxes.
export const PIXEL_SIZE = { min: 3, max: 5 };

// The biggest pixel size a corner shape allows: 3 steps at 5px is a 15px
// corner, which eats most of a button's side.
export const maxPixelSize = (corner: CornerShape) =>
  corner === "steps3" ? 4 : PIXEL_SIZE.max;

/** The settings with the pixel size brought within its corner's maximum. */
export const withinCorner = (settings: PixelSettings): PixelSettings =>
  settings.pixelSize > maxPixelSize(settings.corner)
    ? { ...settings, pixelSize: maxPixelSize(settings.corner) }
    : settings;

// Regular pixels in the 2-step shape with no shadow are exactly what the
// utilities draw on their own (borders as thick as --px-border-width). Any
// other setting draws one-pixel borders traced from the picked shape.
const isDefaultLook = ({ type, corner, shadow }: PixelSettings) =>
  type === "regular" && corner === "md" && shadow === "none";

// --pxt-on, --pxt-holes and --px-size-override aren't inherited (see the
// @property rules in app/globals.css), so they go on every element and
// pseudo-element.
const ALL_ELEMENTS = "*,::before,::after";

// Each pixel component adds the corner depth it gained over its own
// --pixel-size (extra px x corner steps) to its --spacing, a quarter per
// unit, so x4 classes like px-4 and p-4 grow by about that much and h-*
// classes make room for the deeper corners. An element that isn't drawn
// with pixels inherits the variables it reads from one that is and comes
// out the same, so the class match can be loose. The room is its own
// variable too: with the ui-scale item, utilities don't read --spacing
// (its value is written into each one, so --ui-scale resolves where it's
// used) but add --px-corner-room (registry/ui-scale.ts).
const CORNER_ROOM =
  '[class*="px-rounded-"]{--px-corner-room:calc(max(0px,var(--px,0px) - var(--pxd,var(--pixel-size,3px))) * var(--pxt-n,0) / 4);--spacing:calc(var(--pxt-spacing-base,0.25rem) + var(--px-corner-room,0px))}';

// Every px-border-* utility. A class can carry a variant prefix, so match
// substrings; none of these appear in --px-border-{color,width,offset}.
const BORDERED = `:is(${[
  "md",
  "sm",
  "b-sm",
  "t-sm",
  "l-sm",
  "r-sm",
  "square",
  "l-md",
  "r-md",
  "t-md",
  "b-md",
  "h-mid",
  "h-end",
  "v-mid",
  "v-end",
]
  .map((variant) => `[class*="px-border-${variant}"]`)
  .join(",")})`;

// The elements that draw an outline, and so read the outline fragments: a
// px-rounded-* class (any variant prefix), or a parent that gives its
// children one through an arbitrary variant ([&>...]:px-...). The fragments
// hold var(--px), which only resolves to the element's own pixel size where
// they're declared, so they can't go on :root; and declared only where
// they're read, they cost little to recompute.
const DRAWN = ':is([class*="px-rounded-"],[class*=":px-rounded-"]>*)';

// The borders (px-border-*'s ::before), which read the outline and inner
// edge fragments.
const LINED = `:is(${BORDERED},[class*=":px-border-"]>*)::before`;

// A bordered element fills its edge solid and lets its border draw the
// marks on top, instead of floating its marks outside the fill: its own
// face (and px-ring's) gets no holes. Not inherited, so nested elements
// keep theirs.
const BORDER_FILL = `${BORDERED}[class],${BORDERED}[class]::after{--pxt-holes:initial}`;

// A px-ring element with no border shows its face (::after), inset by the
// face offset, and the face cuts its holes on its own inset box. The
// element's own mask would cut a second set on the outer box, half a pixel
// off the face's, and the two overlap into a fuzzy fringe, so the element
// keeps only the face's. Not inherited, so nested elements keep theirs.
const RING_FACE_HOLES = `[class~="px-ring"]:not(${BORDERED}){--pxt-holes:initial}`;

// The buttons that cast the shadow. Ghost and link buttons sit flat on the
// page, as do a button group's buttons (nested groups too) and any button
// with data-shadow="none" (the docs search).
const SHADOWED =
  '[data-slot="button"]:not([data-variant="ghost"],[data-variant="link"],[data-shadow="none"],[data-slot="button-group"] *)';

// Buttons clip themselves to their face joined with the face moved by the
// shadow offset (--px-shape-sh, from the fragments), and paint that copy in
// a darker shade of the face color: their own background inside the box,
// a box-shadow past it. Their face sits on the page background, so a
// see-through face doesn't show the shadow. Focused, they take their whole
// shape too (--px-shape-shf), so the ring gutter around the face appears in
// the shadow color. Pressed, the button moves onto its shadow. Unlayered,
// to beat the utilities.
function shadowCss(shadow: Shadow, corner: number[][]) {
  const { x, y } = shadowOffset(shadow);
  if (!(x || y)) {
    return "";
  }
  const fragments = [
    ...shadowFragments("md", corner, x, y),
    ...shadowFragments("sm", CORNERS.sm, x, y),
    ...shadowFragments("sq", squareCorner(corner.length), x, y),
  ].join(";");
  const color =
    "color-mix(in oklab,var(--px-shadow-color,var(--pg-from,var(--px-bg,transparent))),#000 40%)";
  return [
    `${SHADOWED}{${fragments};--pxt-shx:calc(var(--px) * ${x});--pxt-shy:calc(var(--px) * ${y});--pxt-shc:${color};background-color:var(--pxt-shc);box-shadow:var(--pxt-shx) var(--pxt-shy) 0 0 var(--pxt-shc);clip-path:var(--px-shape-sh)}`,
    `${SHADOWED}:focus-visible{background-color:var(--pxt-shc);clip-path:var(--px-shape-shf)}`,
    // The shadow fills the whole box, so a see-through face (destructive,
    // dark outline, hover tints) would show it. Lay the face over the page
    // background instead (--px-shadow-surface for buttons on other surfaces).
    // Gradient faces are opaque and already an image, so they're left alone.
    `${SHADOWED}:not(.px-gradient)::after{background:linear-gradient(var(--px-bg,transparent),var(--px-bg,transparent)),var(--px-shadow-surface,var(--background))}`,
    // Pressed like the drop press in button.tsx: not the triggers of anchored
    // popups (a popover's says aria-haspopup="dialog" too), but a dialog's
    // trigger, whose dialog opens centered. Never a button group's item or a
    // collapsible's trigger.
    `${SHADOWED}:active:not([aria-haspopup]:not([aria-haspopup="dialog"]),[data-slot="popover-trigger"],[data-slot="collapsible-trigger"],[data-slot="button-group"]>*,[data-press="static"],:disabled){translate:calc(var(--px) * ${x}) calc(var(--px) * ${y});--pxt-shx:0px;--pxt-shy:0px}`,
  ].join("");
}

// The look's own rules, in a layer: on the site (`site`), also the page
// frames' border and the pixel size the view transitions read; a pixel
// style installed from the registry (pixelStyleCss) leaves those out.
function lookLayered(settings: PixelSettings, site: boolean) {
  const { type, pixelSize, corner } = settings;
  const shape = CORNERS[corner];
  // The page's own --spacing, copied before the components change theirs,
  // and the picked pixel size for what isn't an element (--px-size-override
  // isn't inherited): the view transitions' dither cells.
  const tiles: string[] = ["--pxt-spacing-base:var(--spacing)"];
  if (site) {
    tiles.push(`--pxt-size:${pixelSize}px`);
  }
  const gate: string[] = [`--px-size-override:${pixelSize}px`];
  const rules: string[] = [];

  // Regular fills every edge pixel, so its edges show no pattern; every
  // other type leaves holes around its marks.
  const markedType = type !== "regular";

  if (!isDefaultLook(settings)) {
    tiles.push(`--pxt-md-n:${shape.length}`);
    // An empty --pxt-on marks the picked look as changed (px-edge-* colour
    // bands draw only then).
    gate.push("--pxt-on: ");
    // The outlines: the picked shape's (only when it differs from the
    // utilities' own 2-step and 1-step points), one-pixel border edges, and
    // where the face pokes out of the outline, the two joined.
    const md = shapeFragments("md", shape, {
      outer: corner !== "md",
      ring: corner === "speck",
    });
    const sm = shapeFragments("sm", CORNERS.sm, { outer: false, ring: false });
    const outer = [...md.outer, ...sm.outer];
    if (outer.length) {
      rules.push(`${DRAWN}{${outer.join(";")}}`);
    }
    rules.push(
      `${LINED}{${["--pxs-iw:var(--px)", ...outer, ...md.inner, ...sm.inner].join(";")}}`
    );
    if (site) {
      // A frame's border follows its rounded corners one pixel in.
      rules.push(`[class*="px-frame-"]{${md.inner.join(";")}}`);
    }
    if (md.ring.length) {
      // Also on a button group's items, which all get --pxt-ro (their border
      // sits 2px in on the group's outer sides), px-ring or not.
      rules.push(
        `[class*="px-ring"],[data-slot="button-group"]>[data-slot]{${md.ring.join(";")}}`
      );
    }
  }

  if (markedType) {
    tiles.push(
      edgeVar(type),
      ...holeVars("sm", CORNERS.sm, type),
      ...holeVars("md", shape, type)
    );
    gate.push("--pxt-holes: ");
    // Types that leave part of each edge pixel empty draw the page frames'
    // border with that pattern: a frame keeps its own outline instead of
    // clipping itself one pixel in.
    rules.push(BORDER_FILL, RING_FACE_HOLES);
    if (site) {
      rules.push('[class*="px-frame-"]{--pxt-frame-clip:var(--px-clip,none)}');
    }
  }

  return [
    `:root{${tiles.join(";")}}`,
    `${ALL_ELEMENTS}{${gate.join(";")}}`,
    ...rules,
    CORNER_ROOM,
  ].join("");
}

export function pixelTypeCss(settings: PixelSettings) {
  const layered = lookLayered(settings, true);
  // Unlayered, with :root doubled, to beat the --ui-scale in globals.css.
  const scaling =
    settings.size === DEFAULT_PIXEL_SETTINGS.size
      ? ""
      : `:root:root{--ui-scale:${settings.size / 100}}`;
  // --font-pixel drives font-sans and font-heading (Geist Pixel in
  // app/globals.css, BASE_FONT; any other font, the default included, sets
  // it here). A font can add letter spacing (every tracking-* value
  // is relative to --tracking-normal), set where its letters' ink starts in
  // their box (--font-bearing) and widen the header's breakpoints
  // (--font-width): lib/pixel-font.ts.
  const picked = findFont(settings.font);
  const fontVariables = [
    `--font-pixel:${fontFamily(picked)}`,
    picked.tracking && `--tracking-normal:${picked.tracking}`,
    picked.bearing && `--font-bearing:${picked.bearing}`,
    picked.width && `--font-width:${picked.width}`,
  ].filter(Boolean);
  const font =
    settings.font === BASE_FONT ? "" : `:root:root{${fontVariables.join(";")}}`;
  return (
    `@layer base{${layered}}` +
    scaling +
    font +
    shadowCss(settings.shadow, CORNERS[settings.corner])
  );
}

// The @property rules in app/globals.css that the look depends on: these
// switches are set on every element and must not reach its children. A
// pixel style ships them, since an app's CSS doesn't have them otherwise.
const LOOK_PROPERTIES = [
  "--px-size-override",
  "--pxt-on",
  "--pxt-holes",
  "--pxt-ro",
  "--px-clip",
  "--pxt-real-t",
  "--pxt-real-b",
  "--pxt-real-l",
  "--pxt-real-r",
]
  .map((name) => `@property ${name}{syntax:"*";inherits:false}`)
  .join("");

/**
 * The look Pixel settings picks (pixel type, corner shape, pixel size,
 * shadow) as CSS for an app's stylesheet: the registry's pixel style items
 * (app/r/pixel-styles). The site-only parts stay out: the page frames, the
 * view transitions' pixel size, Size and Font. Its layered rules sit in a
 * layer of their own inside base (base.pixel-style), so an app can find
 * and replace them; the shadow stays unlayered, to beat the utilities.
 */
export function pixelStyleCss(settings: PixelSettings) {
  return (
    LOOK_PROPERTIES +
    `@layer base{@layer pixel-style{${lookLayered(settings, false)}}}` +
    shadowCss(settings.shadow, CORNERS[settings.corner])
  );
}

// The top-left corner and a bit of the edges as two CSS mask images, for
// the settings pickers' icons.
export function pixelTypeIcon(type: PixelType, corner: Size) {
  const { n, grid } = miniGrid(CORNERS[corner]);
  const { face, line } = RENDERERS[type](grid);
  const attrs = `viewBox="0 0 ${n + 3} ${n + 3}"`;
  return { face: svgUrl(attrs, face), line: svgUrl(attrs, line) };
}

// A whole small component's outline, for the settings' magnified preview.
// `size` is its width in pixels.
// With a shadow, the grid grows by the shadow's offset and `shadow` is the
// cells the moved copy of the shape covers outside the shape itself.
export function pixelTypeShape(
  type: PixelType,
  corner: Size,
  shadow: Shadow = "none"
) {
  const { w, grid } = miniGrid(CORNERS[corner]);
  const { face, line } = RENDERERS[type](grid);
  const { x, y } = shadowOffset(shadow);
  const size = w + Math.max(x, y);
  const attrs = `viewBox="0 0 ${size} ${size}"`;
  const cast = cells(grid, (k) => k > 0)
    .map(([cx, cy]): [number, number] => [cx + x, cy + y])
    .filter(([cx, cy]) => at(grid, cx, cy) === 0)
    .map(square)
    .join("");
  return {
    face: svgUrl(attrs, face),
    line: svgUrl(attrs, line),
    shadow: cast ? svgUrl(attrs, fill(cast)) : null,
    size,
  };
}
