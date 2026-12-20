"use client";

import { useTheme } from "next-themes";
import { type MouseEvent, useCallback } from "react";
import { MoonPixelIcon, SunPixelIcon } from "@/components/pixel-icons";
import { Button } from "@/components/ui/button";
import { pixelCircleTransition } from "@/lib/pixel-reveal";

export function ThemeToggle({ className }: { className?: string }) {
  const { resolvedTheme, setTheme } = useTheme();

  // The new theme grows out of the button as a pixel circle.
  const toggleTheme = useCallback(
    (event: MouseEvent<HTMLButtonElement>) => {
      const rect = event.currentTarget.getBoundingClientRect();
      pixelCircleTransition(
        rect.left + rect.width / 2,
        rect.top + rect.height / 2,
        () => setTheme(resolvedTheme === "dark" ? "light" : "dark")
      );
    },
    [resolvedTheme, setTheme]
  );

  // Both icons render and the `dark` class picks one (next-themes sets it
  // before the page paints), so the right icon shows from the first frame,
  // not once React knows the theme.
  return (
    <Button
      className={className}
      onClick={toggleTheme}
      size="icon"
      variant="ghost"
    >
      <SunPixelIcon className="hidden dark:block" />
      <MoonPixelIcon className="dark:hidden" />
      <span className="sr-only">Toggle theme</span>
    </Button>
  );
}
