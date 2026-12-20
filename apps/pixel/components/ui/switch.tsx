"use client";

import { Switch as SwitchPrimitive } from "@base-ui/react/switch";

import { cn } from "@/lib/utils";

// The thumb sits 3px in from every edge of the track: the track's height less
// 6px, and checked, the track's width (--switch-w) less its own and 3px.
// Drawn in these fixed pixels at any Size, like the Slider's thumb: it resets
// --ui-scale, or its 2px pixels would grow to 3px from 125% and turn the
// 12px thumb into a plus.
function Switch({
  className,
  size = "default",
  ...props
}: SwitchPrimitive.Root.Props & {
  size?: "sm" | "default";
}) {
  return (
    <SwitchPrimitive.Root
      data-slot="switch"
      data-size={size}
      className={cn(
        "peer group/switch relative inline-flex shrink-0 items-center px-rounded-sm px-border-sm [--pixel-size:2px] [--ui-scale:1] [--px-size-override:initial] [&::before]:[--px-size-override:initial] [--px-border-color:transparent] shadow-xs transition-all outline-none after:absolute after:-inset-x-3 after:-inset-y-2 focus-visible:[--px-border-color:var(--ring)] focus-visible:ring-3 focus-visible:ring-ring/50 aria-invalid:[--px-border-color:var(--destructive)] aria-invalid:ring-3 aria-invalid:ring-destructive/20 data-[size=default]:h-[18px] data-[size=default]:w-[32px] data-[size=default]:[--switch-w:32px] data-[size=sm]:h-[14px] data-[size=sm]:w-[24px] data-[size=sm]:[--switch-w:24px] data-[size=sm]:[--pixel-size:1px] dark:aria-invalid:[--px-border-color:color-mix(in_oklab,var(--destructive)_50%,transparent)] dark:aria-invalid:ring-destructive/40 data-checked:bg-primary data-unchecked:bg-input dark:data-unchecked:bg-input/80 data-disabled:cursor-not-allowed data-disabled:opacity-50",
        className
      )}
      {...props}
    >
      <SwitchPrimitive.Thumb
        data-slot="switch-thumb"
        className="pointer-events-none block px-rounded-sm [--px-size-override:initial] bg-background ring-0 transition-transform group-data-[size=default]/switch:size-[12px] group-data-[size=default]/switch:[--pixel-size:2px] group-data-[size=sm]/switch:size-[8px] group-data-[size=sm]/switch:[--pixel-size:1px] data-checked:translate-x-[calc(var(--switch-w)_-_100%_-_3px)] dark:data-checked:bg-primary-foreground data-unchecked:translate-x-[3px] rtl:data-checked:-translate-x-[calc(var(--switch-w)_-_100%_-_3px)] rtl:data-unchecked:-translate-x-[3px] dark:data-unchecked:bg-foreground"
      />
    </SwitchPrimitive.Root>
  );
}

export { Switch };
