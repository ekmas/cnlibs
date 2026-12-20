"use client";

import { useSyncExternalStore } from "react";
import { isFont } from "@/lib/pixel-font";
import { isTexture } from "@/lib/pixel-texture";
import {
  DEFAULT_PIXEL_SETTINGS,
  isCornerShape,
  isPixelType,
  isShadow,
  PIXEL_SIZE,
  type PixelSettings,
  UI_SIZE,
  withinCorner,
} from "@/lib/pixel-type";

// Still named for the library's old name (8bit), so saved settings survive
// the rename.
const STORAGE_KEY = "8bit-pixel-settings";

const listeners = new Set<() => void>();
let cached: PixelSettings | null = null;

const inRange = (value: unknown, min: number, max: number) =>
  Number.isInteger(value) && Number(value) >= min && Number(value) <= max;

// Anything missing or invalid falls back to its default, so a stale or
// hand-edited entry never breaks the page.
function parse(raw: string | null): PixelSettings {
  let saved: Partial<Record<keyof PixelSettings, unknown>> = {};
  try {
    saved = JSON.parse(raw ?? "{}") ?? {};
  } catch {
    // Keep the defaults.
  }
  return withinCorner({
    type: isPixelType(saved.type) ? saved.type : DEFAULT_PIXEL_SETTINGS.type,
    // Sizes outside the offered range (like older saves' 0 for Auto) fall back.
    pixelSize: inRange(saved.pixelSize, PIXEL_SIZE.min, PIXEL_SIZE.max)
      ? Number(saved.pixelSize)
      : DEFAULT_PIXEL_SETTINGS.pixelSize,
    corner: isCornerShape(saved.corner)
      ? saved.corner
      : DEFAULT_PIXEL_SETTINGS.corner,
    shadow: isShadow(saved.shadow)
      ? saved.shadow
      : DEFAULT_PIXEL_SETTINGS.shadow,
    // Sizes off the slider's steps (older saves' 125) fall back too.
    size:
      inRange(saved.size, UI_SIZE.min, UI_SIZE.max) &&
      (Number(saved.size) - UI_SIZE.min) % UI_SIZE.step === 0
        ? Number(saved.size)
        : DEFAULT_PIXEL_SETTINGS.size,
    font: isFont(saved.font) ? saved.font : DEFAULT_PIXEL_SETTINGS.font,
    texture: isTexture(saved.texture)
      ? saved.texture
      : DEFAULT_PIXEL_SETTINGS.texture,
  });
}

function readStoredValue(): PixelSettings {
  try {
    return parse(window.localStorage.getItem(STORAGE_KEY));
  } catch {
    return DEFAULT_PIXEL_SETTINGS;
  }
}

function getSnapshot(): PixelSettings {
  cached ??= readStoredValue();
  return cached;
}

function getServerSnapshot(): PixelSettings {
  return DEFAULT_PIXEL_SETTINGS;
}

function subscribe(onStoreChange: () => void) {
  listeners.add(onStoreChange);
  const onStorage = (event: StorageEvent) => {
    if (event.key === STORAGE_KEY) {
      cached = null;
      onStoreChange();
    }
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(onStoreChange);
    window.removeEventListener("storage", onStorage);
  };
}

/** Persists the site-wide pixel settings picked in the docs header. */
export function setPixelSettings(change: Partial<PixelSettings>) {
  // A corner shape can lower the pixel size (3 steps allows 4px at most).
  cached = withinCorner({ ...getSnapshot(), ...change });
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(cached));
  } catch {
    // Storage can be unavailable (private mode); the change still applies.
  }
  for (const listener of listeners) {
    listener();
  }
}

export function usePixelSettings(): [
  PixelSettings,
  (change: Partial<PixelSettings>) => void,
] {
  const value = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  return [value, setPixelSettings];
}
