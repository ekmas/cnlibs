import type { ComponentProps, CSSProperties } from "react";
import { cn } from "@/lib/utils";

interface PixelIconData {
  cells: number;
  path: string;
}

/** One path of unit squares, one per "#" in the rows. */
function pixelIcon(rows: readonly string[]): PixelIconData {
  let path = "";
  for (const [y, row] of rows.entries()) {
    for (const [x, cell] of [...row].entries()) {
      if (cell === "#") {
        path += `M${x} ${y}h1v1h-1z`;
      }
    }
  }
  return { cells: rows.length, path };
}

const GITHUB = pixelIcon([
  "..#####..",
  ".#.###.#.",
  "##.....##",
  "#.......#",
  "#.......#",
  "##.....##",
  "#.##..###",
  ".#.#.###.",
  "..##.##..",
]);

const X = pixelIcon([
  "##......#",
  ".##....#.",
  "..##..#..",
  "...###...",
  "....##...",
  "...#.##..",
  "..#...##.",
  ".#.....##",
  "#......##",
]);

// An outlined cog, so it doesn't read as the (filled) sun beside it.
const SETTINGS = pixelIcon([
  "...#.#...",
  ".#######.",
  ".##...##.",
  "##.....##",
  ".#.....#.",
  "##.....##",
  ".##...##.",
  ".#######.",
  "...#.#...",
]);

const SUN = pixelIcon([
  "....#....",
  ".#.....#.",
  "...###...",
  "..#####..",
  "#.#####.#",
  "..#####..",
  "...###...",
  ".#.....#.",
  "....#....",
]);

const MOON = pixelIcon([
  "..####...",
  ".###.....",
  "###......",
  "###......",
  "###......",
  "###.....#",
  ".###...##",
  ".#######.",
  "...####..",
]);

// Two sheets, the back one showing above and left of the front one.
const COPY = pixelIcon([
  "#####....",
  "#...#....",
  "#..######",
  "#..#....#",
  "#..#....#",
  "####....#",
  "...#....#",
  "...#....#",
  "...######",
]);

const CHECK = pixelIcon([
  ".........",
  "........#",
  ".......##",
  "......##.",
  "#....##..",
  "##..##...",
  ".####....",
  "..##.....",
  ".........",
]);

type PixelIconProps = Omit<ComponentProps<"svg">, "children">;

/**
 * A pixel-art icon (site-only): its cells drawn as squares with crisp edges
 * in the text color. Each cell is a whole number of screen pixels, 2px
 * scaled with --ui-scale and rounded (3px from Size 130%), so every cell is
 * the same size and the edges stay sharp; a size that isn't a whole number
 * of cells would draw them unevenly. Its size-* class keeps Button's
 * default svg size off it.
 */
function PixelIcon({
  className,
  icon,
  style,
  ...props
}: PixelIconProps & { icon: PixelIconData }) {
  return (
    <svg
      aria-hidden="true"
      className={cn(
        "size-(--pixel-icon-size) shrink-0 [--pixel-icon-cell:2px] [--pixel-icon-size:calc(var(--pixel-icon-cell)*var(--pixel-icon-cells))] supports-[width:round(1px,1px)]:[--pixel-icon-cell:max(1px,round(calc(2px*var(--ui-scale,1)),1px))]",
        className
      )}
      shapeRendering="crispEdges"
      style={{ "--pixel-icon-cells": icon.cells, ...style } as CSSProperties}
      viewBox={`0 0 ${icon.cells} ${icon.cells}`}
      {...props}
    >
      <path d={icon.path} fill="currentColor" />
    </svg>
  );
}

export function GitHubPixelIcon(props: PixelIconProps) {
  return <PixelIcon icon={GITHUB} {...props} />;
}

export function XPixelIcon(props: PixelIconProps) {
  return <PixelIcon icon={X} {...props} />;
}

export function SettingsPixelIcon(props: PixelIconProps) {
  return <PixelIcon icon={SETTINGS} {...props} />;
}

export function SunPixelIcon(props: PixelIconProps) {
  return <PixelIcon icon={SUN} {...props} />;
}

export function MoonPixelIcon(props: PixelIconProps) {
  return <PixelIcon icon={MOON} {...props} />;
}

export function CopyPixelIcon(props: PixelIconProps) {
  return <PixelIcon icon={COPY} {...props} />;
}

export function CheckPixelIcon(props: PixelIconProps) {
  return <PixelIcon icon={CHECK} {...props} />;
}
