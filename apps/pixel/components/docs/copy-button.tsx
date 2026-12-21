"use client";

import { CheckPixelIcon, CopyPixelIcon } from "@/components/pixel-icons";
import { Button } from "@/components/ui/button";
import { useCopyToClipboard } from "@/lib/use-copy-to-clipboard";
import { cn } from "@/lib/utils";

export function CopyButton({
  value,
  className,
  variant = "ghost",
}: {
  value: string;
  className?: string;
  variant?: "ghost" | "outline";
}) {
  const [copied, copy] = useCopyToClipboard(value);

  // Laid over code, so its face is the code's background (--code-surface)
  // and opaque in every theme, the code scrolling under it; hovered or
  // focused it takes --accent. The extra-small icon size a step bigger
  // (size-7), so its face has room around the icon,
  // whatever pixel size is picked: no corner room (--spacing inherited),
  // which would grow it. It doesn't move down when pressed.
  return (
    <Button
      className={cn(
        "translate-none! h-7 shrink-0 [--button-size:calc(var(--spacing)*7)] [--px-bg:var(--code-surface,var(--background))]! [--spacing:inherit]! [transition-property:color]! hover:[--px-bg:var(--accent)]! focus-visible:[--px-bg:var(--accent)]! supports-[width:round(1px,1px)]:[--button-size:round(up,calc(var(--spacing)*7),1px)]",
        className
      )}
      onClick={copy}
      size="icon-xs"
      variant={variant}
    >
      {copied ? <CheckPixelIcon /> : <CopyPixelIcon />}
      <span className="sr-only">Copy</span>
    </Button>
  );
}
