"use client";

import { useCallback } from "react";
import { Button } from "@/components/ui/button";
import type { Font } from "@/lib/pixel-font";
import { setPixelSettings, usePixelSettings } from "@/lib/pixel-settings";

/** Makes a font the site's font, as Customize → Font does. */
export function FontTryButton({ font }: { font: Font }) {
  const [settings] = usePixelSettings();
  const inUse = settings.font === font;
  const use = useCallback(() => setPixelSettings({ font }), [font]);

  return (
    <Button disabled={inUse} onClick={use} size="sm" variant="outline">
      {inUse ? "In use on this site" : "Use on this site"}
    </Button>
  );
}
