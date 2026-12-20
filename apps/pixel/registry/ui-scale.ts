// The optional `ui-scale` registry item: one variable, --ui-scale, that sizes
// every component. Tailwind's spacing and text sizes become multiples of it,
// and the pixel utilities multiply --pixel-size by it (rounded to whole
// pixels, so edges stay crisp). Without the item, var(--ui-scale, 1) falls
// back to 1 and nothing changes.
//
// The tokens go in @theme inline, so each utility reads --ui-scale where
// it's used: set it on :root to scale everything, or on any element to
// scale just that part of the page. Components write spacing in arbitrary
// values as --spacing(n), never var(--spacing), so those are inlined too.
//
// The spacing step also adds --px-corner-room: a pixel style sets it on
// components drawn with a bigger pixel than their own (CORNER_ROOM in
// lib/pixel-type.ts), so their padding clears the deeper corners. Without
// the item that rule raises --spacing instead, which inlined utilities
// don't read.
//
// Read by scripts/generate-registry.mjs (public/r/ui-scale.json) and the
// Styling docs page.

export const UI_SCALE_DEFAULT = "1";

const scaled = (rem: number) => `calc(${rem}rem * var(--ui-scale, 1))`;

// Tailwind v4's defaults, so a scale of 1 renders exactly as before.
// Line heights are ratios (calc(1.25 / 0.875)), so they follow on their own.
const TEXT_SIZES_REM = {
  xs: 0.75,
  sm: 0.875,
  base: 1,
  lg: 1.125,
  xl: 1.25,
  "2xl": 1.5,
  "3xl": 1.875,
  "4xl": 2.25,
};

export const UI_SCALE_THEME_VARS: Record<string, string> = {
  spacing: "calc(0.25rem * var(--ui-scale, 1) + var(--px-corner-room, 0px))",
  ...Object.fromEntries(
    Object.entries(TEXT_SIZES_REM).map(([name, rem]) => [
      `text-${name}`,
      scaled(rem),
    ])
  ),
};

export const UI_SCALE_ITEM = {
  name: "ui-scale",
  type: "registry:style",
  title: "UI scale",
  description:
    "Optional: a --ui-scale variable that sizes every component. Spacing, text and pixel corners grow with it; set it to 1.25 for 25% bigger.",
  cssVars: { theme: UI_SCALE_THEME_VARS },
  // A plain rule, not cssVars.light: shadcn mirrors light vars into
  // @theme inline, which would make --ui-scale reference itself.
  css: {
    "@layer base": { ":root": { "--ui-scale": UI_SCALE_DEFAULT } },
  },
};
