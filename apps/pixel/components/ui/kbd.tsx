import { cn } from "@/lib/utils";

// In a button or input group, the key keeps its own small pixel instead of
// the picked size, whose corner room would make it most of the control's height.
function Kbd({ className, ...props }: React.ComponentProps<"kbd">) {
  return (
    <kbd
      data-slot="kbd"
      className={cn(
        "pointer-events-none inline-flex h-5 w-fit min-w-5 items-center justify-center gap-1 px-rounded-sm [--pixel-size:2px] in-data-[slot=button]:[--px-size-override:initial] in-data-[slot=input-group]:[--px-size-override:initial] bg-muted px-1 font-sans text-xs text-muted-foreground select-none in-data-[slot=tooltip-content]:bg-background/20 in-data-[slot=tooltip-content]:text-background dark:in-data-[slot=tooltip-content]:bg-background/10 [&_svg:not([class*='size-'])]:size-3",
        className
      )}
      {...props}
    />
  );
}

function KbdGroup({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <kbd
      data-slot="kbd-group"
      className={cn("inline-flex items-center gap-1", className)}
      {...props}
    />
  );
}

export { Kbd, KbdGroup };
