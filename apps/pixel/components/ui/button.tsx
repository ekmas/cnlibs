import { Button as ButtonPrimitive } from "@base-ui/react/button";
import { cva, type VariantProps } from "class-variance-authority";

import { RippleButton } from "@/components/ui/button-ripple";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "group/button px-rounded-md [--pixel-size:4px] inline-flex shrink-0 items-center justify-center text-sm whitespace-nowrap transition-all outline-none select-none px-ring active:not-aria-[haspopup]:translate-y-px disabled:pointer-events-none disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default:
          "px-border-md [--px-border-offset:2px] [--px-face-offset:2px] [--px-border-color:transparent] [--px-bg:var(--primary)] text-primary-foreground hover:[--px-bg:color-mix(in_oklab,var(--primary)_80%,transparent)] dark:focus-visible:[--px-border-color:var(--ring)] dark:focus-visible:[--px-ring-color:transparent]",
        gradient:
          "px-border-md px-gradient [--px-border-offset:2px] [--px-face-offset:2px] [--px-border-color:transparent] text-primary-foreground hover:[--px-gradient-mix:20%] dark:focus-visible:[--px-border-color:var(--ring)] dark:focus-visible:[--px-ring-color:transparent] px-gradient-x",
        "gradient-vertical":
          "px-border-md px-gradient [--px-border-offset:2px] [--px-face-offset:2px] [--px-border-color:transparent] text-primary-foreground hover:[--px-gradient-mix:20%] dark:focus-visible:[--px-border-color:var(--ring)] dark:focus-visible:[--px-ring-color:transparent] px-gradient-y",
        outline:
          "px-border-md [--px-border-offset:2px] [--px-face-offset:2px] [--px-border-color:var(--border)]! [--px-bg:var(--background)] hover:[--px-bg:var(--border)] hover:text-foreground aria-expanded:[--px-bg:var(--border)] aria-expanded:text-foreground dark:[--px-border-color:var(--input)]! dark:[--px-bg:color-mix(in_oklab,var(--input)_30%,transparent)] dark:hover:[--px-bg:var(--input)] dark:focus-visible:[--px-border-color:var(--ring)] dark:focus-visible:[--px-ring-color:transparent]",
        secondary:
          "px-border-md [--px-border-offset:2px] [--px-face-offset:2px] [--px-border-color:transparent] [--px-bg:var(--secondary)] text-secondary-foreground hover:[--px-bg:color-mix(in_oklch,var(--secondary),var(--foreground)_5%)] aria-expanded:[--px-bg:var(--secondary)] aria-expanded:text-secondary-foreground dark:focus-visible:[--px-border-color:var(--ring)] dark:focus-visible:[--px-ring-color:transparent]",
        ghost:
          "px-border-md [--px-border-offset:2px] [--px-face-offset:2px] [--px-border-color:transparent] [--px-bg:var(--background)] hover:[--px-bg:var(--border)] hover:text-foreground aria-expanded:[--px-bg:var(--border)] aria-expanded:text-foreground dark:[--px-bg:color-mix(in_oklab,var(--input)_30%,transparent)] dark:hover:[--px-bg:var(--input)] dark:focus-visible:[--px-border-color:var(--ring)] dark:focus-visible:[--px-ring-color:transparent]",
        destructive:
          "px-border-md [--px-border-offset:2px] [--px-face-offset:2px] [--px-border-color:transparent] [--px-bg:color-mix(in_oklab,var(--destructive)_10%,transparent)] text-destructive hover:[--px-bg:color-mix(in_oklab,var(--destructive)_20%,transparent)] focus-visible:[--px-border-color:color-mix(in_oklab,var(--destructive)_40%,transparent)] focus-visible:[--px-ring-color:transparent] dark:[--px-bg:color-mix(in_oklab,var(--destructive)_20%,transparent)] dark:hover:[--px-bg:color-mix(in_oklab,var(--destructive)_30%,transparent)]",
      },
      // --px-gradient-pixels = face height / --pixel-size, so the vertical
      // gradient steps exactly one pixel row at a time and ends on the last.
      // Icon sizes are square, so their horizontal gradient also steps one
      // pixel column at a time (px-gradient-steps-pixel).
      size: {
        default:
          "h-9 gap-1.5 [--px-gradient-pixels:8] px-4 in-data-[slot=button-group]:rounded-md",
        xs: "h-6 gap-1 [--px-gradient-pixels:10] [--pixel-size:2px] px-2 text-xs in-data-[slot=button-group]:rounded-md [&_svg:not([class*='size-'])]:size-3",
        sm: "h-8 gap-1 [--px-gradient-pixels:7] rounded-[min(var(--radius-md),10px)] px-2.5 in-data-[slot=button-group]:rounded-md has-data-[icon]:px-3",
        lg: "h-10 gap-1.5 [--px-gradient-pixels:9] px-2.5",
        icon: "size-9 px-gradient-steps-pixel [--px-gradient-pixels:8] [--px-border-color:transparent]",
        "icon-xs":
          "size-6 px-gradient-steps-pixel [--px-gradient-pixels:10] [--pixel-size:2px] [--px-border-color:transparent] in-data-[slot=button-group]:rounded-md [&_svg:not([class*='size-'])]:size-3",
        "icon-sm":
          "size-8 px-gradient-steps-pixel [--px-gradient-pixels:7] [--px-border-color:transparent] rounded-[min(var(--radius-md),10px)] in-data-[slot=button-group]:rounded-md",
        "icon-lg":
          "size-10 px-gradient-steps-pixel [--px-gradient-pixels:9] [--px-border-color:transparent]",
      },
      // "ripple" makes the default variant render a pixel ripple on press
      // (see px-ripple in globals.css). It is clipped to the face, so it
      // never covers the border or focus ring.
      effect: {
        none: "",
        ripple: "",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
      effect: "none",
    },
  }
);

function Button({
  className,
  variant = "default",
  size = "default",
  effect = "none",
  ...props
}: ButtonPrimitive.Props & VariantProps<typeof buttonVariants>) {
  // The ripple is tuned for the solid default face; other variants ignore it.
  const hasRipple = effect === "ripple" && variant === "default";
  const Comp = hasRipple ? RippleButton : ButtonPrimitive;

  return (
    <Comp
      className={cn(buttonVariants({ variant, size, effect, className }))}
      data-effect={effect}
      data-slot="button"
      data-variant={variant}
      {...props}
    />
  );
}

export { Button, buttonVariants };
