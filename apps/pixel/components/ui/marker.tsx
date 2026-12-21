import { mergeProps } from "@base-ui/react/merge-props";
import { useRender } from "@base-ui/react/use-render";
import { cva, type VariantProps } from "class-variance-authority";
import * as React from "react";

import { cn } from "@/lib/utils";

const markerVariants = cva(
  "group/marker relative flex min-h-4 w-full items-center gap-2 text-start text-sm text-muted-foreground [&_svg:not([class*='size-'])]:size-4 [a]:text-primary [a&>[data-slot=marker-content]]:px-underline [a:hover&>[data-slot=marker-content]]:after:bg-transparent",
  {
    variants: {
      variant: {
        default: "",
        separator:
          "px-line before:me-1 before:h-(--px) before:px-line-b after:px-line-b before:min-w-0 before:flex-1 before:bg-border after:ms-1 after:h-(--px) after:min-w-0 after:flex-1 after:bg-border",
        border: "px-line px-line-b border-b-(length:--px) border-border pb-2",
      },
    },
  }
);

function Marker({
  className,
  variant = "default",
  render,
  ...props
}: useRender.ComponentProps<"div"> & VariantProps<typeof markerVariants>) {
  return useRender({
    defaultTagName: "div",
    props: mergeProps<"div">(
      {
        className: cn(markerVariants({ variant, className })),
      },
      props
    ),
    render,
    state: {
      slot: "marker",
      variant,
    },
  });
}

// A spinner is five pixels across, each 2.5px × --ui-scale rounded to whole
// pixels (where round() is supported), so it stays crisp and fits the icon box,
// centered there, instead of spilling toward the text.
function MarkerIcon({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="marker-icon"
      aria-hidden="true"
      className={cn(
        "flex size-4 shrink-0 items-center justify-center [&_svg:not([class*='size-'])]:size-4 [&>[data-slot=spinner]]:size-[calc(12.5px*var(--ui-scale,1))] supports-[width:round(1px,1px)]:[&>[data-slot=spinner]]:size-[calc(round(2.5px*var(--ui-scale,1),1px)*5)]",
        className
      )}
      {...props}
    />
  );
}

function MarkerContent({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="marker-content"
      className={cn(
        "min-w-0 wrap-break-word group-data-[variant=separator]/marker:flex-none group-data-[variant=separator]/marker:text-center *:[a]:text-primary *:[a:not([data-slot])]:px-underline",
        className
      )}
      {...props}
    />
  );
}

export { Marker, MarkerContent, MarkerIcon, markerVariants };
