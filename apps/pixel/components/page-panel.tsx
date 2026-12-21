import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * The page's own cell of the site frame, under the header's (home, theme,
 * charts; the docs split theirs into the sidebar and the main panel): an
 * Auto-size pixel border on its sides and bottom (px-frame-*, from sm), its
 * bottom corners rounded, with the page backdrop between it and the header.
 * The frame doesn't scroll: its padding keeps the scroller inside off its
 * patterned edges, so content slides under them instead of showing through.
 *
 * Like the docs' main panel, it holds the texture picked in Pixel settings
 * (lib/pixel-texture.ts), inside the frame, staying put while the page
 * scrolls over it; the scroller must be positioned (relative) to sit above
 * it. Strip tabs cover it with their own page-background fill.
 *
 * Its padding already keeps what's inside off the side edges, so the footer's
 * seam (px-seam-t) runs right up to them: its children reset --pxf-l and
 * --pxf-r, which would stop it a frame pixel short of each.
 */
export function PagePanel({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "relative flex min-h-0 flex-1 flex-col overflow-hidden bg-background px-(--pxd) px-frame-b px-frame-bl px-frame-br px-frame-l px-frame-r px-rounded-b-md pb-(--pxd) [--pixel-size:0px] [--px-size-override:initial] *:[--pxf-l:0px] *:[--pxf-r:0px] sm:[--pixel-size:10px]",
        className
      )}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-(--pxd) top-0 bottom-(--pxd)"
        data-slot="page-texture"
      />
      {children}
    </div>
  );
}
