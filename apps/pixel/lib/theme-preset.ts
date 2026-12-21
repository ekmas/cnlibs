"use client";

import { useMemo, useSyncExternalStore } from "react";
import { DEFAULT_THEME_PRESET } from "@/lib/theme-default";
import {
  buildShadcnTheme,
  DEFAULT_SHADCN_THEME,
  parseShadcnThemeConfig,
  SHADCN_BASE_COLORS,
  type ShadcnThemeConfig,
  shadcnColor,
  shadcnThemeSlug,
  shadcnThemeTitle,
} from "@/registry/shadcn-theme";
import { THEMES, type ThemeCssVars } from "@/registry/themes";

// The /theme picker's shadcn/ui tab builds its theme from options (base
// color, theme, chart color) instead of listing presets; this
// slug stands for "the theme those options make" (useShadcnThemeConfig).
export const SHADCN_THEME_SLUG = "shadcn";

// Still named for the library's old name (8bit), so saved settings survive
// the rename.
const STORAGE_KEY = "8bit-theme-preset";
const SHADCN_STORAGE_KEY = "8bit-shadcn-theme";
const VALID_SLUGS = new Set([
  ...THEMES.map((theme) => theme.slug),
  SHADCN_THEME_SLUG,
]);

// Before the customizer, its tab listed one preset per color
// ("shadcn-blue" = Neutral with Blue, "shadcn-stone" = Stone): a saved one
// opens as the same theme in the customizer.
const LEGACY_SHADCN_PREFIX = "shadcn-";
const BASE_NAMES: readonly string[] = SHADCN_BASE_COLORS;

function legacyShadcnConfig(slug: string): ShadcnThemeConfig | null {
  if (!slug.startsWith(LEGACY_SHADCN_PREFIX)) {
    return null;
  }
  const color = slug.slice(LEGACY_SHADCN_PREFIX.length);
  if (!shadcnColor(color)) {
    return null;
  }
  const baseColor = BASE_NAMES.includes(color) ? color : "neutral";
  return parseShadcnThemeConfig({
    ...DEFAULT_SHADCN_THEME,
    baseColor,
    theme: color,
    chartColor: color,
  });
}

function readStorage(key: string): string | null {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

function writeStorage(key: string, value: string) {
  try {
    window.localStorage.setItem(key, value);
  } catch {
    // Storage can be unavailable (private mode); the change still applies.
  }
}

const listeners = new Set<() => void>();
let cachedSlug: string | null = null;
let cachedConfig: ShadcnThemeConfig | null = null;

function readStoredSlug(): string {
  const stored = readStorage(STORAGE_KEY);
  if (stored && legacyShadcnConfig(stored)) {
    return SHADCN_THEME_SLUG;
  }
  return stored !== null && VALID_SLUGS.has(stored)
    ? stored
    : DEFAULT_THEME_PRESET;
}

function readStoredConfig(): ShadcnThemeConfig {
  const stored = readStorage(SHADCN_STORAGE_KEY);
  if (stored) {
    try {
      return parseShadcnThemeConfig(JSON.parse(stored));
    } catch {
      // Fall through to the defaults.
    }
  }
  return (
    legacyShadcnConfig(readStorage(STORAGE_KEY) ?? "") ?? DEFAULT_SHADCN_THEME
  );
}

function getSlugSnapshot(): string {
  cachedSlug ??= readStoredSlug();
  return cachedSlug;
}

function getConfigSnapshot(): ShadcnThemeConfig {
  cachedConfig ??= readStoredConfig();
  return cachedConfig;
}

function getServerSlug(): string {
  return DEFAULT_THEME_PRESET;
}

function getServerConfig(): ShadcnThemeConfig {
  return DEFAULT_SHADCN_THEME;
}

function subscribe(onStoreChange: () => void) {
  listeners.add(onStoreChange);
  const onStorage = (event: StorageEvent) => {
    if (event.key === STORAGE_KEY || event.key === SHADCN_STORAGE_KEY) {
      cachedSlug = null;
      cachedConfig = null;
      onStoreChange();
    }
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(onStoreChange);
    window.removeEventListener("storage", onStorage);
  };
}

function notify() {
  for (const listener of listeners) {
    listener();
  }
}

/** Persists the user's selected /theme preview theme across refreshes. */
export function setThemePreset(next: string) {
  cachedSlug = next;
  writeStorage(STORAGE_KEY, next);
  notify();
}

/** Saves the shadcn/ui tab's options and switches to the theme they make. */
export function setShadcnThemeConfig(change: Partial<ShadcnThemeConfig>) {
  cachedConfig = parseShadcnThemeConfig({ ...getConfigSnapshot(), ...change });
  writeStorage(SHADCN_STORAGE_KEY, JSON.stringify(cachedConfig));
  setThemePreset(SHADCN_THEME_SLUG);
}

export function useThemePreset(): [string, (next: string) => void] {
  const value = useSyncExternalStore(subscribe, getSlugSnapshot, getServerSlug);
  return [value, setThemePreset];
}

export function useShadcnThemeConfig(): [
  ShadcnThemeConfig,
  (change: Partial<ShadcnThemeConfig>) => void,
] {
  const value = useSyncExternalStore(
    subscribe,
    getConfigSnapshot,
    getServerConfig
  );
  return [value, setShadcnThemeConfig];
}

/** The theme the picker's selection stands for, whichever tab made it. */
export interface ResolvedTheme {
  cssVars: ThemeCssVars;
  // Its registry item: /r/themes/{installSlug}.json.
  installSlug: string;
  slug: string;
  title: string;
}

export function resolveTheme(
  slug: string,
  config: ShadcnThemeConfig
): ResolvedTheme {
  if (slug === SHADCN_THEME_SLUG) {
    return {
      cssVars: buildShadcnTheme(config),
      installSlug: `shadcn/${shadcnThemeSlug(config)}`,
      slug,
      title: shadcnThemeTitle(config),
    };
  }
  const preset =
    THEMES.find((theme) => theme.slug === slug) ??
    THEMES.find((theme) => theme.slug === DEFAULT_THEME_PRESET);
  return {
    cssVars: preset?.cssVars ?? { light: {}, dark: {} },
    installSlug: preset?.slug ?? DEFAULT_THEME_PRESET,
    slug,
    title: preset?.title ?? "Theme",
  };
}

export function useResolvedTheme(): ResolvedTheme {
  const [slug] = useThemePreset();
  const [config] = useShadcnThemeConfig();
  return useMemo(() => resolveTheme(slug, config), [slug, config]);
}
