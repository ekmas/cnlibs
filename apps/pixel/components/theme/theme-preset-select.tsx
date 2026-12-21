"use client";

import { ChevronDownIcon, RotateCcwIcon } from "lucide-react";
import { useTheme } from "next-themes";
import { type CSSProperties, useCallback, useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { DEFAULT_THEME_PRESET } from "@/lib/theme-default";
import {
  SHADCN_THEME_SLUG,
  setShadcnThemeConfig,
  useResolvedTheme,
  useShadcnThemeConfig,
  useThemePreset,
} from "@/lib/theme-preset";
import { cn } from "@/lib/utils";
import {
  buildShadcnTheme,
  SHADCN_BASE_COLORS,
  SHADCN_COLORS,
  type ShadcnColor,
  type ShadcnThemeConfig,
  shadcnThemesFor,
  shadcnThemeTitle,
} from "@/registry/shadcn-theme";
import {
  THEME_CATEGORIES,
  THEME_COLOR_KEYS,
  THEMES,
  type ThemeCategory,
  type ThemeCssVars,
} from "@/registry/themes";

type Mode = "light" | "dark";

// Sets the theme's colors as CSS variables on the element itself, so the
// usual bg-primary / text-foreground classes inside it show that theme
// instead of the page's.
function themeVars(cssVars: ThemeCssVars, mode: Mode): CSSProperties {
  const colors = cssVars[mode];
  const vars: Record<string, string> = {};
  for (const key of THEME_COLOR_KEYS) {
    const value = colors[key];
    if (value) {
      vars[`--${key}`] = value;
    }
  }
  return vars as CSSProperties;
}

/** The current light/dark mode, light until mounted to match the server. */
function useMode(): Mode {
  const { resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    setMounted(true);
  }, []);
  return mounted && resolvedTheme === "dark" ? "dark" : "light";
}

/** A theme in miniature: its page, text, a primary button and chart colors. */
function ThemeSwatch({
  cssVars,
  mode,
  className,
}: {
  cssVars: ThemeCssVars;
  mode: Mode;
  className?: string;
}) {
  return (
    <span
      aria-hidden
      className={cn(
        "flex flex-col justify-between gap-2 bg-background p-2 text-foreground",
        className
      )}
      style={themeVars(cssVars, mode)}
    >
      <span className="flex items-center justify-between gap-2">
        <span className="text-sm leading-none">Aa</span>
        <span className="flex gap-1">
          <span className="size-2.5 bg-secondary" />
          <span className="size-2.5 bg-accent" />
          <span className="size-2.5 bg-muted" />
        </span>
      </span>
      <span className="flex items-end justify-between gap-2">
        <span className="h-3 w-8 bg-primary" />
        <span className="flex h-4 items-end gap-0.5">
          <span className="h-2 w-1 bg-chart-1" />
          <span className="h-4 w-1 bg-chart-2" />
          <span className="h-3 w-1 bg-chart-3" />
          <span className="h-full w-1 bg-chart-4" />
          <span className="h-1.5 w-1 bg-chart-5" />
        </span>
      </span>
    </span>
  );
}

/** A theme card's hover colors: the theme's own accent and accent text. */
function cardHoverVars(cssVars: ThemeCssVars, mode: Mode): CSSProperties {
  const colors = cssVars[mode];
  const vars: Record<string, string> = {};
  if (colors.accent) {
    vars["--card-hover-bg"] = colors.accent;
  }
  if (colors["accent-foreground"]) {
    vars["--card-hover-fg"] = colors["accent-foreground"];
  }
  return vars as CSSProperties;
}

function ThemeCard({
  slug,
  title,
  description,
  cssVars,
  mode,
  selected,
  onSelect,
}: {
  slug: string;
  title: string;
  description: string;
  cssVars: ThemeCssVars;
  mode: Mode;
  selected: boolean;
  onSelect: (slug: string) => void;
}) {
  const handleClick = useCallback(() => onSelect(slug), [onSelect, slug]);
  return (
    // Hovered, the card takes its own theme's accent and accent text
    // (--card-hover-*, from the theme's colors), not the site's.
    <button
      aria-pressed={selected}
      className={cn(
        "flex flex-col gap-2 p-2 px-border-md px-ring px-rounded-md text-left text-sm outline-none [--pixel-size:3px] [--px-bg:var(--popover)] [--px-border-offset:2px] [--px-face-offset:2px] hover:text-(--card-hover-fg,var(--accent-foreground)) hover:[--px-bg:var(--card-hover-bg,var(--accent))]",
        selected
          ? "[--px-border-color:var(--foreground)]"
          : "[--px-border-color:color-mix(in_oklab,var(--foreground)_10%,transparent)]"
      )}
      onClick={handleClick}
      style={cardHoverVars(cssVars, mode)}
      title={description}
      type="button"
    >
      <ThemeSwatch
        className="h-14 w-full px-rounded-sm [--pixel-size:2px]"
        cssVars={cssVars}
        mode={mode}
      />
      <span className="truncate px-0.5">{title}</span>
    </button>
  );
}

const BASE_NAMES: readonly string[] = SHADCN_BASE_COLORS;

// A color's dot in the customizer's menus: a theme color's primary, or for a
// base (grays tinted toward a hue) its muted text, which shows the tint.
function colorDot(color: ShadcnColor, mode: Mode): string | undefined {
  const vars = color[mode];
  return BASE_NAMES.includes(color.name)
    ? vars["muted-foreground"]
    : vars.primary;
}

function ColorDot({ color, mode }: { color: ShadcnColor; mode: Mode }) {
  return (
    <span
      aria-hidden
      className="size-3.5 shrink-0 px-rounded-sm [--pixel-size:2px]"
      style={{ backgroundColor: colorDot(color, mode) }}
    />
  );
}

const baseItems = SHADCN_COLORS.filter((color) =>
  BASE_NAMES.includes(color.name)
).map(({ name, title }) => ({ label: title, value: name }));
// Each Select hands back an unknown value; the store validates it (a theme
// or chart color not available for the base falls back), so these just pass
// it on.
const pick =
  (key: keyof ShadcnThemeConfig) =>
  (value: unknown): void => {
    if (typeof value === "string") {
      setShadcnThemeConfig({ [key]: value });
    }
  };
const saveBaseColor = pick("baseColor");
const saveTheme = pick("theme");
const saveChartColor = pick("chartColor");

function applyShadcnTheme() {
  setShadcnThemeConfig({});
}

function OptionSelect({
  id,
  label,
  items,
  value,
  onValueChange,
  colors,
  mode,
}: {
  id: string;
  label: string;
  items: { label: string; value: string }[];
  value: string;
  onValueChange: (value: unknown) => void;
  colors?: ShadcnColor[];
  mode: Mode;
}) {
  return (
    <div className="flex flex-col gap-2">
      <Label id={id}>{label}</Label>
      <Select items={items} onValueChange={onValueChange} value={value}>
        <SelectTrigger aria-labelledby={id} className="w-full">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {items.map((item) => {
            const color = colors?.find((c) => c.name === item.value);
            return (
              <SelectItem key={item.value} value={item.value}>
                {color ? <ColorDot color={color} mode={mode} /> : null}
                {item.label}
              </SelectItem>
            );
          })}
        </SelectContent>
      </Select>
    </div>
  );
}

/**
 * The shadcn/ui tab: shadcn's create-page color options. Every change
 * applies at once (the page behind previews it) and is saved; the theme
 * installs from /r/themes/shadcn/{options}.json (ThemeInstallCommand).
 */
function ShadcnThemeCustomizer({ mode }: { mode: Mode }) {
  const [slug] = useThemePreset();
  const [config] = useShadcnThemeConfig();
  const active = slug === SHADCN_THEME_SLUG;
  const themeColors = shadcnThemesFor(config.baseColor);
  const themeItems = themeColors.map(({ name, title }) => ({
    label: title,
    value: name,
  }));

  return (
    <div className="flex flex-col gap-5 pt-4">
      <div className="flex items-center gap-4">
        <ThemeSwatch
          className="h-16 w-28 shrink-0 px-rounded-sm [--pixel-size:2px]"
          cssVars={buildShadcnTheme(config)}
          mode={mode}
        />
        <div className="flex min-w-0 flex-1 flex-col gap-1">
          <span className="truncate">{shadcnThemeTitle(config)}</span>
          <span className="text-muted-foreground text-sm">
            {active
              ? "Applied. Changes show on the page as you make them."
              : "Change an option, or use it as it is."}
          </span>
        </div>
        {active ? null : (
          <Button onClick={applyShadcnTheme} size="sm">
            Use theme
          </Button>
        )}
      </div>
      <div className="grid gap-x-6 gap-y-4 sm:grid-cols-3">
        <OptionSelect
          colors={SHADCN_COLORS}
          id="shadcn-base-color"
          items={baseItems}
          label="Base color"
          mode={mode}
          onValueChange={saveBaseColor}
          value={config.baseColor}
        />
        <OptionSelect
          colors={themeColors}
          id="shadcn-theme"
          items={themeItems}
          label="Theme"
          mode={mode}
          onValueChange={saveTheme}
          value={config.theme}
        />
        <OptionSelect
          colors={themeColors}
          id="shadcn-chart-color"
          items={themeItems}
          label="Chart color"
          mode={mode}
          onValueChange={saveChartColor}
          value={config.chartColor}
        />
      </div>
    </div>
  );
}

const categoryOf = (slug: string): ThemeCategory =>
  slug === SHADCN_THEME_SLUG
    ? "shadcn"
    : (THEMES.find((theme) => theme.slug === slug)?.category ?? "tweakcn");

export function ThemePresetSelect() {
  const [slug, setSlug] = useThemePreset();
  const current = useResolvedTheme();
  const mode = useMode();
  const [open, setOpen] = useState(false);
  const [tab, setTab] = useState<ThemeCategory>("shadcn");

  // Open on the tab that holds the current theme.
  const handleOpenChange = useCallback(
    (next: boolean) => {
      if (next) {
        setTab(categoryOf(slug));
      }
      setOpen(next);
    },
    [slug]
  );
  const handleTabChange = useCallback((value: unknown) => {
    setTab(value as ThemeCategory);
  }, []);
  const handleSelect = useCallback(
    (next: string) => {
      setSlug(next);
      setOpen(false);
    },
    [setSlug]
  );
  const handleReset = useCallback(
    () => setSlug(DEFAULT_THEME_PRESET),
    [setSlug]
  );

  return (
    <div className="flex items-center justify-between gap-2">
      <Dialog onOpenChange={handleOpenChange} open={open}>
        <DialogTrigger
          render={
            <Button
              className="min-w-0 flex-1 justify-start sm:w-56 sm:flex-none"
              variant="outline"
            >
              {/* The theme's primary color, solid Regular pixels (no pixel
                  type's holes in its edge) whatever Pixel settings pick. */}
              <span
                aria-hidden
                className="size-4 shrink-0 bg-primary px-rounded-sm [--pixel-size:2px] [--pxt-holes:initial]"
                style={themeVars(current.cssVars, mode)}
              />
              <span className="flex-1 truncate text-left">{current.title}</span>
              <ChevronDownIcon className="text-muted-foreground" />
            </Button>
          }
        />
        <DialogContent className="max-h-[calc(100dvh-4rem)] grid-rows-[auto_minmax(0,1fr)] sm:max-w-3xl">
          <DialogHeader>
            <DialogTitle>Choose a theme</DialogTitle>
            <DialogDescription>
              Build one with shadcn/ui's theme options, or pick one from
              tweakcn.
            </DialogDescription>
          </DialogHeader>
          <Tabs className="min-h-0" onValueChange={handleTabChange} value={tab}>
            <TabsList variant="strip">
              {THEME_CATEGORIES.map((category) => (
                <TabsTrigger key={category.id} value={category.id}>
                  {category.title}
                </TabsTrigger>
              ))}
            </TabsList>
            <TabsContent
              className="no-scrollbar min-h-0 overflow-y-auto overflow-x-hidden"
              value="shadcn"
            >
              <ShadcnThemeCustomizer mode={mode} />
            </TabsContent>
            <TabsContent
              className="no-scrollbar min-h-0 overflow-y-auto overflow-x-hidden pt-4"
              value="tweakcn"
            >
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                {THEMES.filter((theme) => theme.category === "tweakcn").map(
                  (theme) => (
                    <ThemeCard
                      cssVars={theme.cssVars}
                      description={theme.description}
                      key={theme.slug}
                      mode={mode}
                      onSelect={handleSelect}
                      selected={theme.slug === slug}
                      slug={theme.slug}
                      title={theme.title}
                    />
                  )
                )}
              </div>
            </TabsContent>
          </Tabs>
        </DialogContent>
      </Dialog>
      {/* Just the icon on a phone, where the label doesn't fit beside the
          theme. */}
      <Button
        aria-label="Reset to normal"
        disabled={slug === DEFAULT_THEME_PRESET}
        onClick={handleReset}
        variant="outline"
      >
        <RotateCcwIcon />
        <span className="hidden sm:inline">Reset to normal</span>
      </Button>
    </div>
  );
}
