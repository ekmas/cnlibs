"use client";

import { useEffect, useMemo, useRef } from "react";
import { SettingsPixelIcon } from "@/components/pixel-icons";
import { PixelStyleInstall } from "@/components/pixel-style-install";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import {
  BASE_FONT,
  FONTS,
  findFont,
  fontFamily,
  fontFileUrl,
  isFont,
} from "@/lib/pixel-font";
import { setPixelSettings, usePixelSettings } from "@/lib/pixel-settings";
import {
  isTexture,
  TEXTURES,
  type Texture,
  textureCss,
  textureMask,
} from "@/lib/pixel-texture";
import {
  CORNER_SHAPES,
  type CornerShape,
  DEFAULT_PIXEL_SETTINGS,
  isCornerShape,
  isPixelType,
  isShadow,
  maxPixelSize,
  PIXEL_SIZE,
  PIXEL_TYPES,
  type PixelType,
  pixelTypeCss,
  pixelTypeIcon,
  pixelTypeShape,
  SHADOWS,
  type Shadow,
  UI_SIZE,
} from "@/lib/pixel-type";
import {
  PIXEL_STYLE_ID,
  SAVED_PIXEL_STYLE_ID,
  savePixelLook,
} from "@/lib/saved-look";
import { useHydrated } from "@/lib/use-hydrated";
import { cn } from "@/lib/utils";

/**
 * Applies the saved pixel settings to the whole app. Rendered once in the
 * root layout; the server and the hydrating render use the defaults, and
 * the saved settings follow right after. Until then the early script in the
 * root layout shows the CSS cached from the last visit (lib/saved-look.ts),
 * so the page never paints in the defaults first.
 */
export function PixelSettingsStyle() {
  const [settings] = usePixelSettings();
  const hydrated = useHydrated();
  const styleRef = useRef<HTMLStyleElement>(null);
  const css = useMemo(
    () => pixelTypeCss(settings) + textureCss(settings.texture, settings.type),
    [settings]
  );

  // With the saved settings rendered here, the early copy goes and this
  // style's sheet is on again (the early script turns it off), and the CSS
  // is cached for the next page load.
  useEffect(() => {
    if (!hydrated) {
      return;
    }
    document.getElementById(SAVED_PIXEL_STYLE_ID)?.remove();
    const sheet = styleRef.current?.sheet;
    if (sheet) {
      sheet.disabled = false;
    }
    const font = findFont(settings.font);
    savePixelLook({
      css,
      fonts:
        font.id === BASE_FONT
          ? []
          : (font.files ?? []).map(({ file }) => fontFileUrl(font, file)),
    });
  }, [hydrated, css, settings.font]);

  return (
    <style id={PIXEL_STYLE_ID} ref={styleRef}>
      {css}
    </style>
  );
}

// A swatch draws each texture pixel 2px, so a tile's pattern shows at a
// glance, or 1px for a tile too big to show whole that way (16px swatch);
// "None" is an empty frame.
const SWATCH_SIZE = 16;
const swatchPixel = (tileSize: number) => (tileSize * 2 > SWATCH_SIZE ? 1 : 2);

/** A texture's pattern in a small square, for its menu item. */
function TextureSwatch({ texture }: { texture: Texture }) {
  const mask = textureMask(texture);
  return (
    <span
      aria-hidden
      className="relative size-4 shrink-0 overflow-hidden outline outline-1 outline-current/30 -outline-offset-1"
    >
      {mask ? (
        <span
          className="absolute inset-0 bg-current"
          style={{
            maskImage: mask.image,
            maskRepeat: "repeat",
            maskSize: `${mask.width * swatchPixel(mask.width)}px ${mask.height * swatchPixel(mask.width)}px`,
          }}
        />
      ) : null}
    </span>
  );
}

/** A corner of the shape in the given pixel type: faint face, solid border. */
export function PixelIcon({
  type,
  corner,
}: {
  type: PixelType;
  corner: CornerShape;
}) {
  const { face, line } = pixelTypeIcon(type, corner);
  return (
    <span aria-hidden className="relative size-4 shrink-0">
      <span
        className={`${MASK_LAYER_CLASS} bg-current opacity-20`}
        style={{ maskImage: face }}
      />
      <span
        className={`${MASK_LAYER_CLASS} bg-current`}
        style={{ maskImage: line }}
      />
    </span>
  );
}

const MASK_LAYER_CLASS =
  "absolute inset-0 [mask-repeat:no-repeat] [mask-size:100%_100%]";

/**
 * How the settings look: a small button's outline magnified on its pixel
 * grid, and real components, which take the settings like every other
 * component on the site.
 */
function PixelPreview({
  type,
  corner,
  shadow,
}: {
  type: PixelType;
  corner: CornerShape;
  shadow: Shadow;
}) {
  const {
    face,
    line,
    shadow: cast,
    size,
  } = pixelTypeShape(type, corner, shadow);
  // One grid line per pixel, drawn over the shape.
  const gridStyle = {
    backgroundImage:
      "linear-gradient(to right, currentColor 1px, transparent 1px), linear-gradient(to bottom, currentColor 1px, transparent 1px)",
    backgroundSize: `calc(100% / ${size}) calc(100% / ${size})`,
  };

  return (
    <div className="flex items-center gap-6">
      <figure className="relative size-36 shrink-0">
        {cast ? (
          <span
            aria-hidden
            className={`${MASK_LAYER_CLASS} bg-foreground opacity-50`}
            style={{ maskImage: cast }}
          />
        ) : null}
        <span
          aria-hidden
          className={`${MASK_LAYER_CLASS} bg-foreground opacity-15`}
          style={{ maskImage: face }}
        />
        <span
          aria-hidden
          className={`${MASK_LAYER_CLASS} bg-foreground`}
          style={{ maskImage: line }}
        />
        <span
          aria-hidden
          className="absolute inset-0 text-foreground/20"
          style={gridStyle}
        />
        <figcaption className="sr-only">
          A button outline in the chosen pixels, magnified
        </figcaption>
      </figure>
      {/* Samples only, so they're inert: not focusable or clickable. */}
      <div className="flex min-w-0 flex-1 flex-col gap-2" inert>
        <Button size="sm">Button</Button>
        <Button size="sm" variant="outline">
          Outline
        </Button>
        <Input aria-label="Sample input" placeholder="Input" />
      </div>
    </div>
  );
}

const typeItems = PIXEL_TYPES.map(({ id, name }) => ({
  label: name,
  value: id,
}));
const cornerItems = CORNER_SHAPES.map(({ id, name }) => ({
  label: name,
  value: id,
}));
const shadowItems = SHADOWS.map(({ id, name }) => ({
  label: name,
  value: id,
}));
const fontItems = FONTS.map(({ id, name }) => ({
  label: name,
  value: id,
}));
const textureItems = TEXTURES.map(({ id, name }) => ({
  label: name,
  value: id,
}));

// Module-level, since the store's setter is too: stable across renders.
const firstValue = (value: number | readonly number[]) =>
  typeof value === "number" ? value : (value[0] ?? 0);

function savePixelSize(value: number | readonly number[]) {
  setPixelSettings({ pixelSize: firstValue(value) });
}

function saveSize(value: number | readonly number[]) {
  setPixelSettings({ size: firstValue(value) });
}

function saveType(value: unknown) {
  if (isPixelType(value)) {
    setPixelSettings({ type: value });
  }
}

function saveCorner(value: unknown) {
  if (isCornerShape(value)) {
    setPixelSettings({ corner: value });
  }
}

function saveShadow(value: unknown) {
  if (isShadow(value)) {
    setPixelSettings({ shadow: value });
  }
}

function saveFont(value: unknown) {
  if (isFont(value)) {
    setPixelSettings({ font: value });
  }
}

function saveTexture(value: unknown) {
  if (isTexture(value)) {
    setPixelSettings({ texture: value });
  }
}

function resetSettings() {
  setPixelSettings(DEFAULT_PIXEL_SETTINGS);
}

/** The docs header's control for the site-wide pixel settings. */
export function PixelSettingsMenu({ className }: { className?: string }) {
  const [settings] = usePixelSettings();
  const { type, pixelSize, corner, shadow, size, font, texture } = settings;

  return (
    <Dialog>
      <DialogTrigger
        render={
          // The header's last button, filled (the default variant): a square
          // gear where the header is narrow, with its "Customize" label before
          // it from 38em of the header (@container/header), like the
          // search's.
          <Button
            className={cn(
              "@min-[38em]/header:w-auto @min-[38em]/header:gap-1.5 @min-[38em]/header:px-4",
              className
            )}
            size="icon"
          >
            <span className="sr-only @min-[38em]/header:not-sr-only">
              Customize
            </span>
            <SettingsPixelIcon data-icon="inline-end" />
          </Button>
        }
      />
      <DialogContent className="max-h-[calc(100dvh-2rem)] grid-rows-[auto_minmax(0,1fr)_auto] sm:max-w-xl">
        <DialogHeader>
          <DialogTitle>Pixel settings</DialogTitle>
          <DialogDescription>
            Applies to every component on the site. Saved in this browser.
          </DialogDescription>
        </DialogHeader>

        {/* The dialog never scrolls (its pixel frame would scroll away with
            the content): it's capped to the screen, and this body scrolls,
            reaching to just inside the frame so its scrollbar sits in the
            padding, not on the frame. It never scrolls sideways: a long line
            scrolls in its own code block. */}
        <div className="code-scrollbar -mx-4 flex min-h-0 flex-col gap-6 overflow-y-auto overflow-x-hidden px-4">
          <PixelPreview corner={corner} shadow={shadow} type={type} />

          <div className="grid gap-x-6 gap-y-5 sm:grid-cols-2">
            <div className="flex flex-col gap-2">
              <div className="flex items-center justify-between">
                <Label id="ui-size-label">Size</Label>
                <span className="text-muted-foreground text-sm tabular-nums">
                  {size}%
                </span>
              </div>
              <Slider
                aria-labelledby="ui-size-label"
                max={UI_SIZE.max}
                min={UI_SIZE.min}
                onValueChange={saveSize}
                step={UI_SIZE.step}
                value={[size]}
              />
            </div>

            <div className="flex flex-col gap-2">
              <div className="flex items-center justify-between">
                <Label id="pixel-size-label">Pixel size</Label>
                <span className="text-muted-foreground text-sm tabular-nums">
                  {pixelSize}px
                </span>
              </div>
              <Slider
                aria-labelledby="pixel-size-label"
                max={maxPixelSize(corner)}
                min={PIXEL_SIZE.min}
                onValueChange={savePixelSize}
                step={1}
                value={[pixelSize]}
              />
            </div>

            <div className="flex flex-col gap-2">
              <Label id="pixel-font-label">Font</Label>
              <Select items={fontItems} onValueChange={saveFont} value={font}>
                <SelectTrigger
                  aria-labelledby="pixel-font-label"
                  className="w-full"
                >
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {FONTS.map((entry) => (
                    <SelectItem
                      key={entry.id}
                      style={{ fontFamily: fontFamily(entry) }}
                      value={entry.id}
                    >
                      {entry.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="flex flex-col gap-2">
              <Label id="pixel-type-label">Pixel type</Label>
              <Select items={typeItems} onValueChange={saveType} value={type}>
                <SelectTrigger
                  aria-labelledby="pixel-type-label"
                  className="w-full"
                >
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {PIXEL_TYPES.map(({ id, name }) => (
                    <SelectItem key={id} value={id}>
                      <PixelIcon corner={corner} type={id} />
                      {name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="flex flex-col gap-2">
              <Label id="pixel-corner-label">Corner shape</Label>
              <Select
                items={cornerItems}
                onValueChange={saveCorner}
                value={corner}
              >
                <SelectTrigger
                  aria-labelledby="pixel-corner-label"
                  className="w-full"
                >
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {CORNER_SHAPES.map(({ id, name }) => (
                    <SelectItem key={id} value={id}>
                      <PixelIcon corner={id} type={type} />
                      {name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="flex flex-col gap-2">
              <Label id="pixel-shadow-label">Shadow</Label>
              <Select
                items={shadowItems}
                onValueChange={saveShadow}
                value={shadow}
              >
                <SelectTrigger
                  aria-labelledby="pixel-shadow-label"
                  className="w-full"
                >
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {SHADOWS.map(({ id, name }) => (
                    <SelectItem key={id} value={id}>
                      {name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="flex flex-col gap-2">
              <Label id="pixel-texture-label">Texture</Label>
              <Select
                items={textureItems}
                onValueChange={saveTexture}
                value={texture}
              >
                <SelectTrigger
                  aria-labelledby="pixel-texture-label"
                  className="w-full"
                >
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {TEXTURES.map(({ id, name }) => (
                    <SelectItem key={id} value={id}>
                      <TextureSwatch texture={id} />
                      {name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* The picked look as a registry item for an app (Pixel styles in
            the docs). */}
          <section className="flex flex-col gap-2">
            <h3 className="font-medium text-sm">Use this look in your app</h3>
            <PixelStyleInstall compact />
          </section>
        </div>

        <DialogFooter>
          <Button onClick={resetSettings} variant="outline">
            Reset to defaults
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
