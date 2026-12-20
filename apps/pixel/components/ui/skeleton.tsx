import { cn } from "@/lib/utils";

function Skeleton({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="skeleton"
      className={cn(
        "animate-pixel-skeleton bg-muted px-rounded-sm [--pixel-size:2px] [--px-size-override:initial]",
        className
      )}
      {...props}
    />
  );
}

export { Skeleton };
