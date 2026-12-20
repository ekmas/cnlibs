"use client";

import { PixelIcon } from "@/components/pixel-settings";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { setPixelSettings, usePixelSettings } from "@/lib/pixel-settings";
import {
  isPixelType,
  maxPixelSize,
  PIXEL_SIZE,
  PIXEL_TYPES,
  type PixelType,
} from "@/lib/pixel-type";
import { cn } from "@/lib/utils";

const PIXEL_SIZES = Array.from(
  { length: PIXEL_SIZE.max - PIXEL_SIZE.min + 1 },
  (_, index) => PIXEL_SIZE.min + index
);

function saveType(value: unknown[]) {
  const [picked] = value;
  if (isPixelType(picked)) {
    setPixelSettings({ type: picked });
  }
}

function saveSize(value: unknown[]) {
  const picked = Number(value[0]);
  if (PIXEL_SIZES.includes(picked)) {
    setPixelSettings({ pixelSize: picked });
  }
}

const typeName = (type: PixelType) =>
  PIXEL_TYPES.find(({ id }) => id === type)?.name ?? type;

/** A shortcut to two of the site-wide pixel settings (the gear in the
 * header has the rest), so the landing page's showcase redraws as you
 * pick. */
export function HomePixelTuner({ className }: { className?: string }) {
  const [{ corner, pixelSize, type }] = usePixelSettings();

  return (
    <div
      className={cn(
        "flex flex-wrap items-center justify-center gap-x-4 gap-y-2 bg-background p-3 px-border-md px-rounded-md [--pixel-size:4px]",
        className
      )}
    >
      <div className="flex flex-col gap-1.5">
        <span className="text-muted-foreground text-xs" id="home-pixel-type">
          Pixel type: <span className="text-foreground">{typeName(type)}</span>
        </span>
        <ToggleGroup
          aria-labelledby="home-pixel-type"
          onValueChange={saveType}
          size="sm"
          spacing={0}
          value={[type]}
          variant="outline"
        >
          {PIXEL_TYPES.map(({ id, name }) => (
            <ToggleGroupItem aria-label={name} key={id} title={name} value={id}>
              <PixelIcon corner={corner} type={id} />
            </ToggleGroupItem>
          ))}
        </ToggleGroup>
      </div>
      <div className="flex flex-col gap-1.5">
        <span className="text-muted-foreground text-xs" id="home-pixel-size">
          Size:{" "}
          <span className="text-foreground tabular-nums">{pixelSize}px</span>
        </span>
        <ToggleGroup
          aria-labelledby="home-pixel-size"
          onValueChange={saveSize}
          size="sm"
          spacing={0}
          value={[String(pixelSize)]}
          variant="outline"
        >
          {PIXEL_SIZES.map((size) => (
            <ToggleGroupItem
              aria-label={`${size}px`}
              className="tabular-nums"
              disabled={size > maxPixelSize(corner)}
              key={size}
              value={String(size)}
            >
              {size}
            </ToggleGroupItem>
          ))}
        </ToggleGroup>
      </div>
    </div>
  );
}
