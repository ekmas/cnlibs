"use client";

import { cva, type VariantProps } from "class-variance-authority";
import * as React from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";

function InputGroup({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="input-group"
      role="group"
      className={cn(
        "group/input-group relative flex h-9 w-full min-w-0 items-center px-rounded-md px-border-md [--pixel-size:4px] [--input-group-line:var(--pxt-on)_var(--px)] [--input-group-edge:calc(var(--input-group-line,var(--px-border-width,2px))_+_var(--px))] transition-[color,box-shadow] outline-none in-data-[slot=combobox-content]:focus-within:[--px-border-color:inherit] has-[[data-slot=input-group-control]:focus-visible]:[--px-border-color:var(--ring)] has-[[data-slot][aria-invalid=true]]:[--px-border-color:var(--destructive)] has-[>[data-align=block-end]]:h-auto has-[>[data-align=block-end]]:flex-col has-[>[data-align=block-start]]:h-auto has-[>[data-align=block-start]]:flex-col has-[>textarea]:h-auto dark:[--px-border-color:var(--input)] has-[>[data-align=block-end]]:[&>[data-slot=input-wrapper]>input]:pt-3 has-[>[data-align=block-start]]:[&>[data-slot=input-wrapper]>input]:pb-3 has-[>[data-align=inline-end]]:[&>[data-slot=input-wrapper]>input]:pe-1.5 has-[>[data-align=inline-start]]:[&>[data-slot=input-wrapper]>input]:ps-1.5",
        className
      )}
      {...props}
    />
  );
}

// A spinner is as tall as the text's capitals (1cap; 0.75em where the cap unit
// isn't supported), like in a button. Block addons pad their sides like the
// control's text (by the corner's depth), so their content lines up with it at
// any pixel size or corner shape. On an inline addon's outer side it gets the
// input's text padding, so it lines up with the text of the inputs around it;
// leading, it also moves in by the font's side bearing (--font-bearing:
// Geist Pixel's letters start one font pixel, 0.0625em, into their box), so
// its pixels line up with the first letter's.
const inputGroupAddonVariants = cva(
  "flex h-auto cursor-text items-center justify-center gap-2 py-1.5 text-sm text-muted-foreground select-none group-data-[disabled=true]/input-group:opacity-50 [&>[data-slot=spinner]]:size-[0.75em] supports-[width:1cap]:[&>[data-slot=spinner]]:size-[1cap] [&>[data-slot=spinner]:first-child]:ms-[var(--font-bearing,0.0625em)] [&>svg:not([class*='size-'])]:size-4",
  {
    variants: {
      align: {
        "inline-start":
          "order-first ps-2.5 has-[>button]:-ms-1.5 has-[>kbd]:ms-[calc(-0.15rem_-_--spacing(0.5))] has-[>[data-edge]]:ms-0 has-[>[data-edge]]:self-stretch has-[>[data-edge]]:py-(--input-group-edge) has-[>[data-edge]]:ps-(--input-group-edge) has-[>[data-slot=spinner]:first-child]:ps-[max(--spacing(3),calc(var(--px)*var(--pxt-md-n,3)_+_--spacing(0.5)))]",
        "inline-end":
          "order-last pe-2.5 has-[>button]:-me-1.5 has-[>kbd]:me-[calc(-0.15rem_-_--spacing(0.5))] has-[>[data-edge]]:me-0 has-[>[data-edge]]:self-stretch has-[>[data-edge]]:py-(--input-group-edge) has-[>[data-edge]]:pe-(--input-group-edge) has-[>[data-slot=spinner]:last-child]:pe-[max(--spacing(3),calc(var(--px)*var(--pxt-md-n,3)_+_--spacing(0.5)))]",
        "block-start":
          "order-first w-full justify-start px-[max(--spacing(3),calc(var(--px)*var(--pxt-md-n,3)_+_--spacing(0.5)))] pt-2 group-has-[>input]/input-group:pt-2 [.border-b]:px-line [.border-b]:px-line-b [.border-b]:border-b-(length:--px) [.border-b]:pb-2",
        "block-end":
          "order-last w-full justify-start px-[max(--spacing(3),calc(var(--px)*var(--pxt-md-n,3)_+_--spacing(0.5)))] pb-2 group-has-[>input]/input-group:pb-2 [.border-t]:px-line [.border-t]:px-line-t [.border-t]:border-t-(length:--px) [.border-t]:pt-2",
      },
    },
    defaultVariants: {
      align: "inline-start",
    },
  }
);

type InputGroupAddonAlign = VariantProps<
  typeof inputGroupAddonVariants
>["align"];

// Which addon a button sits in, so a small (sm) button on an inline one can
// take the group's edge (see InputGroupButton).
const InputGroupAddonContext = React.createContext<InputGroupAddonAlign>(null);

function InputGroupAddon({
  className,
  align = "inline-start",
  ...props
}: React.ComponentProps<"div"> & VariantProps<typeof inputGroupAddonVariants>) {
  return (
    <InputGroupAddonContext value={align}>
      <div
        role="group"
        data-slot="input-group-addon"
        data-align={align}
        className={cn(inputGroupAddonVariants({ align }), className)}
        onClick={(e) => {
          if ((e.target as HTMLElement).closest("button")) {
            return;
          }
          e.currentTarget.parentElement?.querySelector("input")?.focus();
        }}
        {...props}
      />
    </InputGroupAddonContext>
  );
}

const inputGroupButtonVariants = cva(
  "flex items-center gap-2 text-sm shadow-none",
  {
    variants: {
      size: {
        xs: "h-6 gap-1 [--pixel-size:2px] px-1.5 [&>svg:not([class*='size-'])]:size-3.5",
        sm: "",
        "icon-xs": "size-6 [--pixel-size:2px] p-0 has-[>svg]:p-0",
        "icon-sm": "size-8 p-0 has-[>svg]:p-0",
      },
    },
    defaultVariants: {
      size: "xs",
    },
  }
);

// A small (sm or icon-sm) button on an inline addon, like a Subscribe button
// or a dropdown's trigger, takes the group's edge: one pixel in from its frame
// on three sides
// (--input-group-edge: the frame's width, one pixel with pixel settings, plus
// --px), so it is as tall as the group less that gap. It draws on the group's
// pixel grid (its --pixel-size) with its face on its whole box, and its
// 1-step corner keeps the gap one pixel wide around the frame's 2-step one.
const inputGroupEdgeButtonClassName =
  "h-auto min-h-0 self-stretch text-sm shadow-none [--pixel-size:4px] [--px-border-offset:0px] [--px-face-offset:0px]";

function InputGroupButton({
  className,
  type = "button",
  variant = "ghost",
  size = "xs",
  ...props
}: Omit<React.ComponentProps<typeof Button>, "size" | "type"> &
  VariantProps<typeof inputGroupButtonVariants> & {
    type?: "button" | "submit" | "reset";
  }) {
  const align = React.useContext(InputGroupAddonContext);
  const isEdge =
    (size === "sm" || size === "icon-sm") &&
    (align === "inline-start" || align === "inline-end");

  return (
    <Button
      type={type}
      data-edge={isEdge ? "" : undefined}
      data-size={size}
      press="static"
      size={size}
      variant={variant}
      className={cn(
        isEdge
          ? cn(
              inputGroupEdgeButtonClassName,
              size === "icon-sm" ? "aspect-square w-auto p-0" : "gap-1.5 px-2.5"
            )
          : inputGroupButtonVariants({ size }),
        // A ghost button in a group is see-through until hovered or open,
        // like shadcn's; focused, its face fills so the ring shows as a band.
        // (dark: ties aria-expanded: on specificity and comes later, so the
        // open face is repeated under dark:.)
        variant === "ghost" &&
          "[--px-bg:transparent] focus-visible:[--px-bg:var(--background)] dark:[--px-bg:transparent] dark:focus-visible:[--px-bg:var(--background)] dark:aria-expanded:[--px-bg:var(--input)]",
        className
      )}
      {...props}
    />
  );
}

function InputGroupText({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      className={cn(
        "flex items-center gap-2 text-sm text-muted-foreground [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4",
        className
      )}
      {...props}
    />
  );
}

// The control draws no shape of its own (--pixel-size 0), so it opts out of
// corner room, which would otherwise grow its spacing and push its text further
// in than a lone Input's.
function InputGroupInput({
  className,
  ...props
}: React.ComponentProps<"input">) {
  return (
    <Input
      data-slot="input-group-control"
      className={cn(
        "w-full min-w-0 flex-1 [--pixel-size:0px] [--px-border-color:transparent] [--spacing:inherit]! [--px-corner-room:inherit]! has-[input:focus-visible]:[--px-border-color:transparent]",
        className
      )}
      {...props}
    />
  );
}

function InputGroupTextarea({
  className,
  ...props
}: React.ComponentProps<"textarea">) {
  return (
    <Textarea
      data-slot="input-group-control"
      className={cn(
        "flex-1 resize-none py-2 [--pixel-size:0px] [--px-border-color:transparent] [--spacing:inherit]! [--px-corner-room:inherit]! has-[textarea:focus-visible]:[--px-border-color:transparent]",
        className
      )}
      {...props}
    />
  );
}

export {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
  InputGroupText,
  InputGroupTextarea,
};
