"use client";

import { RotateCcwIcon } from "lucide-react";
import { useCallback } from "react";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { DEFAULT_THEME_PRESET, useThemePreset } from "@/lib/theme-preset";
import { THEMES } from "@/registry/themes";

// Lets <SelectValue> show the theme's title instead of its raw slug.
const THEME_TITLES = Object.fromEntries(
  THEMES.map((theme) => [theme.slug, theme.title])
);

export function ThemePresetSelect() {
  const [slug, setSlug] = useThemePreset();
  const handleValueChange = useCallback(
    (value: unknown) => setSlug(value as string),
    [setSlug]
  );
  const handleReset = useCallback(
    () => setSlug(DEFAULT_THEME_PRESET),
    [setSlug]
  );
  const isDefault = slug === DEFAULT_THEME_PRESET;

  return (
    <div className="flex items-center justify-between gap-2">
      <Select
        items={THEME_TITLES}
        onValueChange={handleValueChange}
        value={slug}
      >
        <SelectTrigger className="w-56">
          <SelectValue placeholder="Select a theme" />
        </SelectTrigger>
        <SelectContent>
          {THEMES.map((theme) => (
            <SelectItem key={theme.slug} value={theme.slug}>
              {theme.title}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      <Button disabled={isDefault} onClick={handleReset} variant="outline">
        <RotateCcwIcon />
        Reset to normal
      </Button>
    </div>
  );
}
