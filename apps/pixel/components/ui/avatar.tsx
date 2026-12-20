"use client";

import { Avatar as AvatarPrimitive } from "@base-ui/react/avatar";
import * as React from "react";

import { cn } from "@/lib/utils";

function Avatar({
  className,
  size = "default",
  ...props
}: AvatarPrimitive.Root.Props & {
  size?: "default" | "sm" | "lg";
}) {
  // The border is drawn over the image (before:z-1), blended into it like
  // shadcn/ui's overlay border. Its colour and offset are set here so they
  // aren't inherited from a px-border parent (a Button, an Item).
  // --avatar-px is the corner step, which AvatarBadge stays clear of.
  return (
    <AvatarPrimitive.Root
      data-slot="avatar"
      data-size={size}
      className={cn(
        "group/avatar relative flex size-8 shrink-0 px-rounded-sm px-border-sm [--pixel-size:2px] [--px-border-width:1px] [--px-border-color:var(--border)] [--px-border-offset:0px] [--avatar-px:var(--px)] select-none before:z-1 before:mix-blend-darken data-[size=lg]:size-10 data-[size=lg]:[--pixel-size:3px] data-[size=sm]:size-6 data-[size=sm]:[--pixel-size:1px] dark:before:mix-blend-lighten",
        className
      )}
      {...props}
    />
  );
}

function AvatarImage({ className, ...props }: AvatarPrimitive.Image.Props) {
  return (
    <AvatarPrimitive.Image
      data-slot="avatar-image"
      className={cn(
        "relative aspect-square size-full [clip-path:var(--px-shape)] object-cover",
        className
      )}
      {...props}
    />
  );
}

function AvatarFallback({
  className,
  ...props
}: AvatarPrimitive.Fallback.Props) {
  return (
    <AvatarPrimitive.Fallback
      data-slot="avatar-fallback"
      className={cn(
        "relative flex size-full items-center justify-center [clip-path:var(--px-shape)] bg-muted text-sm text-muted-foreground group-data-[size=sm]/avatar:text-xs",
        className
      )}
      {...props}
    />
  );
}

function AvatarBadge({ className, ...props }: React.ComponentProps<"span">) {
  // Sits one corner step in from the avatar's corner, which would cut it
  // off. Too small for a picked pixel size: it keeps its own on itself and
  // its border.
  return (
    <span
      data-slot="avatar-badge"
      className={cn(
        "absolute! end-(--avatar-px) bottom-(--avatar-px) z-10 inline-flex items-center justify-center px-rounded-sm px-border-sm [--pixel-size:1px] [--px-size-override:initial] [&::before]:[--px-size-override:initial] [--px-border-color:var(--background)] [--px-border-offset:0px] [--px-border-width:2px] bg-primary text-primary-foreground bg-blend-color select-none",
        "group-data-[size=sm]/avatar:size-2 group-data-[size=sm]/avatar:[&>svg]:hidden",
        "group-data-[size=default]/avatar:size-2.5 group-data-[size=default]/avatar:[&>svg]:size-2",
        "group-data-[size=lg]/avatar:size-3 group-data-[size=lg]/avatar:[&>svg]:size-2",
        className
      )}
      {...props}
    />
  );
}

function AvatarGroup({ className, ...props }: React.ComponentProps<"div">) {
  // Each avatar sits on a plate in the page colour, with its image and
  // border two pixels in, so the plate's edge parts it from the next one.
  return (
    <div
      data-slot="avatar-group"
      className={cn(
        "group/avatar-group flex -space-x-2 *:data-[slot=avatar]:bg-background *:data-[slot=avatar]:p-[2px] *:data-[slot=avatar]:[--px-border-offset:2px]",
        className
      )}
      {...props}
    />
  );
}

function AvatarGroupCount({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="avatar-group-count"
      className={cn(
        "relative isolate flex h-8 min-w-8 w-auto shrink-0 items-center justify-center px-1.5 px-rounded-sm px-border-sm [--pixel-size:2px] [--px-border-offset:2px] [--px-border-width:1px] [--px-border-color:var(--border)] bg-background text-sm text-muted-foreground tabular-nums before:mix-blend-darken after:absolute after:inset-[2px] after:-z-10 after:bg-muted after:content-[''] after:[clip-path:var(--px-shape)] group-has-data-[size=lg]/avatar-group:h-10 group-has-data-[size=lg]/avatar-group:min-w-10 group-has-data-[size=lg]/avatar-group:[--pixel-size:3px] group-has-data-[size=sm]/avatar-group:h-6 group-has-data-[size=sm]/avatar-group:min-w-6 group-has-data-[size=sm]/avatar-group:[--pixel-size:1px] [&>svg]:size-4 group-has-data-[size=lg]/avatar-group:[&>svg]:size-5 group-has-data-[size=sm]/avatar-group:[&>svg]:size-3 dark:before:mix-blend-lighten",
        className
      )}
      {...props}
    />
  );
}

export {
  Avatar,
  AvatarBadge,
  AvatarFallback,
  AvatarGroup,
  AvatarGroupCount,
  AvatarImage,
};
