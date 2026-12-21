// Textures: pixel patterns behind the docs' main section, picked in Pixel
// settings. Each is one tile of pixels, "#" on and "." off, repeated over the
// section at the picked pixel size, in the foreground colour at `opacity`
// percent (sparse patterns stronger, dense ones fainter, so each reads about
// as quiet as the others: roughly 4 / sqrt(share of pixels on)). Sprites sit
// inside their tile's margins; lines that cross a tile's edge (waves, maze)
// continue on the opposite edge, so the tiles join.
import { type PixelType, pixelMarks } from "@/lib/pixel-type";

export const TEXTURES = [
  { id: "none", name: "None", opacity: 0, tile: [] },
  {
    id: "dots",
    name: "Dots",
    opacity: 16,
    tile: ["#...", "....", "....", "...."],
  },
  {
    id: "grid",
    name: "Grid",
    opacity: 8,
    tile: [
      "########",
      "#.......",
      "#.......",
      "#.......",
      "#.......",
      "#.......",
      "#.......",
      "#.......",
    ],
  },
  // Two pixels a cell, so it reads as a dither, not a grey wash.
  {
    id: "dither",
    name: "Dither",
    opacity: 5,
    tile: ["##..", "##..", "..##", "..##"],
  },
  {
    id: "checker",
    name: "Checker",
    opacity: 4,
    tile: [
      "####....",
      "####....",
      "####....",
      "####....",
      "....####",
      "....####",
      "....####",
      "....####",
    ],
  },
  {
    id: "diagonal",
    name: "Diagonal",
    opacity: 9,
    tile: ["#.....", ".#....", "..#...", "...#..", "....#.", ".....#"],
  },
  { id: "scanlines", name: "Scanlines", opacity: 7, tile: ["#", ".", "."] },
  {
    id: "crosses",
    name: "Crosses",
    opacity: 11,
    tile: [
      "........",
      ".#......",
      "###.....",
      ".#......",
      "........",
      ".....#..",
      "....###.",
      ".....#..",
    ],
  },
  {
    id: "bricks",
    name: "Bricks",
    opacity: 8,
    tile: [
      "########",
      "#.......",
      "#.......",
      "#.......",
      "########",
      "....#...",
      "....#...",
      "....#...",
    ],
  },
  {
    id: "zigzag",
    name: "Zigzag",
    opacity: 9,
    tile: [
      "...##...",
      "..#..#..",
      ".#....#.",
      "#......#",
      "........",
      "........",
    ],
  },
  {
    id: "stars",
    name: "Stars",
    opacity: 16,
    tile: [
      "................",
      "..........#.....",
      "................",
      "..#.............",
      "................",
      "............#...",
      "...........###..",
      "............#...",
      "......#.........",
      "................",
      "...#............",
      "..###......#....",
      "...#............",
      "................",
      ".........#......",
      "................",
    ],
  },
  {
    id: "hearts",
    name: "Hearts",
    opacity: 8,
    tile: [
      "................",
      "..##.##.........",
      ".#######........",
      ".#######........",
      "..#####.........",
      "...###..........",
      "....#...........",
      "................",
      "..........##.##.",
      ".........#######",
      ".........#######",
      "..........#####.",
      "...........###..",
      "............#...",
    ],
  },
  {
    id: "waves",
    name: "Waves",
    opacity: 9,
    tile: [
      "###...........##",
      "...#.........#..",
      "....##.....##...",
      "......#####.....",
      "................",
      "................",
      "................",
      "###...........##",
      "...#.........#..",
      "....##.....##...",
      "......#####.....",
      "................",
      "................",
      "................",
    ],
  },
  {
    id: "argyle",
    name: "Argyle",
    opacity: 8,
    tile: [
      "#...#...",
      ".#.....#",
      "..#...#.",
      "...#.#..",
      "#...#...",
      "...#.#..",
      "..#...#.",
      ".#.....#",
    ],
  },
  {
    id: "weave",
    name: "Weave",
    opacity: 6,
    tile: [
      "#####.#.",
      "....#.#.",
      "#####.#.",
      "....#.#.",
      "#.#.####",
      "#.#.....",
      "#.#.####",
      "#.#.....",
    ],
  },
  {
    id: "flowers",
    name: "Flowers",
    opacity: 11,
    tile: [
      "................",
      "..#.#.#.........",
      "..#####.........",
      "..#####.........",
      "...###..........",
      "....#...........",
      "..#.#...........",
      "...##...........",
      "....#...........",
      "...........#.#..",
      "..........##.##.",
      "............#...",
      "..........##.##.",
      "...........#.#..",
      "................",
      "................",
    ],
  },
  {
    id: "rain",
    name: "Rain",
    opacity: 14,
    tile: [
      ".#..#...........",
      ".#..............",
      "..#.............",
      "..#......#......",
      ".........#......",
      "..........#.....",
      "..........#.....",
      ".....#..........",
      ".....#..........",
      "......#.........",
      "......#......#..",
      ".............#..",
      "..............#.",
      "...#..........#.",
      "...#............",
      "....#...........",
    ],
  },
  {
    id: "snowflakes",
    name: "Snowflakes",
    opacity: 13,
    tile: [
      "................",
      "................",
      "..#.#.#.........",
      "...###......#...",
      "..##.##.........",
      "...###..........",
      "..#.#.#.........",
      "................",
      "................",
      "................",
      "...........#....",
      "..........#.#...",
      ".....#.....#....",
      "................",
      "..............#.",
      "................",
    ],
  },
  {
    id: "maze",
    name: "Maze",
    opacity: 8,
    tile: [
      "#......##......##...#...",
      ".#....#..#....#..#...#..",
      "..#..#....#..#....#...#.",
      "...##......##......#...#",
      "#......##......#...##...",
      ".#....#..#....#...#..#..",
      "..#..#....#..#...#....#.",
      "...##......##...#......#",
      "#......##...#......#...#",
      ".#....#..#...#....#...#.",
      "..#..#....#...#..#...#..",
      "...##......#...##...#...",
      "#......##...#......##...",
      ".#....#..#...#....#..#..",
      "..#..#....#...#..#....#.",
      "...##......#...##......#",
      "#...#...#......#...#...#",
      ".#...#...#....#...#...#.",
      "..#...#...#..#...#...#..",
      "...#...#...##...#...#...",
      "#......#...##......##...",
      ".#....#...#..#....#..#..",
      "..#..#...#....#..#....#.",
      "...##...#......##......#",
    ],
  },
  {
    id: "plaid",
    name: "Plaid",
    opacity: 7,
    tile: [
      "###.#.###.#.",
      "####.#.#.#.#",
      "###.#.###.#.",
      ".#..........",
      "#.#....#....",
      ".#..........",
      "#.#....#....",
      "###.#.#.#.#.",
      "#.#....#....",
      ".#..........",
      "#.#....#....",
      ".#..........",
    ],
  },
  {
    id: "herringbone",
    name: "Herringbone",
    opacity: 8,
    tile: [
      "#....#..",
      ".#..#...",
      "..#....#",
      "...#..#.",
      "#....#..",
      ".#..#...",
      "..#....#",
      "...#..#.",
    ],
  },
  {
    id: "static",
    name: "Static",
    opacity: 11,
    tile: [
      ".#..#........#...........#.....#",
      "...............##...............",
      ".##.......#.....#..............#",
      "#....#...##...#...........#.....",
      "#......#.........#..............",
      ".#...#....#......#.#.#..........",
      "..##........#..#.......##......#",
      "...............#.....#..........",
      "............#........#......##..",
      "..........#.....................",
      ".#........#.....#...............",
      "..##..#.................#.......",
      "..#.#...................#......#",
      "..................#......#...#..",
      ".#...#.#.........#..........#...",
      "........#.....#..#.....#......#.",
      "....#...#...#............#....#.",
      "........#..............#.....#..",
      ".......#...#...........#...#....",
      "...............#......#..#.....#",
      "..........#...#.#..........##...",
      "#......#..#.....#.#.............",
      "...........................#.##.",
      "#..........#.###........#.......",
      ".#..#...........#.............#.",
      "............#...................",
      "..........#...#.......##.....#..",
      "#...#........#.#.........#......",
      "....#...........#...............",
      "...#.#.#.........#.............#",
      ".................#.......#......",
      ".............#.#...#.....#......",
    ],
  },
] as const satisfies readonly {
  id: string;
  name: string;
  opacity: number;
  tile: readonly string[];
}[];

export type Texture = (typeof TEXTURES)[number]["id"];

export function isTexture(value: unknown): value is Texture {
  return TEXTURES.some((texture) => texture.id === value);
}

function findTexture(id: Texture) {
  return TEXTURES.find((texture) => texture.id === id) ?? TEXTURES[0];
}

/**
 * The tile as an SVG mask, one unit per pixel, each pixel drawn in the pixel
 * type's mark (pixelMarks), so a texture takes the look of the components'
 * pixels: solid squares for Regular, stitches for Cross-stitch, and so on.
 * Regular's squares render crisp; the other marks split a pixel into thirds
 * and halves, which crispEdges would snap unevenly.
 */
export function textureMask(
  id: Texture,
  type: PixelType = "regular"
): {
  image: string;
  width: number;
  height: number;
} | null {
  const { tile } = findTexture(id);
  if (tile.length === 0) {
    return null;
  }
  const width = tile[0]?.length ?? 0;
  const height = tile.length;
  const pixels: [number, number][] = [];
  for (const [y, row] of tile.entries()) {
    for (const [x, cell] of [...row].entries()) {
      if (cell === "#") {
        pixels.push([x, y]);
      }
    }
  }
  const rendering = type === "regular" ? ' shape-rendering="crispEdges"' : "";
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}"${rendering}>${pixelMarks(type, width, height, pixels)}</svg>`;
  return {
    image: `url("data:image/svg+xml,${encodeURIComponent(svg)}")`,
    width,
    height,
  };
}

// How strongly the site draws a texture, in percent of its own tuned
// opacity (100% would be as designed): a little quieter, and every texture
// alike, so they stay balanced.
const SITE_TEXTURE_STRENGTH = 75;

// How much of a pixel each type's mark covers. A marked texture shows less
// ink than solid squares, so its opacity rises by 1 / sqrt(ink) to read about
// as strongly as Regular.
const MARK_INK: Record<PixelType, number> = {
  regular: 1,
  cross: 0.37,
  checker: 0.5,
  fine: 5 / 9,
  plus: 5 / 9,
  corners: 4 / 9,
  pillars: 0.7,
  pinwheel: 0.5,
};

// The texture pixel is the picked pixel size (--px-size-override, which Pixel
// settings put on every element), so the pattern sits on the same grid as the
// components' pixels.
const TEXTURE_PX = "var(--px-size-override, 4px)";

// The texture's tuned opacity, raised for a marked pixel type so it reads
// about as strongly as solid squares, at `strength` percent, capped at 100.
function textureOpacity(id: Texture, type: PixelType, strength: number) {
  return Math.min(
    100,
    Math.round(
      ((findTexture(id).opacity / Math.sqrt(MARK_INK[type])) * strength) / 100
    )
  );
}

/**
 * The CSS for the pages' texture layer ([data-slot=page-texture]: the docs'
 * main panel, PagePanel on the landing, theme and charts pages), its pixels
 * in the picked pixel type, at the site's strength (SITE_TEXTURE_STRENGTH).
 */
export function textureCss(id: Texture, type: PixelType = "regular"): string {
  const mask = textureMask(id, type);
  if (!mask) {
    return "";
  }
  const opacity = textureOpacity(id, type, SITE_TEXTURE_STRENGTH);
  return `[data-slot="page-texture"]{background-color:color-mix(in oklab,var(--foreground) ${opacity}%,transparent);mask-image:${mask.image};mask-repeat:repeat;mask-size:calc(${mask.width} * ${TEXTURE_PX}) calc(${mask.height} * ${TEXTURE_PX})}`;
}

/**
 * The texture as an app's utility, `px-texture-{id}`, for the registry's
 * texture items (app/r/textures): the same paint as the docs' layer, for an
 * empty layer element behind content. Its color, opacity and pixel size
 * default to the foreground, the tuned opacity and the pixel style's pixel
 * (4px without one), and each can be set: --px-texture-color,
 * --px-texture-opacity, --px-texture-size.
 */
export function textureUtilityCss(id: Texture, type: PixelType): string {
  const mask = textureMask(id, type);
  if (!mask) {
    return "";
  }
  const opacity = textureOpacity(id, type, 100);
  const pixel = "var(--px-texture-size,var(--px-size-override,4px))";
  return `@utility px-texture-${id}{background-color:color-mix(in oklab,var(--px-texture-color,var(--foreground)) var(--px-texture-opacity,${opacity}%),transparent);mask-image:${mask.image};mask-repeat:repeat;mask-size:calc(${mask.width} * ${pixel}) calc(${mask.height} * ${pixel})}`;
}
