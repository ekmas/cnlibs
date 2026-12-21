"use client";

import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { saveThemeVars } from "@/lib/saved-look";
import { useResolvedTheme } from "@/lib/theme-preset";
import { THEME_COLOR_KEYS } from "@/registry/themes";

function pickColors(colors: Record<string, string>): Record<string, string> {
  const picked: Record<string, string> = {};
  for (const key of THEME_COLOR_KEYS) {
    const value = colors[key];
    if (value) {
      picked[key] = value;
    }
  }
  return picked;
}

/**
 * Applies the selected /theme theme to the whole app by setting CSS custom
 * properties directly on <html>: plain style.setProperty calls in an
 * effect, no data-attribute/stylesheet indirection needed. The selection
 * itself is already persisted to localStorage by useThemePreset (and the
 * shadcn/ui tab's options by useShadcnThemeConfig), so this just re-applies
 * on every load and on every change. It also caches the theme's variables,
 * which the early script in the root layout sets before the next page load
 * paints (lib/saved-look.ts).
 */
export function ThemePresetSync() {
  const theme = useResolvedTheme();
  const { resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) {
      return;
    }

    const root = document.documentElement;
    const colors = theme.cssVars[resolvedTheme === "dark" ? "dark" : "light"];
    for (const key of THEME_COLOR_KEYS) {
      const value = colors[key];
      if (value) {
        root.style.setProperty(`--${key}`, value);
      } else {
        root.style.removeProperty(`--${key}`);
      }
    }
    const radius = theme.cssVars.theme?.radius;
    if (radius) {
      root.style.setProperty("--radius", radius);
    } else {
      root.style.removeProperty("--radius");
    }
    saveThemeVars({
      dark: pickColors(theme.cssVars.dark),
      light: pickColors(theme.cssVars.light),
      radius,
    });
  }, [theme, resolvedTheme, mounted]);

  return null;
}
