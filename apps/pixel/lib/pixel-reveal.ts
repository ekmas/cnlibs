import { flushSync } from "react-dom";

// The circle grows over this many frames, each held until the next (no
// blending in between), so it steps like a retro screen wipe.
const FRAME_COUNT = 16;
const DURATION_MS = 480;
// The page frames' pixel size (10px × --ui-scale, rounded, the frames ignore
// the picked size), the grain of the circle.
const FRAME_PIXEL_SIZE = 10;

function cellSize() {
  const scale = Number.parseFloat(
    getComputedStyle(document.documentElement).getPropertyValue("--ui-scale")
  );
  return Math.max(1, Math.round(FRAME_PIXEL_SIZE * (scale || 1)));
}

/** A mask of every cell whose center is within `radius` of the origin cell's,
 * one rectangle per row, on a grid of `cell`-sized cells around (x, y). */
function circleMask(x: number, y: number, radius: number, cell: number) {
  const { innerWidth: width, innerHeight: height } = window;
  // The origin cell's corner, on whole pixels, so every edge is crisp.
  const left = Math.round(x - cell / 2);
  const top = Math.round(y - cell / 2);
  let path = "";
  for (
    let row = -Math.ceil(top / cell);
    row <= Math.ceil((height - top) / cell);
    row += 1
  ) {
    const dy = row * cell;
    if (Math.abs(dy) > radius) {
      continue;
    }
    const half = Math.floor(Math.sqrt(radius * radius - dy * dy) / cell);
    const span = (2 * half + 1) * cell;
    path += `M${left - half * cell} ${top + dy}h${span}v${cell}h${-span}z`;
  }
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" shape-rendering="crispEdges"><path d="${path}"/></svg>`;
  return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
}

/**
 * Runs `update` (a state change that restyles the whole page, like the
 * light/dark switch) in a view transition where the new look grows out of
 * (x, y) as a pixel circle over the old one. The update is flushed
 * synchronously, effects included, so the new snapshot shows it. Without
 * view transitions, or with reduced motion, it just runs `update`.
 */
export function pixelCircleTransition(
  x: number,
  y: number,
  update: () => void
) {
  const reduceMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;
  if (!document.startViewTransition || reduceMotion) {
    update();
    return;
  }

  const cell = cellSize();
  const farthest = Math.max(
    Math.hypot(x, y),
    Math.hypot(window.innerWidth - x, y),
    Math.hypot(x, window.innerHeight - y),
    Math.hypot(window.innerWidth - x, window.innerHeight - y)
  );
  const keyframes: Keyframe[] = [];
  for (let frame = 0; frame < FRAME_COUNT; frame += 1) {
    // Ease in: a spark that blooms, quicker as it reaches the edges.
    const progress = (frame / (FRAME_COUNT - 1)) ** 2;
    const radius = cell / 2 + progress * (farthest + cell);
    keyframes.push({
      easing: "step-end",
      maskImage: circleMask(x, y, radius, cell),
      offset: frame / FRAME_COUNT,
    });
  }
  keyframes.push({ maskImage: "none", offset: 1 });

  const transition = document.startViewTransition(() => {
    flushSync(update);
  });
  transition.ready
    .then(() => {
      document.documentElement.animate(keyframes, {
        duration: DURATION_MS,
        fill: "both",
        pseudoElement: "::view-transition-new(root)",
      });
    })
    // A transition skipped by another one (a second click) has nothing
    // left to animate.
    .catch(() => undefined);
}
