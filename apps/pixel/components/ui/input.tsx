import { Input as InputPrimitive } from "@base-ui/react/input";
import * as React from "react";

import { cn } from "@/lib/utils";

// The text sits half a spacing step further in than the corner is deep (the
// picked shape's pixels per corner, --pxt-md-n, times --px), at least px-3, so
// a big corner never crowds it.
function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <div
      data-slot="input-wrapper"
      className={cn(
        "px-rounded-md px-border-md [--pixel-size:4px] [--px-border-color:var(--input)] has-[input:focus-visible]:[--px-border-color:var(--ring)] has-[input:disabled]:opacity-50 has-[input[aria-invalid=true]]:[--px-border-color:var(--destructive)]",
        className
      )}
    >
      <InputPrimitive
        type={type}
        data-slot="input"
        className="h-9 w-full min-w-0 bg-transparent text-ellipsis px-[max(--spacing(3),calc(var(--px)*var(--pxt-md-n,3)_+_--spacing(0.5)))] py-1 text-base transition-[color] outline-none file:me-3 file:inline-flex file:h-7 file:border-0 file:border-e-(length:--px) file:border-border file:bg-transparent file:pe-3 file:text-sm file:text-foreground placeholder:text-muted-foreground disabled:pointer-events-none disabled:cursor-not-allowed md:text-sm"
        {...props}
      />
    </div>
  );
}

export { Input };
