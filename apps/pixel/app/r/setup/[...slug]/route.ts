import { findFont, fontUrl } from "@/lib/pixel-font";
import { pixelStyleUrl, textureUrl } from "@/lib/pixel-style";
import { DEFAULT_PIXEL_SETTINGS } from "@/lib/pixel-type";
import { SITE_URL } from "@/lib/site";
import template from "@/public/r/themes/default.json";
import {
  buildShadcnTheme,
  parseShadcnThemeSlug,
  shadcnThemeTitle,
} from "@/registry/shadcn-theme";
import { THEMES, type ThemeCssVars } from "@/registry/themes";
import { UI_SCALE_THEME_VARS } from "@/registry/ui-scale";

// A theme set up like the docs (lib/setup-item.ts), built on request:
// /r/setup/<slug>.json for a /theme preset, /r/setup/shadcn/<config>.json
// for the shadcn/ui tab's options. The theme item (a built one is the
// template: schema, type and the pixel utilities) with the look the docs
// start with: DEFAULT_PIXEL_SETTINGS' pixel style, font, texture and Size.
const JSON_EXTENSION = /\.json$/;

const { font, texture, type, corner, pixelSize, shadow, size } =
  DEFAULT_PIXEL_SETTINGS;

// The ui-scale item's variables, set here rather than through a dependency
// on it, whose `--ui-scale: 1` would then depend on the CLI's merge order.
const ZOOM_CSS = {
  "@layer base": {
    ":root": { "--ui-scale": String(size / 100) },
    // As on the site, a phone draws at 100%.
    "@media (width < 40rem)": { ":root": { "--ui-scale": "1" } },
  },
};

function setupItem(slug: string, title: string, cssVars: ThemeCssVars) {
  return {
    $schema: template.$schema,
    name: `setup-${slug.replace("/", "-")}`,
    type: "registry:style",
    title: `${title}, set up like the docs`,
    description: `The ${title} theme with the look the pixel/cnlibs docs start with: Fine checker pixels with Speck corners at 5px, the Cloude font and ${size}% size (100% on a phone), plus Button.`,
    registryDependencies: [
      `${SITE_URL}/r/button.json`,
      fontUrl(findFont(font)),
      pixelStyleUrl({ type, corner, pixelSize, shadow }),
      textureUrl(texture, type),
    ],
    docs: `pixel/cnlibs is set up like the docs: the theme, the pixel utilities and style, the Cloude font, ${size}% size (--ui-scale) and Button. Add more components with: npx shadcn@latest add ${SITE_URL}/r/<name>.json (every one is listed at ${SITE_URL}/docs/components).`,
    cssVars: {
      ...cssVars,
      theme: { ...cssVars.theme, ...UI_SCALE_THEME_VARS },
    },
    css: { ...template.css, ...ZOOM_CSS },
  };
}

function notFound(path: string) {
  return Response.json(
    {
      error: `Unknown theme "${path}": expected /r/setup/<slug>.json (a theme at /theme) or /r/setup/shadcn/{base}-{theme}-{chart}.json.`,
    },
    { status: 404 }
  );
}

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ slug: string[] }> }
) {
  const parts = (await params).slug;
  const path = parts.join("/").replace(JSON_EXTENSION, "");
  if (parts.length === 2 && parts[0] === "shadcn") {
    const config = parseShadcnThemeSlug(path.slice("shadcn/".length));
    if (!config) {
      return notFound(path);
    }
    return Response.json(
      setupItem(
        path,
        `shadcn/ui ${shadcnThemeTitle(config)}`,
        buildShadcnTheme(config)
      )
    );
  }
  const theme = parts.length === 1 && THEMES.find((t) => t.slug === path);
  if (!theme) {
    return notFound(path);
  }
  return Response.json(setupItem(path, theme.title, theme.cssVars));
}
