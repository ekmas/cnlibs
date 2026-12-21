// The pixel fonts: the site's Font setting (Customize) and the font items
// people install in their own app (/r/fonts/{id}.json, app/r/fonts; listed
// on /docs/fonts). Geist Pixel, the default, comes from next/font in the
// root layout. Every other font is a file in public/fonts/{id}/ (a WOFF2,
// or the original TTF where the author's terms forbid changing it) with its
// license, declared by fontFaceCss(): the site renders those rules
// (FontFaces in the root layout) and a font item adds the same rule to an
// app's stylesheet, its files served from this site.
import { SITE_URL } from "@/lib/site";

interface PixelFontFile {
  /** The font file in public/fonts/{id}/: a WOFF2, or a TTF. */
  file: string;
  weight: number;
}

interface PixelFontSpec {
  author: string;
  /**
   * Where its letters' ink starts in their box (--font-bearing, 0.0625em
   * for Geist Pixel), which leading spinners line up with.
   */
  bearing?: string;
  capCenter?: number;
  /** The font's own files, one per weight; none for Geist Pixel. */
  files?: readonly PixelFontFile[];
  id: string;
  /**
   * Installable from this site (/r/fonts/{id}.json, downloads on
   * /docs/fonts). False for Geist Pixel, which comes from Google Fonts, and
   * where the author's terms don't let the font be passed on.
   */
  install: boolean;
  license: string;
  /**
   * Files in public/fonts/{id}/ that go with the font: its license or the
   * author's terms, and anything they say must travel with it.
   */
  licenseFiles?: readonly string[];
  name: string;
  /** A line on the Fonts page: where to get it, or what its terms ask. */
  note?: string;
  // How the font is drawn, matched to Geist Pixel. size-adjust (percent)
  // scales it so its capitals stand about as tall as Geist Pixel's (0.722em).
  // capCenter (em, the font's own) is where the middle of its capitals sits
  // above the baseline: the font's line box becomes Geist Pixel's (LINE_BOX,
  // no line gap) with that middle centered, so capitals sit in the middle of
  // a button whatever the font.
  sizeAdjust?: number;
  /** Where the font comes from: its author's page or the font site. */
  source: string;
  /** Letter spacing on top of the font's own: --tracking-normal. */
  tracking?: string;
  /**
   * For fonts wider than Pixelbasel, which the header's breakpoints were
   * measured in: how much they grow (--font-width), the smallest factor that
   * leaves the header Pixelbasel's room (32px between the section links and
   * the buttons) at every width and Size, measured in the browser.
   */
  width?: number;
}

const FONT_LIST = [
  {
    id: "geist-pixel",
    name: "Geist Pixel",
    author: "Vercel",
    source: "https://fonts.google.com/specimen/Geist+Pixel",
    license: "SIL Open Font License 1.1",
    licenseFiles: ["OFL.txt"],
    // A lossless WOFF2 of the site's own GeistPixel.ttf (next/font/local in
    // app/layout.tsx), for the font item; the site keeps using next/font.
    files: [{ file: "geist-pixel.woff2", weight: 400 }],
    install: true,
    note: "The recommended font: pixel/cnlibs components are sized to it.",
  },
  {
    id: "pixelbasel",
    name: "Pixelbasel",
    author: "GGBotNet",
    source: "https://ggbot.net",
    license: "SIL Open Font License 1.1",
    licenseFiles: ["OFL.txt"],
    files: [{ file: "pixelbasel.woff2", weight: 400 }],
    install: true,
    sizeAdjust: 125,
    tracking: "1px",
    bearing: "0em",
  },
  {
    id: "cairopixel",
    name: "Cairopixel",
    author: "GGBotNet",
    source: "https://ggbot.itch.io/cairopixel-font",
    license: "SIL Open Font License 1.1",
    licenseFiles: ["OFL.txt"],
    files: [{ file: "cairopixel.woff2", weight: 400 }],
    install: true,
    // Small capitals (7 font pixels), so it's drawn much bigger.
    sizeAdjust: 165,
    capCenter: 0.2188,
    bearing: "0em",
    width: 1.08,
  },
  {
    id: "pixeloid",
    name: "Pixeloid",
    author: "GGBotNet",
    source: "https://www.1001fonts.com/pixeloid-font.html",
    license: "SIL Open Font License 1.1",
    licenseFiles: ["OFL.txt"],
    files: [
      { file: "pixeloid.woff2", weight: 400 },
      { file: "pixeloid-bold.woff2", weight: 700 },
    ],
    install: true,
    sizeAdjust: 92.5,
    capCenter: 0.3889,
    bearing: "0em",
    width: 1.02,
  },
  {
    id: "w95fa",
    name: "W95FA",
    author: "Arne Ekberg",
    source: "https://madebyarne.com",
    license: "SIL Open Font License 1.1",
    licenseFiles: ["OFL.txt"],
    files: [
      { file: "w95fa.woff2", weight: 400 },
      { file: "w95fa-bold.woff2", weight: 700 },
    ],
    install: true,
    sizeAdjust: 100,
    capCenter: 0.36,
    bearing: "0.05em",
  },
  {
    id: "pixel-times",
    name: "Pixel Times",
    author: "Vasily Draigo",
    source: "https://www.dafont.com/pixel-times.font",
    license: "Free",
    licenseFiles: ["CREDIT.txt"],
    files: [
      { file: "pixel-times.woff2", weight: 400 },
      { file: "pixel-times-bold.woff2", weight: 700 },
    ],
    install: true,
    note: "Free for any use, as its author lists it.",
    sizeAdjust: 90,
    capCenter: 0.4,
    bearing: "0em",
  },
  {
    id: "pixel-operator",
    name: "Pixel Operator",
    author: "Jayvee Enaguas",
    source: "https://www.dafont.com/pixel-operator.font",
    license: "CC0 1.0",
    licenseFiles: ["LICENSE.txt"],
    files: [{ file: "pixel-operator.woff2", weight: 400 }],
    install: true,
    sizeAdjust: 125,
    capCenter: 0.2813,
    bearing: "0.078em",
  },
  {
    id: "minecraftia",
    name: "Minecraftia",
    author: "Andrew Tyler",
    source: "https://www.dafont.com/minecraftia.font",
    license: "CC BY-SA",
    licenseFiles: ["LICENSE.txt"],
    files: [{ file: "minecraftia.woff2", weight: 400 }],
    install: true,
    note: "Credit Andrew Tyler wherever you use it, and share changes to it under the same license. Its letters are moved down onto the baseline; the original draws them above it.",
    sizeAdjust: 82.5,
    capCenter: 0.4375,
    bearing: "0em",
  },
  {
    id: "rainyhearts",
    name: "Rainyhearts",
    author: "Camellina",
    source: "https://www.dafont.com/rainyhearts.font",
    license: "Free",
    licenseFiles: ["CREDIT.txt"],
    files: [{ file: "rainyhearts.woff2", weight: 400 }],
    install: true,
    note: "Free for any use, as its author lists it.",
    sizeAdjust: 125,
    capCenter: 0.2813,
    bearing: "0.078em",
  },
  {
    id: "cloude",
    name: "Cloude",
    author: "Roberto Mocci",
    source: "https://www.dafont.com/cloude.font",
    license: "SIL Open Font License 1.1",
    licenseFiles: ["OFL.txt"],
    files: [{ file: "cloude.woff2", weight: 400 }],
    install: true,
    note: "This site's default font.",
    // Drawn small in its em (capitals a quarter of it), so it's scaled up a lot.
    sizeAdjust: 290,
    capCenter: 0.125,
    bearing: "0.091em",
    width: 1.04,
  },
  {
    id: "superhelio",
    name: "Superhelio",
    author: "Sven Stüber",
    source: "https://www.dafont.com/superhelio.font",
    license: "Freeware, all rights reserved",
    licenseFiles: ["README.txt"],
    // Its terms forbid changing the file, so this is the original TTF.
    files: [{ file: "SUPERHELRG.TTF", weight: 400 }],
    install: false,
    note: "Its author forbids changing the file or including it in font collections, so it's only on this site, in its original file. Get it from its author.",
    sizeAdjust: 102.5,
    capCenter: 0.35,
    bearing: "0em",
    width: 1.02,
  },
] as const satisfies readonly PixelFontSpec[];

export type Font = (typeof FONT_LIST)[number]["id"];

export type PixelFont = PixelFontSpec & { id: Font };

export const FONTS: readonly PixelFont[] = FONT_LIST;

export function isFont(value: unknown): value is Font {
  return FONTS.some((font) => font.id === value);
}

/**
 * The font app/globals.css draws the site in (--font-pixel). The Font
 * setting's default (DEFAULT_PIXEL_SETTINGS) is another one, which
 * pixelTypeCss sets over it, so the server renders it too.
 */
export const BASE_FONT: Font = "geist-pixel";

export const findFont = (id: Font): PixelFont =>
  FONTS.find((font) => font.id === id) ?? FONT_LIST[0];

// Geist Pixel's line box: its ascent and descent, 1.005em and 0.295em.
const LINE_BOX = 1.3;

const percent = (value: number) => `${Number(value.toFixed(2))}%`;

/** The URL of one of a font's files in public/fonts. */
export const fontFileUrl = (font: PixelFont, file: string, base = "") =>
  `${base}/fonts/${font.id}/${file}`;

const fontFormat = (file: string) =>
  file.toLowerCase().endsWith(".woff2") ? "woff2" : "truetype";

/**
 * The font's @font-face descriptors, one set per weight, with its files at
 * {base}/fonts/{id}/ (base "" for this site). The metric overrides are
 * scaled by size-adjust, as everything else in the font is, so they're
 * divided by it here.
 */
function fontFaces(font: PixelFont, base: string): Record<string, string>[] {
  const metrics: Record<string, string> = {};
  if (font.sizeAdjust !== undefined) {
    metrics["size-adjust"] = percent(font.sizeAdjust);
  }
  if (font.capCenter !== undefined) {
    const half = (LINE_BOX / 2 / (font.sizeAdjust ?? 100)) * 100;
    metrics["ascent-override"] = percent((half + font.capCenter) * 100);
    metrics["descent-override"] = percent((half - font.capCenter) * 100);
    metrics["line-gap-override"] = "0%";
  }
  return (font.files ?? []).map(({ file, weight }) => ({
    "font-family": `"${font.name}"`,
    src: `url("${fontFileUrl(font, file, base)}") format("${fontFormat(file)}")`,
    "font-weight": String(weight),
    "font-display": "swap",
    ...metrics,
  }));
}

export function fontFaceCss(font: PixelFont, base = ""): string {
  return fontFaces(font, base)
    .map(
      (face) =>
        `@font-face{${Object.entries(face)
          .map(([property, value]) => `${property}:${value}`)
          .join(";")}}`
    )
    .join("");
}

/**
 * The CSS font-family that draws the font. Geist Pixel (next/font, which
 * preloads it) stands in while a font loads, and for any letter it lacks.
 */
export const fontFamily = (font: PixelFont) =>
  font.files && font.id !== BASE_FONT
    ? `"${font.name}",var(--font-geist-pixel)`
    : "var(--font-geist-pixel)";

/** Every font's @font-face rules for this site; only a picked one loads.
 * The base font comes from next/font instead. */
export const SITE_FONT_FACES = FONTS.filter((font) => font.id !== BASE_FONT)
  .map((font) => fontFaceCss(font))
  .join("");

export const fontUrl = (font: PixelFont) =>
  `${SITE_URL}/r/fonts/${font.id}.json`;

const REGISTRY_ITEM_SCHEMA = "https://ui.shadcn.com/schema/registry-item.json";

/**
 * The font as a registry item: @font-face rules pointing at this site's
 * files, and the font as the app's sans and heading font.
 *
 * The shadcn CLI writes an "@font-face" key through its at-rule handling,
 * which turns declarations into nested rules. A key that doesn't start with
 * "@" is written as a plain rule with the key as its selector (what the CLI
 * does for @property), so each face's key starts with newlines: they keep a
 * font's two weights apart and leave a blank line before each rule.
 */
export function fontItem(font: PixelFont) {
  const family = `"${font.name}", ui-sans-serif, system-ui, sans-serif`;
  return {
    $schema: REGISTRY_ITEM_SCHEMA,
    name: `font-${font.id}`,
    type: "registry:style",
    title: `Font: ${font.name}`,
    description: `${font.name} by ${font.author} (${font.license}) as the app's sans and heading font, sized to match Geist Pixel. Its files are served from ${SITE_URL}.`,
    cssVars: { theme: { "font-heading": family, "font-sans": family } },
    css: Object.fromEntries(
      fontFaces(font, SITE_URL).map((face, index) => [
        `${"\n".repeat(index + 1)}@font-face`,
        face,
      ])
    ),
  };
}
