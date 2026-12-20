"use client";

import { Tabs as TabsPrimitive } from "@base-ui/react/tabs";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

function Tabs({
  className,
  orientation = "horizontal",
  ...props
}: TabsPrimitive.Root.Props) {
  return (
    <TabsPrimitive.Root
      data-slot="tabs"
      data-orientation={orientation}
      className={cn(
        "group/tabs flex gap-2 data-horizontal:flex-col has-[[data-slot=tabs-list][data-variant=strip]]:gap-0",
        className
      )}
      {...props}
    />
  );
}

const tabsListVariants = cva(
  "group/tabs-list items-center justify-center text-muted-foreground group-data-horizontal/tabs:grid group-data-horizontal/tabs:h-9 group-data-horizontal/tabs:w-fit group-data-horizontal/tabs:max-w-full group-data-horizontal/tabs:auto-cols-[minmax(max-content,1fr)] group-data-horizontal/tabs:overflow-x-auto group-data-horizontal/tabs:[scrollbar-width:none] group-data-horizontal/tabs:grid-flow-col group-data-vertical/tabs:flex group-data-vertical/tabs:h-fit group-data-vertical/tabs:w-fit group-data-vertical/tabs:flex-col",
  {
    variants: {
      variant: {
        default: "px-rounded-sm [--pixel-size:3px] gap-1 bg-muted p-(--px)",
        // shadcn's line layout without the gap: a transparent list, the active
        // tab underlined.
        line: "px-line [--pixel-size:3px] gap-0 bg-transparent p-(--px) group-data-horizontal/tabs:h-auto",
        // A flush, full-width strip that sits on a panel (the docs' Preview/
        // Code tabs): the active tab fills with --secondary.
        strip: "group-data-horizontal/tabs:w-full bg-transparent",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

function TabsList({
  className,
  variant = "default",
  ...props
}: TabsPrimitive.List.Props & VariantProps<typeof tabsListVariants>) {
  return (
    <TabsPrimitive.List
      data-slot="tabs-list"
      data-variant={variant}
      className={cn(tabsListVariants({ variant }), className)}
      {...props}
    />
  );
}

function TabsTrigger({
  className,
  unrounded,
  ...props
}: TabsPrimitive.Tab.Props & {
  /** Force this trigger to have no px-rounded corners, regardless of its
   * position in the list. For the "strip" variant, the first/last triggers
   * round their outer top corner automatically via :first-child/:last-child
   * CSS — this prop is an explicit, JS-driven escape hatch for triggers in
   * between, so "is this the middle one" never depends on the CSS cascade. */
  unrounded?: boolean;
}) {
  return (
    <TabsPrimitive.Tab
      data-slot="tabs-trigger"
      className={cn(
        "relative inline-flex h-[calc(100%-1px)] flex-1 group-data-[variant=default]/tabs-list:h-full items-center justify-center gap-1.5 px-ring [--px-bg:transparent] px-2 py-1 text-sm whitespace-nowrap text-foreground/60 [transition-property:color]! focus-visible:z-10 group-data-vertical/tabs:w-full group-data-vertical/tabs:justify-start hover:text-foreground disabled:pointer-events-none disabled:opacity-50 has-data-[icon=inline-end]:pe-1.5 has-data-[icon=inline-start]:ps-1.5 aria-disabled:pointer-events-none aria-disabled:opacity-50 dark:text-muted-foreground dark:hover:text-foreground [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        // Default variant: a rounded pill that fills with the page background when active.
        "group-data-[variant=default]/tabs-list:px-rounded-sm group-data-[variant=default]/tabs-list:[--pixel-size:3px] group-data-[variant=default]/tabs-list:data-active:[--px-bg:var(--background)] group-data-[variant=default]/tabs-list:data-active:text-foreground dark:group-data-[variant=default]/tabs-list:data-active:[--px-bg:color-mix(in_oklab,var(--input)_30%,transparent)]",
        // Line variant: the active tab fills with --secondary and gets a
        // one-pixel underline along its bottom (::before; px-ring's face is
        // ::after), as wide as the fill (inset by the face offset), on its end
        // side when vertical. Only the outer tabs round off, on their outer top
        // corner (mirrored in RTL); middle tabs drop the shape they'd inherit
        // and are square. An inactive tab's face blends into the page when focused, so
        // focus shows as the ring band, not a fill.
        "group-data-[variant=line]/tabs-list:px-line group-data-[variant=line]/tabs-list:[--pixel-size:3px] group-data-[variant=line]/tabs-list:px-3 group-data-[variant=line]/tabs-list:py-2 group-data-[variant=line]/tabs-list:first:px-rounded-tl-md group-data-[variant=line]/tabs-list:last:px-rounded-tr-md rtl:group-data-[variant=line]/tabs-list:first:px-rounded-tr-md rtl:group-data-[variant=line]/tabs-list:last:px-rounded-tl-md group-data-[variant=line]/tabs-list:not-first:not-last:[--px-shape:none] group-data-[variant=line]/tabs-list:not-first:not-last:[--pxt-face:initial] group-data-[variant=line]/tabs-list:not-first:not-last:after:px-line-t group-data-[variant=line]/tabs-list:not-data-active:focus-visible:[--px-bg:var(--background)] group-data-[variant=line]/tabs-list:data-active:[--px-bg:var(--secondary)] group-data-[variant=line]/tabs-list:data-active:text-secondary-foreground group-data-[variant=line]/tabs-list:before:absolute group-data-[variant=line]/tabs-list:before:bg-foreground group-data-[variant=line]/tabs-list:before:opacity-0 group-data-[variant=line]/tabs-list:before:transition-opacity group-data-[variant=line]/tabs-list:data-active:before:opacity-100 group-data-horizontal/tabs:group-data-[variant=line]/tabs-list:before:inset-x-[var(--px-face-offset,var(--px-ring-width,2px))] group-data-horizontal/tabs:group-data-[variant=line]/tabs-list:before:bottom-0 group-data-horizontal/tabs:group-data-[variant=line]/tabs-list:before:h-(--px) group-data-horizontal/tabs:group-data-[variant=line]/tabs-list:before:px-line-b group-data-vertical/tabs:group-data-[variant=line]/tabs-list:before:inset-y-[var(--px-face-offset,var(--px-ring-width,2px))] group-data-vertical/tabs:group-data-[variant=line]/tabs-list:before:end-0 group-data-vertical/tabs:group-data-[variant=line]/tabs-list:before:w-(--px) group-data-vertical/tabs:group-data-[variant=line]/tabs-list:before:px-line-l",
        // Strip variant: a flush, equal-width tab strip — only the outer edges round off, active fills with secondary.
        // Inactive tabs fill with the page background, so the strip reads as
        // tabs on any surface (a dialog's popover color can equal
        // --secondary) and covers a page texture; focused, the ring shows as
        // a band around that face. A tab
        // fills the list's height (h-9), which centers its label, with no
        // vertical padding (py-2 around a text-base line made it taller than
        // the list, which then scrolled), and its face reaches its bottom edge,
        // so the active fill meets the panel under the strip. The face fills
        // the whole tab until it's focused (no face offset), so neighbouring
        // tabs meet with no see-through gap; focused, it moves in by the ring's
        // width so the ring shows as a band.
        "group-data-[variant=strip]/tabs-list:first:px-rounded-tl-md group-data-[variant=strip]/tabs-list:last:px-rounded-tr-md group-data-[variant=strip]/tabs-list:[--pixel-size:5px] group-data-[variant=strip]/tabs-list:h-full group-data-[variant=strip]/tabs-list:py-0 group-data-[variant=strip]/tabs-list:[--px-face-offset:0px] group-data-[variant=strip]/tabs-list:focus-visible:[--px-face-offset:var(--px-ring-width,2px)] group-data-[variant=strip]/tabs-list:after:bottom-0 group-data-[variant=strip]/tabs-list:text-base group-data-[variant=strip]/tabs-list:data-active:[--px-bg:var(--secondary)] group-data-[variant=strip]/tabs-list:data-active:text-secondary-foreground group-data-[variant=strip]/tabs-list:not-data-active:[--px-bg:var(--background)]",
        unrounded && "[--px-shape:none]! [--pxt-face:initial]!",
        className
      )}
      {...props}
    />
  );
}

function TabsContent({ className, ...props }: TabsPrimitive.Panel.Props) {
  return (
    <TabsPrimitive.Panel
      data-slot="tabs-content"
      className={cn("flex-1 text-sm outline-none", className)}
      {...props}
    />
  );
}

export { Tabs, TabsContent, TabsList, TabsTrigger, tabsListVariants };
