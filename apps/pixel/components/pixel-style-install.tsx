"use client";

import { InstallTabs } from "@/components/docs/install-tabs";
import { findFont, fontUrl } from "@/lib/pixel-font";
import { usePixelSettings } from "@/lib/pixel-settings";
import { pixelStyleTitle, pixelStyleUrl, textureUrl } from "@/lib/pixel-style";
import { TEXTURES } from "@/lib/pixel-texture";

/**
 * The shadcn CLI command that installs the look picked in Pixel settings in
 * an app: its pixel style, and the texture (in the same pixel type) and font
 * when they're picked and installable, all in one `add` (lib/pixel-style.ts,
 * lib/pixel-font.ts).
 */
export function PixelStyleInstall({ compact = false }: { compact?: boolean }) {
  const [settings] = usePixelSettings();
  const urls = [pixelStyleUrl(settings)];
  let summary = pixelStyleTitle(settings);
  if (settings.texture !== "none") {
    urls.push(textureUrl(settings.texture, settings.type));
    const texture = TEXTURES.find((entry) => entry.id === settings.texture);
    summary += `, ${texture?.name ?? settings.texture} texture`;
  }
  const font = findFont(settings.font);
  if (font.install) {
    urls.push(fontUrl(font));
    summary += `, ${font.name} font`;
  }

  return (
    <div className="flex flex-col gap-2">
      <p className="text-muted-foreground text-sm">{summary}</p>
      <InstallTabs compact={compact} url={urls.join(" ")} />
    </div>
  );
}
