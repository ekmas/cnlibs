"use client";

import { useParams, useRouter } from "next/navigation";
import { useTheme } from "next-themes";
import type { CSSProperties, ReactNode } from "react";
import { useEffect, useState } from "react";
import { Kbd } from "@/components/ui/kbd";
import { setPixelSettings, usePixelSettings } from "@/lib/pixel-settings";
import {
  CORNER_SHAPES,
  DEFAULT_PIXEL_SETTINGS,
  maxPixelSize,
  PIXEL_SIZE,
  PIXEL_TYPES,
  type PixelSettings,
  SHADOWS,
} from "@/lib/pixel-type";
import { cn } from "@/lib/utils";

const TYPE_IDS = PIXEL_TYPES.map(({ id }) => id);
const CORNER_IDS = CORNER_SHAPES.map(({ id }) => id);
const SHADOW_IDS = SHADOWS.map(({ id }) => id);
const PIXEL_SIZES = Array.from(
  { length: PIXEL_SIZE.max - PIXEL_SIZE.min + 1 },
  (_, index) => PIXEL_SIZE.min + index
);

/** The column widths `w` cycles through: three examples per row (a third
 * of the page, less the grid's two gap-6 gaps), the full width, then
 * tablet and phone widths (as many columns as fit). */
const WIDTHS = [
  { label: "", value: "calc((100% - 12 * var(--spacing)) / 3)" },
  { label: "full", value: "100%" },
  { label: "640px", value: "640px" },
  { label: "375px", value: "375px" },
] as const;

function cycle<T>(list: readonly T[], current: T, step: number): T {
  const index = list.indexOf(current);
  return list[(index + step + list.length) % list.length] ?? current;
}

const nameOf = (list: readonly { id: string; name: string }[], id: string) =>
  list.find((item) => item.id === id)?.name ?? id;

/** What each key changes; Shift goes the other way. */
const SETTING_KEYS: Record<
  string,
  (settings: PixelSettings, step: number) => Partial<PixelSettings>
> = {
  c: ({ corner }, step) => ({ corner: cycle(CORNER_IDS, corner, step) }),
  h: ({ shadow }, step) => ({ shadow: cycle(SHADOW_IDS, shadow, step) }),
  p: ({ corner, pixelSize }, step) => ({
    pixelSize: cycle(
      PIXEL_SIZES.filter((size) => size <= maxPixelSize(corner)),
      pixelSize,
      step
    ),
  }),
  t: ({ type }, step) => ({ type: cycle(TYPE_IDS, type, step) }),
};

const LEGEND = [
  ["T", "type"],
  ["C", "corner"],
  ["P", "pixel size"],
  ["H", "shadow"],
  ["D", "dark/light"],
  ["W", "width"],
  ["[ ]", "component"],
  ["0", "reset"],
  ["?", "keys"],
] as const;

const isTyping = (target: EventTarget | null) =>
  target instanceof HTMLElement &&
  (target.isContentEditable ||
    ["INPUT", "SELECT", "TEXTAREA"].includes(target.tagName));

/**
 * Dev-only: flips the site-wide pixel settings (the same store as the gear
 * in the header) and the theme with single keys, so every example of a
 * component can be checked under every look. Shift steps backwards.
 */
export function PixelLab({
  children,
  components,
}: {
  children: ReactNode;
  components: { slug: string; title: string }[];
}) {
  const router = useRouter();
  const { slug } = useParams<{ slug: string }>();
  const { resolvedTheme, setTheme } = useTheme();
  const [settings] = usePixelSettings();
  const [width, setWidth] = useState<(typeof WIDTHS)[number]>(WIDTHS[0]);
  const [showKeys, setShowKeys] = useState(true);
  // The theme is only known in the browser; the server renders without it.
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    setMounted(true);
  }, []);
  const index = Math.max(
    0,
    components.findIndex((item) => item.slug === slug)
  );

  useEffect(() => {
    // The keys that aren't a pixel setting.
    const actions: Record<string, (step: number) => void> = {
      "0": () => setPixelSettings(DEFAULT_PIXEL_SETTINGS),
      "/": () => setShowKeys((shown) => !shown),
      "?": () => setShowKeys((shown) => !shown),
      "[": () => goTo(-1),
      "]": () => goTo(1),
      d: () => setTheme(resolvedTheme === "dark" ? "light" : "dark"),
      w: (step) => setWidth((picked) => cycle(WIDTHS, picked, step)),
    };
    const goTo = (step: number) => {
      const next = cycle(components, components[index], step);
      if (next) {
        router.push(`/dev/pixels/${next.slug}`);
      }
    };
    const onKeyDown = (event: KeyboardEvent) => {
      const modified = event.ctrlKey || event.metaKey || event.altKey;
      if (modified || isTyping(event.target)) {
        return;
      }
      const step = event.shiftKey ? -1 : 1;
      const key = event.key.toLowerCase();
      const change = SETTING_KEYS[key];
      const action = actions[key];
      if (change) {
        setPixelSettings(change(settings, step));
      } else if (action) {
        action(step);
      } else {
        return;
      }
      event.preventDefault();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [components, index, resolvedTheme, router, setTheme, settings]);

  const component = components[index];
  const status = [
    nameOf(PIXEL_TYPES, settings.type),
    nameOf(CORNER_SHAPES, settings.corner),
    `${settings.pixelSize}px`,
    ...(settings.shadow === "none"
      ? []
      : [`${nameOf(SHADOWS, settings.shadow)} shadow`]),
    mounted ? (resolvedTheme ?? "") : "",
    width.label,
  ].filter(Boolean);

  return (
    <div
      className="flex min-h-svh flex-col bg-background pb-40"
      style={{ "--lab-col": width.value } as CSSProperties}
    >
      {children}
      <div className="fixed inset-x-4 bottom-4 z-50 flex flex-col gap-2 bg-popover p-3 px-border-md px-rounded-md text-popover-foreground text-xs [--pixel-size:4px] sm:inset-x-auto sm:end-4 sm:max-w-xl">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
          <span className="font-medium text-sm">
            {component?.title}{" "}
            <span className="text-muted-foreground tabular-nums">
              {index + 1}/{components.length}
            </span>
          </span>
          <span className="text-muted-foreground">{status.join(" · ")}</span>
        </div>
        <ul
          className={cn(
            "flex flex-wrap gap-x-3 gap-y-1.5",
            !showKeys && "hidden"
          )}
        >
          {LEGEND.map(([key, label]) => (
            <li
              className="flex items-center gap-1 text-muted-foreground"
              key={key}
            >
              <Kbd>{key}</Kbd>
              {label}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
