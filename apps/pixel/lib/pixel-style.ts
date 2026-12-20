// The looks Pixel settings picks, as registry items people install in their
// own app: a pixel style (pixel type, corner shape, pixel size, shadow) at
// /r/pixel-styles/{type}-{corner}-{size}-{shadow}.json, and a texture drawn
// in a pixel type's marks at /r/textures/{texture}-{type}.json. Both are
// built on request (app/r/pixel-styles, app/r/textures): there are too many
// combinations to pre-build. None of the option ids has a "-", so the
// slugs split back apart.
import { cssToObject } from "@/lib/css-object";
import {
  isTexture,
  TEXTURES,
  type Texture,
  textureUtilityCss,
} from "@/lib/pixel-texture";
import {
  CORNER_SHAPES,
  DEFAULT_PIXEL_SETTINGS,
  isCornerShape,
  isPixelType,
  isShadow,
  maxPixelSize,
  PIXEL_SIZE,
  PIXEL_TYPES,
  type PixelSettings,
  type PixelType,
  pixelStyleCss,
  SHADOWS,
} from "@/lib/pixel-type";
import { SITE_URL } from "@/lib/site";

export type PixelStyle = Pick<
  PixelSettings,
  "corner" | "pixelSize" | "shadow" | "type"
>;

const REGISTRY_ITEM_SCHEMA = "https://ui.shadcn.com/schema/registry-item.json";

const nameOf = (list: readonly { id: string; name: string }[], id: string) =>
  list.find((entry) => entry.id === id)?.name ?? id;

export function pixelStyleSlug({
  type,
  corner,
  pixelSize,
  shadow,
}: PixelStyle): string {
  return `${type}-${corner}-${pixelSize}-${shadow}`;
}

/** The style a slug names, or null if it isn't one Pixel settings allows. */
export function parsePixelStyleSlug(slug: string): PixelStyle | null {
  const [type, corner, size, shadow, ...rest] = slug.split("-");
  const pixelSize = Number(size);
  if (
    rest.length > 0 ||
    !isPixelType(type) ||
    !isCornerShape(corner) ||
    !isShadow(shadow) ||
    !Number.isInteger(pixelSize) ||
    pixelSize < PIXEL_SIZE.min ||
    pixelSize > maxPixelSize(corner)
  ) {
    return null;
  }
  return { corner, pixelSize, shadow, type };
}

/** "Cross-stitch, 3 steps, 4px, Ledge shadow" */
export function pixelStyleTitle({
  type,
  corner,
  pixelSize,
  shadow,
}: PixelStyle): string {
  const parts = [
    nameOf(PIXEL_TYPES, type),
    nameOf(CORNER_SHAPES, corner),
    `${pixelSize}px`,
  ];
  if (shadow !== "none") {
    parts.push(`${nameOf(SHADOWS, shadow)} shadow`);
  }
  return parts.join(", ");
}

export const pixelStyleUrl = (style: PixelStyle) =>
  `${SITE_URL}/r/pixel-styles/${pixelStyleSlug(style)}.json`;

/** The pixel style as a registry item: CSS only, for the app's stylesheet. */
export function pixelStyleItem(style: PixelStyle) {
  const slug = pixelStyleSlug(style);
  const title = pixelStyleTitle(style);
  return {
    $schema: REGISTRY_ITEM_SCHEMA,
    name: `pixel-style-${slug}`,
    type: "registry:style",
    title: `Pixel style: ${title}`,
    description: `Draws every pixel/cnlibs component in this look (${title}), as the site's Customize menu does. Needs the pixel utilities, which every pixel/cnlibs theme installs.`,
    css: cssToObject(pixelStyleCss({ ...DEFAULT_PIXEL_SETTINGS, ...style })),
  };
}

export const textureSlug = (texture: Texture, type: PixelType) =>
  `${texture}-${type}`;

/** The texture and pixel type a slug names, or null. */
export function parseTextureSlug(
  slug: string
): { texture: Texture; type: PixelType } | null {
  const [texture, type, ...rest] = slug.split("-");
  if (
    rest.length > 0 ||
    !isTexture(texture) ||
    texture === "none" ||
    !isPixelType(type)
  ) {
    return null;
  }
  return { texture, type };
}

export const textureUrl = (texture: Texture, type: PixelType) =>
  `${SITE_URL}/r/textures/${textureSlug(texture, type)}.json`;

/** The texture as a registry item: a `px-texture-{texture}` utility. */
export function textureItem(texture: Texture, type: PixelType) {
  const name = nameOf(TEXTURES, texture);
  const typeName = nameOf(PIXEL_TYPES, type);
  return {
    $schema: REGISTRY_ITEM_SCHEMA,
    name: `texture-${textureSlug(texture, type)}`,
    type: "registry:style",
    title: `Texture: ${name} (${typeName})`,
    description: `The ${name} texture in ${typeName} pixels, as the px-texture-${texture} utility: put it on an empty layer behind content.`,
    css: cssToObject(textureUtilityCss(texture, type)),
  };
}
