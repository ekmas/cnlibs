import { Button as ButtonPrimitive } from "@base-ui/react/button";
import { cva, type VariantProps } from "class-variance-authority";

import { RippleButton } from "@/components/ui/button-ripple";
import { cn } from "@/lib/utils";

// A spinner is as tall as the text's capitals (1cap; 0.75em where the cap unit
// isn't supported), with a wider gap to the label.
const buttonVariants = cva(
  "group/button [--pixel-size:4px] inline-flex shrink-0 items-center justify-center max-w-full [min-width:calc-size(fit-content,round(up,size,1px))] text-center text-sm wrap-anywhere transition-[color,background-color,opacity] outline-none select-none px-ring disabled:pointer-events-none disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 [&_[data-slot=spinner]]:size-[0.75em] supports-[width:1cap]:[&_[data-slot=spinner]]:size-[1cap] has-[>[data-slot=spinner]]:gap-2",
  {
    variants: {
      // Focused, like shadcn/ui's border-ring + ring-ring/50: the border
      // takes --ring and px-ring paints its ring (--ring at 50%). Where
      // the face is see-through (outline and ghost in dark mode,
      // destructive) the ring stays off, since px-ring paints it under
      // the face.
      variant: {
        default:
          "[--px-border-offset:2px] [--px-face-offset:2px] [--px-border-color:transparent] [--px-bg:var(--primary)] text-primary-foreground hover:[--px-bg:color-mix(in_oklab,var(--primary)_80%,transparent)] focus-visible:[--px-border-color:var(--ring)]",
        gradient:
          "px-gradient [--px-border-offset:2px] [--px-face-offset:2px] [--px-border-color:transparent] text-primary-foreground hover:[--px-gradient-mix:20%] focus-visible:[--px-border-color:var(--ring)] px-gradient-x",
        "gradient-vertical":
          "px-gradient [--px-border-offset:2px] [--px-face-offset:2px] [--px-border-color:transparent] text-primary-foreground hover:[--px-gradient-mix:20%] focus-visible:[--px-border-color:var(--ring)] px-gradient-y",
        outline:
          "[--px-border-offset:2px] [--px-face-offset:2px] [--px-border-color:var(--border)]! [--px-bg:var(--background)] hover:[--px-bg:var(--border)] hover:text-foreground aria-expanded:[--px-bg:var(--border)] aria-expanded:text-foreground dark:[--px-border-color:var(--input)]! dark:[--px-bg:color-mix(in_oklab,var(--input)_30%,transparent)] dark:hover:[--px-bg:var(--input)] focus-visible:[--px-border-color:var(--ring)]! dark:focus-visible:[--px-border-color:var(--ring)]! dark:focus-visible:[--px-ring-color:transparent]",
        secondary:
          "[--px-border-offset:2px] [--px-face-offset:2px] [--px-border-color:transparent] [--px-bg:var(--secondary)] text-secondary-foreground hover:[--px-bg:color-mix(in_oklch,var(--secondary),var(--foreground)_5%)] aria-expanded:[--px-bg:var(--secondary)] aria-expanded:text-secondary-foreground focus-visible:[--px-border-color:var(--ring)]",
        ghost:
          "[--px-border-offset:2px] [--px-face-offset:2px] [--px-border-color:transparent] [--px-bg:var(--background)] hover:[--px-bg:var(--border)] hover:text-foreground aria-expanded:[--px-bg:var(--border)] aria-expanded:text-foreground dark:[--px-bg:color-mix(in_oklab,var(--input)_30%,transparent)] dark:hover:[--px-bg:var(--input)] focus-visible:[--px-border-color:var(--ring)] dark:focus-visible:[--px-ring-color:transparent]",
        destructive:
          "[--px-border-offset:2px] [--px-face-offset:2px] [--px-border-color:transparent] [--px-bg:color-mix(in_oklab,var(--destructive)_10%,transparent)] text-destructive hover:[--px-bg:color-mix(in_oklab,var(--destructive)_20%,transparent)] focus-visible:[--px-border-color:color-mix(in_oklab,var(--destructive)_40%,transparent)] focus-visible:[--px-ring-color:transparent] dark:[--px-bg:color-mix(in_oklab,var(--destructive)_20%,transparent)] dark:hover:[--px-bg:color-mix(in_oklab,var(--destructive)_30%,transparent)]",
        // No face until focused: the ring needs an opaque face to show
        // only as an outline. Unclipped until focused too, so a corner never
        // crops the underline of a link with no padding (p-0). The label
        // carries the pixel underline (see Button).
        link: "[--px-border-offset:2px] [--px-face-offset:2px] [--px-border-color:transparent] [--px-bg:transparent] text-primary not-focus-visible:[clip-path:none] focus-visible:[--px-bg:var(--background)] focus-visible:[--px-border-color:var(--ring)]",
      },
      // Icon sizes round their width up to whole pixels (--spacing is
      // fractional at most UI scales), so a row of them, as in a ButtonGroup,
      // stays on the grid; their height stays h-*, the height of an input or
      // select beside them. A size-* class still overrides both.
      // Small sizes (xs, sm and their icon sizes) always take the 1-step
      // corner, whatever corner shape Pixel settings picks: a bigger corner
      // would leave them no flat edge.
      // --px-gradient-pixels = face height / --pixel-size, so the vertical
      // gradient steps exactly one pixel row at a time and ends on the last.
      // Icon sizes are square, so their horizontal gradient also steps one
      // pixel column at a time (px-gradient-steps-pixel).
      size: {
        default:
          "px-rounded-md px-border-md min-h-9 gap-1.5 [--px-gradient-pixels:8] px-4 in-data-[slot=button-group]:rounded-md",
        xs: "px-rounded-sm px-border-sm min-h-6 gap-1 [--px-gradient-pixels:10] [--pixel-size:2px] px-2 text-xs in-data-[slot=button-group]:rounded-md [&_svg:not([class*='size-'])]:size-3",
        sm: "px-rounded-sm px-border-sm min-h-8 gap-1 [--px-gradient-pixels:7] rounded-[min(var(--radius-md),10px)] px-2.5 in-data-[slot=button-group]:rounded-md has-data-[icon]:px-3",
        lg: "px-rounded-md px-border-md min-h-10 gap-1.5 [--px-gradient-pixels:9] px-2.5",
        icon: "px-rounded-md px-border-md h-9 w-(--button-size) [--button-size:--spacing(9)] supports-[width:round(1px,1px)]:[--button-size:round(up,--spacing(9),1px)] px-gradient-steps-pixel [--px-gradient-pixels:8] [--px-border-color:transparent]",
        "icon-xs":
          "px-rounded-sm px-border-sm h-6 w-(--button-size) [--button-size:--spacing(6)] supports-[width:round(1px,1px)]:[--button-size:round(up,--spacing(6),1px)] px-gradient-steps-pixel [--px-gradient-pixels:10] [--pixel-size:2px] [--px-border-color:transparent] in-data-[slot=button-group]:rounded-md [&_svg:not([class*='size-'])]:size-3",
        "icon-sm":
          "px-rounded-sm px-border-sm h-8 w-(--button-size) [--button-size:--spacing(8)] supports-[width:round(1px,1px)]:[--button-size:round(up,--spacing(8),1px)] px-gradient-steps-pixel [--px-gradient-pixels:7] [--px-border-color:transparent] rounded-[min(var(--radius-md),10px)] in-data-[slot=button-group]:rounded-md",
        "icon-lg":
          "px-rounded-md px-border-md h-10 w-(--button-size) [--button-size:--spacing(10)] supports-[width:round(1px,1px)]:[--button-size:round(up,--spacing(10),1px)] px-gradient-steps-pixel [--px-gradient-pixels:9] [--px-border-color:transparent]",
      },
      // "ripple" makes the default variant render a pixel ripple on press
      // (see px-ripple in globals.css). It is clipped to the face, so it
      // never covers the border or focus ring.
      effect: {
        none: "",
        ripple: "",
      },
      // "drop" moves the button down one pixel while pressed; "static"
      // keeps it in place. A trigger whose popup is anchored to it (menu,
      // listbox) stays put, so the popup doesn't place itself against the
      // moved button; a dialog's trigger drops like any button, since the
      // dialog opens centered. A popover's trigger says aria-haspopup="dialog"
      // too, but its popup is anchored, so it stays put. A collapsible's trigger
      // stays put too: what it opens grows right below it.
      press: {
        drop: "active:not-aria-[haspopup]:not-data-[slot=collapsible-trigger]:translate-y-(--px) active:aria-[haspopup=dialog]:not-data-[slot=popover-trigger]:translate-y-(--px)",
        static: "",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
      effect: "none",
      press: "drop",
    },
  }
);

function Button({
  className,
  variant = "default",
  size = "default",
  effect = "none",
  // A link is text, so it stays put when pressed; a ripple button shows the
  // press with its ripple instead.
  press = variant === "link" || effect === "ripple" ? "static" : "drop",
  children,
  ...props
}: ButtonPrimitive.Props & VariantProps<typeof buttonVariants>) {
  // The ripple is tuned for the solid default face; other variants ignore it.
  const hasRipple = effect === "ripple" && variant === "default";
  const Comp = hasRipple ? RippleButton : ButtonPrimitive;

  return (
    <Comp
      className={cn(
        buttonVariants({ variant, size, effect, press, className })
      )}
      data-effect={effect}
      data-press={press}
      data-slot="button"
      data-variant={variant}
      {...props}
    >
      {variant === "link" && children != null ? (
        // A link's label carries the pixel underline (px-underline), since
        // the button's own ::before and ::after are its border and focus
        // face. It keeps the button's gap between an icon and the text, and
        // the underline goes when the button is hovered, as px-underline's
        // does.
        <span
          className="flex min-w-0 max-w-full items-center gap-[inherit] px-underline group-hover/button:after:bg-transparent"
          data-slot="button-label"
        >
          {children}
        </span>
      ) : (
        children
      )}
    </Comp>
  );
}

export { Button, buttonVariants };
