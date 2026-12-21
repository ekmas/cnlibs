"use client";

import { Toggle as TogglePrimitive } from "@base-ui/react/toggle";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const toggleVariants = cva(
  "group/toggle [--pixel-size:4px] px-ring inline-flex items-center justify-center gap-1 text-center text-sm wrap-anywhere transition-[color,box-shadow] outline-none hover:[--px-bg:var(--muted)] hover:text-foreground disabled:pointer-events-none disabled:opacity-50 aria-invalid:[--px-ring-color:var(--destructive)] aria-pressed:[--px-bg:var(--muted)] [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default: "[--px-bg:transparent]",
        outline:
          "[--px-border-offset:2px] [--px-bg:transparent] hover:[--px-bg:var(--muted)] focus-visible:[--px-border-color:var(--ring)] focus-visible:[--px-ring-color:transparent]",
      },
      size: {
        default:
          "px-rounded-md min-h-9 min-w-9 px-2.5 has-data-[icon=inline-end]:pe-2 has-data-[icon=inline-start]:ps-2",
        // Sizes scale the text and side padding too, not just the height, so
        // they read as different sizes. Small toggles always take the 1-step
        // corner.
        sm: "px-rounded-sm min-h-8 min-w-8 px-2 text-xs has-data-[icon=inline-end]:pe-1.5 has-data-[icon=inline-start]:ps-1.5",
        lg: "px-rounded-md min-h-10 min-w-10 px-3 text-base has-data-[icon=inline-end]:pe-2.5 has-data-[icon=inline-start]:ps-2.5",
      },
    },
    // The face is see-through, so px-ring's ring (the element's
    // background) would show through it: a default toggle draws its ring
    // as a solid band around the face instead (px-ring-solid), an
    // outline one turns its border --ring.
    compoundVariants: [
      {
        variant: "default",
        size: ["default", "lg"],
        class: "px-border-md px-ring-solid",
      },
      { variant: "default", size: "sm", class: "px-border-sm px-ring-solid" },
      { variant: "outline", size: ["default", "lg"], class: "px-border-md" },
      { variant: "outline", size: "sm", class: "px-border-sm" },
    ],
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

function Toggle({
  className,
  variant = "default",
  size = "default",
  ...props
}: TogglePrimitive.Props & VariantProps<typeof toggleVariants>) {
  return (
    <TogglePrimitive
      data-slot="toggle"
      className={cn(toggleVariants({ variant, size, className }))}
      {...props}
    />
  );
}

export { Toggle, toggleVariants };
