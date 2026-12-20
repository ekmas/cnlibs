import { mergeProps } from "@base-ui/react/merge-props";
import { useRender } from "@base-ui/react/use-render";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

// Buttons in a group stay put when pressed (translate-none!; the shadow
// press in lib/pixel-type.ts skips them too).
// A nested group gets the item frame classes too, but its items draw
// their own frames, so its border (::before) is hidden and it doesn't clip them
// (a pressed button drops a pixel past its box).
// Items that aren't buttons (inputs, text, selects) may shrink to nothing in a
// narrow container; a button keeps its own minimum width, which Button rounds
// up to whole pixels, so every item after it starts on a whole pixel and the
// group's far end stays as sharp as its near end.
const buttonGroupVariants = cva(
  "flex w-fit max-w-full items-stretch *:shrink *:not-data-variant:min-w-0 *:focus-visible:relative *:focus-visible:z-10 has-[>[data-slot=button-group]]:gap-2 [&>[data-slot]]:translate-none! [&>[data-slot=button-group]]:before:hidden! [&>[data-slot=button-group]:not(#--)]:[clip-path:none]! [&>[data-slot=select-trigger]:not([class*='w-'])]:w-fit [&>[data-slot=input-wrapper]]:flex-1 [&>[data-slot][data-variant=outline]]:[--px-border-color:var(--border)] dark:[&>[data-slot][data-variant=outline]]:[--px-border-color:var(--input)] [&>[data-slot]]:[--px-border-offset:0px]! [&>[data-slot]]:[--px-face-offset:0px]! [&>[data-slot]:focus-visible]:[--px-border-color:var(--ring)]! [&>[data-slot]:focus-visible]:[--px-ring-color:transparent]!",
  {
    variants: {
      orientation: {
        // Middle items lose their pixel shape and get a square border frame;
        // the first/last items keep staircase corners on their outer edge
        // only. Each seam is drawn by the later item (its leading edge), and
        // the earlier item leaves that edge out; the later item overlaps the
        // earlier one by a border's width (--px-group-line: one pixel with
        // pixel settings), so the seam line covers the earlier item's face
        // instead of meeting it edge to edge, which left a hairline wherever
        // the seam fell between device pixels. So in LTR the items take the
        // -rtl open frames (right edge left out), and in RTL the plain ones. On focus-visible the open frame is swapped for its
        // closed counterpart so the ring border surrounds all four sides.
        // Small items (px-rounded-sm: the sm/xs sizes) keep the 1-step corner
        // there; their rules carry one more selector, so they outrank these.
        // Each item's border and face (::before, ::after) sit 2px in on the
        // group's outer sides, the top and bottom and the two ends, as a
        // regular button's do (its --px-border-offset), so the group's ends
        // look like a regular button's whatever the corner shape; the sides
        // where items meet stay flush. :not(#--) only raises the selectors
        // above the forced px-border-* classes, which set inset with !.
        // --pxt-ro (site-only, Speck) lets the item's clip reach the inset
        // border's floating pixel, as a button's own face offset does.
        horizontal:
          "[&>[data-slot]]:[--px-group-line:var(--pxt-on)_var(--px)] [&>[data-slot]~[data-slot]:not([data-slot=button-group])]:-ms-[var(--px-group-line,var(--px-border-width,2px))] [&>[data-slot]]:[--pxt-ro:2px]! [&>[data-slot]:not(#--)::before]:[inset-block:2px]! [&>[data-slot]:not(#--)::after]:[inset-block:2px]! [&>[data-slot]:first-child:not(#--)::before]:[inset-inline-start:2px]! [&>[data-slot]:first-child:not(#--)::after]:[inset-inline-start:2px]! [&>[data-slot]:not(:has(~[data-slot])):not(#--)::before]:[inset-inline-end:2px]! [&>[data-slot]:not(:has(~[data-slot])):not(#--)::after]:[inset-inline-end:2px]! [&>[data-slot]]:[--px-shape:none]! [&>[data-slot]]:[--pxt-face:initial]! [&>[data-slot]]:[clip-path:none]! [&>[data-slot]]:px-border-h-mid-rtl! [&>[data-slot]:first-child]:px-rounded-l-md! [&>[data-slot]:first-child]:px-border-h-end-rtl! [&>[data-slot]:not(:has(~[data-slot]))]:px-rounded-r-md! [&>[data-slot]:not(:has(~[data-slot]))]:px-border-r-md! [&>[data-slot]:first-child:not(:has(~[data-slot]))]:px-rounded-md! [&>[data-slot]:first-child:not(:has(~[data-slot]))]:px-border-md! [&>[data-slot]:focus-visible]:px-border-square! [&>[data-slot]:first-child:focus-visible]:px-border-l-md! [&>[data-slot]:not(:has(~[data-slot])):focus-visible]:px-border-r-md! [&>[data-slot]:first-child:not(:has(~[data-slot])):focus-visible]:px-border-md! [&>.px-rounded-sm[data-slot]:first-child]:px-rounded-l-sm! [&>.px-rounded-sm[data-slot]:first-child]:px-border-h-end-sm-rtl! [&>.px-rounded-sm[data-slot]:not(:has(~[data-slot]))]:px-rounded-r-sm! [&>.px-rounded-sm[data-slot]:not(:has(~[data-slot]))]:px-border-r-sm! [&>.px-rounded-sm[data-slot]:first-child:not(:has(~[data-slot]))]:px-rounded-sm! [&>.px-rounded-sm[data-slot]:first-child:not(:has(~[data-slot]))]:px-border-sm! [&>.px-rounded-sm[data-slot]:first-child:focus-visible]:px-border-l-sm! [&>.px-rounded-sm[data-slot]:not(:has(~[data-slot])):focus-visible]:px-border-r-sm! [&>.px-rounded-sm[data-slot]:first-child:not(:has(~[data-slot])):focus-visible]:px-border-sm! rtl:[&>[data-slot]]:px-border-h-mid! rtl:[&>[data-slot]:first-child]:px-rounded-r-md! rtl:[&>[data-slot]:first-child]:px-border-h-end! rtl:[&>[data-slot]:not(:has(~[data-slot]))]:px-rounded-l-md! rtl:[&>[data-slot]:not(:has(~[data-slot]))]:px-border-l-md! rtl:[&>[data-slot]:first-child:focus-visible]:px-border-r-md! rtl:[&>[data-slot]:not(:has(~[data-slot])):focus-visible]:px-border-l-md! rtl:[&>.px-rounded-sm[data-slot]:first-child]:px-rounded-r-sm! rtl:[&>.px-rounded-sm[data-slot]:first-child]:px-border-h-end-sm! rtl:[&>.px-rounded-sm[data-slot]:not(:has(~[data-slot]))]:px-rounded-l-sm! rtl:[&>.px-rounded-sm[data-slot]:not(:has(~[data-slot]))]:px-border-l-sm! rtl:[&>.px-rounded-sm[data-slot]:first-child:focus-visible]:px-border-r-sm! rtl:[&>.px-rounded-sm[data-slot]:not(:has(~[data-slot])):focus-visible]:px-border-l-sm!",
        vertical:
          "flex-col [&>[data-slot]]:[--px-shape:none]! [&>[data-slot]]:[--pxt-face:initial]! [&>[data-slot]]:[clip-path:none]! [&>[data-slot]]:px-border-v-mid! [&>[data-slot]:first-child]:px-rounded-t-md! [&>[data-slot]:first-child]:px-border-t-md! [&>[data-slot]:not(:has(~[data-slot]))]:px-rounded-b-md! [&>[data-slot]:not(:has(~[data-slot]))]:px-border-v-end! [&>[data-slot]:first-child:not(:has(~[data-slot]))]:px-rounded-md! [&>[data-slot]:first-child:not(:has(~[data-slot]))]:px-border-md! [&>[data-slot]:focus-visible]:px-border-square! [&>[data-slot]:first-child:focus-visible]:px-border-t-md! [&>[data-slot]:not(:has(~[data-slot])):focus-visible]:px-border-b-md! [&>[data-slot]:first-child:not(:has(~[data-slot])):focus-visible]:px-border-md! [&>.px-rounded-sm[data-slot]:first-child]:px-rounded-t-sm! [&>.px-rounded-sm[data-slot]:first-child]:px-border-t-sm! [&>.px-rounded-sm[data-slot]:not(:has(~[data-slot]))]:px-rounded-b-sm! [&>.px-rounded-sm[data-slot]:not(:has(~[data-slot]))]:px-border-v-end-sm! [&>.px-rounded-sm[data-slot]:first-child:not(:has(~[data-slot]))]:px-rounded-sm! [&>.px-rounded-sm[data-slot]:first-child:not(:has(~[data-slot]))]:px-border-sm! [&>.px-rounded-sm[data-slot]:first-child:focus-visible]:px-border-t-sm! [&>.px-rounded-sm[data-slot]:not(:has(~[data-slot])):focus-visible]:px-border-b-sm! [&>.px-rounded-sm[data-slot]:first-child:not(:has(~[data-slot])):focus-visible]:px-border-sm!",
      },
    },
    defaultVariants: {
      orientation: "horizontal",
    },
  }
);

function ButtonGroup({
  className,
  orientation,
  ...props
}: React.ComponentProps<"div"> & VariantProps<typeof buttonGroupVariants>) {
  return (
    <div
      role="group"
      data-slot="button-group"
      data-orientation={orientation}
      className={cn(buttonGroupVariants({ orientation }), className)}
      {...props}
    />
  );
}

// Its fill is px-ring's face (--px-bg), not a background, so a group can
// draw it 2px in with the border, like a button's.
function ButtonGroupText({
  className,
  render,
  ...props
}: useRender.ComponentProps<"div">) {
  return useRender({
    defaultTagName: "div",
    props: mergeProps<"div">(
      {
        className: cn(
          "flex min-w-0 items-center gap-2 px-rounded-md px-border-md px-ring [--pixel-size:4px] [--px-border-color:var(--input)] [--px-bg:var(--muted)] [--px-face-offset:0px] px-2.5 text-sm wrap-anywhere [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4",
          className
        ),
      },
      props
    ),
    render,
    state: {
      slot: "button-group-text",
    },
  });
}

export { ButtonGroup, ButtonGroupText, buttonGroupVariants };
