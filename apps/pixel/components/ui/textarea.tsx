import * as React from "react";

import { cn } from "@/lib/utils";

// The resize grip (Chrome's ::-webkit-resizer) is drawn as pixels: two
// diagonal staircases of 3px squares in --muted-foreground, like the native
// grip, mirrored in RTL (where the grip sits in the bottom-left corner). Other
// browsers keep their own grip. The wrapper insets the textarea's end and
// bottom by the corner's depth, so the grip stays clear of the frame's steps.
function Textarea({ className, ...props }: React.ComponentProps<"textarea">) {
  return (
    <div
      data-slot="textarea-wrapper"
      className={cn(
        "w-full min-w-0 pe-[max(--spacing(1.5),calc(var(--px)*var(--pxt-md-n,3)))] pb-[max(--spacing(1.5),calc(var(--px)*var(--pxt-md-n,3)))] px-rounded-md px-border-md [--pixel-size:4px] [--px-border-color:var(--input)] has-[textarea:focus-visible]:[--px-border-color:var(--ring)] has-[textarea:disabled]:opacity-50 has-[textarea[aria-invalid=true]]:[--px-border-color:var(--destructive)]",
        className
      )}
    >
      <textarea
        data-slot="textarea"
        className="flex field-sizing-content min-h-16 w-full min-w-0 bg-transparent wrap-anywhere px-[max(--spacing(3),calc(var(--px)*var(--pxt-md-n,3)_+_--spacing(0.5)))] py-2 text-base transition-[color] outline-none placeholder:text-muted-foreground disabled:cursor-not-allowed md:text-sm [&::-webkit-resizer]:bg-transparent [&::-webkit-resizer]:bg-[linear-gradient(var(--muted-foreground),var(--muted-foreground)),linear-gradient(var(--muted-foreground),var(--muted-foreground)),linear-gradient(var(--muted-foreground),var(--muted-foreground)),linear-gradient(var(--muted-foreground),var(--muted-foreground)),linear-gradient(var(--muted-foreground),var(--muted-foreground)),linear-gradient(var(--muted-foreground),var(--muted-foreground)),linear-gradient(var(--muted-foreground),var(--muted-foreground)),linear-gradient(var(--muted-foreground),var(--muted-foreground))] [&::-webkit-resizer]:bg-size-[3px_3px] [&::-webkit-resizer]:bg-no-repeat [&::-webkit-resizer]:[background-position:right_0px_bottom_12px,right_3px_bottom_9px,right_6px_bottom_6px,right_9px_bottom_3px,right_12px_bottom_0px,right_0px_bottom_6px,right_3px_bottom_3px,right_6px_bottom_0px] rtl:[&::-webkit-resizer]:[background-position:left_0px_bottom_12px,left_3px_bottom_9px,left_6px_bottom_6px,left_9px_bottom_3px,left_12px_bottom_0px,left_0px_bottom_6px,left_3px_bottom_3px,left_6px_bottom_0px]"
        {...props}
      />
    </div>
  );
}

export { Textarea };
