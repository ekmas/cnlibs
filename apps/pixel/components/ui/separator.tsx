"use client";

import { Separator as SeparatorPrimitive } from "@base-ui/react/separator";

import { cn } from "@/lib/utils";

function Separator({
  className,
  orientation = "horizontal",
  ...props
}: SeparatorPrimitive.Props) {
  return (
    <SeparatorPrimitive
      data-slot="separator"
      orientation={orientation}
      className={cn(
        "shrink-0 px-line bg-border data-horizontal:h-(--px) data-horizontal:px-line-b data-vertical:px-line-l data-horizontal:w-full data-vertical:w-(--px) data-vertical:self-stretch",
        className
      )}
      {...props}
    />
  );
}

export { Separator };
