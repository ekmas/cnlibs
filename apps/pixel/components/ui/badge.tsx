import { mergeProps } from "@base-ui/react/merge-props";
import { useRender } from "@base-ui/react/use-render";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

// A spinner is five pixels across, each 2px × --ui-scale, rounded to whole
// pixels where round() is supported, so its pixels stay crisp.
const badgeVariants = cva(
  "group/badge px-rounded-sm [--pixel-size:2px] px-ring inline-flex min-h-5 w-fit max-w-full shrink-0 items-center justify-center gap-1 overflow-hidden px-2 py-0.5 text-center text-xs wrap-anywhere transition-all has-data-[icon=inline-end]:pe-1.5 has-data-[icon=inline-start]:ps-1.5 aria-invalid:[--px-ring-color:var(--destructive)] [&>svg]:pointer-events-none [&>svg:not([data-slot=spinner])]:size-3! [&>[data-slot=spinner]]:size-[calc(10px*var(--ui-scale,1))] supports-[width:round(1px,1px)]:[&>[data-slot=spinner]]:size-[calc(round(2px*var(--ui-scale,1),1px)*5)]",
  {
    variants: {
      variant: {
        default:
          "[--px-bg:var(--primary)] text-primary-foreground [a]:hover:[--px-bg:color-mix(in_oklab,var(--primary)_80%,transparent)]",
        secondary:
          "[--px-bg:var(--secondary)] text-secondary-foreground [a]:hover:[--px-bg:color-mix(in_oklch,var(--secondary),var(--foreground)_5%)]",
        destructive:
          "[--px-bg:color-mix(in_oklab,var(--destructive)_10%,transparent)] text-destructive [--px-ring-color:color-mix(in_oklab,var(--destructive)_40%,transparent)] [a]:hover:[--px-bg:color-mix(in_oklab,var(--destructive)_20%,transparent)] dark:[--px-bg:color-mix(in_oklab,var(--destructive)_20%,transparent)] dark:[a]:hover:[--px-bg:color-mix(in_oklab,var(--destructive)_30%,transparent)]",
        outline:
          "px-border-sm [--px-bg:transparent] text-foreground [a]:hover:[--px-bg:var(--muted)] [a]:hover:text-muted-foreground",
        ghost:
          "[--px-bg:transparent] hover:[--px-bg:var(--muted)] hover:text-muted-foreground dark:hover:[--px-bg:color-mix(in_oklab,var(--muted)_50%,transparent)]",
        // The label carries the pixel underline (see Badge); unclipped
        // until focused, so neither the corner nor the box crops it.
        link: "text-primary overflow-visible not-focus-visible:[clip-path:none]",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

function Badge({
  className,
  variant = "default",
  render,
  children,
  ...props
}: useRender.ComponentProps<"span"> & VariantProps<typeof badgeVariants>) {
  return useRender({
    defaultTagName: "span",
    props: mergeProps<"span">(
      {
        className: cn(badgeVariants({ variant }), className),
        // A link's label carries the pixel underline (px-underline): the
        // badge's own ::after is its focus face.
        children:
          variant === "link" && children != null ? (
            <span
              className="flex min-w-0 max-w-full items-center gap-[inherit] px-underline group-hover/badge:after:bg-transparent"
              data-slot="badge-label"
            >
              {children}
            </span>
          ) : (
            children
          ),
      },
      props
    ),
    render,
    state: {
      slot: "badge",
      variant,
    },
  });
}

export { Badge, badgeVariants };
