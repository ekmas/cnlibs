"use client";

import * as ResizablePrimitive from "react-resizable-panels";

import { cn } from "@/lib/utils";

function ResizablePanelGroup({
  className,
  ...props
}: ResizablePrimitive.GroupProps) {
  return (
    <ResizablePrimitive.Group
      data-slot="resizable-panel-group"
      className={cn(
        "flex h-full w-full aria-[orientation=vertical]:flex-col",
        className
      )}
      {...props}
    />
  );
}

// The panel's className lands on its inner scroller (overflow: auto), which
// hides its scrollbar: a panel dragged small would otherwise show one.
function ResizablePanel({
  className,
  ...props
}: ResizablePrimitive.PanelProps) {
  return (
    <ResizablePrimitive.Panel
      data-slot="resizable-panel"
      className={cn("no-scrollbar", className)}
      {...props}
    />
  );
}

// The line is one pixel thick (px-line, like every separator), drawn in the
// pixel type by the handle's ::before (px-line-l), since a mask on the handle
// would cut off the grip, which is wider. The grip sits on the same pixel
// grid: three pixels wide, six long, one-step corners, and solid in every
// pixel type. Focused, both turn --ring and a band one
// pixel wide of --ring at 50% wraps them (the grip's outer pixel, the line's
// shadow), mixed with the background so the two bands don't darken where
// they overlap. The grip's band keeps the line's color in its middle column,
// so the line runs into the grip unbroken.
function ResizableHandle({
  withHandle,
  className,
  ...props
}: ResizablePrimitive.SeparatorProps & {
  withHandle?: boolean;
}) {
  return (
    <ResizablePrimitive.Separator
      data-slot="resizable-handle"
      className={cn(
        "group/resizable-handle relative flex w-(--px) shrink-0 items-center justify-center px-line before:absolute before:inset-0 before:bg-border before:px-line-l aria-[orientation=horizontal]:before:px-line-b focus-visible:before:bg-ring [--resizable-ring:color-mix(in_oklab,var(--ring)_50%,var(--background))] after:absolute after:inset-y-0 after:left-1/2 after:w-[max(100%,--spacing(2))] after:-translate-x-1/2 focus-visible:shadow-[0_0_0_var(--px)_var(--resizable-ring)] focus-visible:outline-hidden aria-[orientation=horizontal]:h-(--px) aria-[orientation=horizontal]:w-full aria-[orientation=horizontal]:after:left-0 aria-[orientation=horizontal]:after:h-[max(100%,--spacing(2))] aria-[orientation=horizontal]:after:w-full aria-[orientation=horizontal]:after:translate-x-0 aria-[orientation=horizontal]:after:-translate-y-1/2 [&[aria-orientation=horizontal]>div]:rotate-90",
        className
      )}
      {...props}
    >
      {withHandle && (
        <div className="z-10 flex shrink-0 px-rounded-sm [--pxt-holes:initial] p-(--px) group-focus-visible/resizable-handle:bg-[linear-gradient(to_right,var(--resizable-ring)_calc(var(--px)*2),var(--ring)_calc(var(--px)*2)_calc(var(--px)*3),var(--resizable-ring)_calc(var(--px)*3))]">
          <div className="h-[calc(var(--px)*6)] w-[calc(var(--px)*3)] px-rounded-sm [--pxt-holes:initial] bg-border group-focus-visible/resizable-handle:bg-ring" />
        </div>
      )}
    </ResizablePrimitive.Separator>
  );
}

export { ResizableHandle, ResizablePanel, ResizablePanelGroup };
