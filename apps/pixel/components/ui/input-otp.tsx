"use client";

import { OTPInput, OTPInputContext } from "input-otp";
import * as React from "react";
import { cn } from "@/lib/utils";

// input-otp's default password manager strategy ("increase-width") probes
// for a manager's badge at the input's end, but its container ignores the
// pointer (pointer-events: none), so the probe always hits the hidden input,
// takes it for a badge and widens the input 40px past the slots. Inside a
// clipping parent (a Card) that overflow scrolled the parent's content
// sideways on focus, so it defaults to "none" here.
function InputOTP({
  className,
  containerClassName,
  pushPasswordManagerStrategy = "none",
  ...props
}: React.ComponentProps<typeof OTPInput> & {
  containerClassName?: string;
}) {
  return (
    <OTPInput
      data-slot="input-otp"
      containerClassName={cn(
        "cn-input-otp flex items-center has-disabled:opacity-50",
        containerClassName
      )}
      pushPasswordManagerStrategy={pushPasswordManagerStrategy}
      spellCheck={false}
      className={cn("disabled:cursor-not-allowed", className)}
      {...props}
    />
  );
}

// The slots join into one field: each overlaps the one before it by the
// border's width (--input-otp-line: one pixel with pixel settings, else
// --px-border-width) and leaves out the edge it shares with the next (the
// open -rtl frames in LTR, the plain ones in RTL, as in ButtonGroup), so each
// seam draws one line, not two. The active slot, raised above the others,
// takes the closed frame for its place so its ring-coloured border shows on
// all four sides.
function InputOTPGroup({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="input-otp-group"
      className={cn(
        "flex items-center [--input-otp-line:var(--pxt-on)_var(--px-size-override)] [&>[data-slot=input-otp-slot]]:[--pixel-size:3px] [&>[data-slot=input-otp-slot]~[data-slot=input-otp-slot]]:-ms-[var(--input-otp-line,var(--px-border-width,2px))] [&>[data-slot=input-otp-slot]]:px-border-h-mid-rtl [&>[data-slot=input-otp-slot]:first-child]:px-rounded-l-md [&>[data-slot=input-otp-slot]:first-child]:px-border-h-end-rtl [&>[data-slot=input-otp-slot]:not(:has(~[data-slot=input-otp-slot]))]:px-rounded-r-md [&>[data-slot=input-otp-slot]:not(:has(~[data-slot=input-otp-slot]))]:px-border-r-md [&>[data-slot=input-otp-slot]:first-child:not(:has(~[data-slot=input-otp-slot]))]:px-rounded-md [&>[data-slot=input-otp-slot]:first-child:not(:has(~[data-slot=input-otp-slot]))]:px-border-md [&>[data-slot=input-otp-slot][data-active=true]]:px-border-square [&>[data-slot=input-otp-slot]:first-child[data-active=true]]:px-border-l-md [&>[data-slot=input-otp-slot]:not(:has(~[data-slot=input-otp-slot]))[data-active=true]]:px-border-r-md [&>[data-slot=input-otp-slot]:first-child:not(:has(~[data-slot=input-otp-slot]))[data-active=true]]:px-border-md rtl:[&>[data-slot=input-otp-slot]]:px-border-h-mid rtl:[&>[data-slot=input-otp-slot]:first-child]:px-rounded-r-md rtl:[&>[data-slot=input-otp-slot]:first-child]:px-border-h-end rtl:[&>[data-slot=input-otp-slot]:not(:has(~[data-slot=input-otp-slot]))]:px-rounded-l-md rtl:[&>[data-slot=input-otp-slot]:not(:has(~[data-slot=input-otp-slot]))]:px-border-l-md rtl:[&>[data-slot=input-otp-slot]:first-child[data-active=true]]:px-border-r-md rtl:[&>[data-slot=input-otp-slot]:not(:has(~[data-slot=input-otp-slot]))[data-active=true]]:px-border-l-md has-aria-invalid:[&>[data-slot=input-otp-slot]]:[--px-border-color:var(--destructive)] has-aria-invalid:ring-3 has-aria-invalid:ring-destructive/20 dark:has-aria-invalid:ring-destructive/40",
        className
      )}
      {...props}
    />
  );
}

function InputOTPSlot({
  index,
  className,
  ...props
}: React.ComponentProps<"div"> & {
  index: number;
}) {
  const inputOTPContext = React.useContext(OTPInputContext);
  const { char, hasFakeCaret, isActive } = inputOTPContext?.slots[index] ?? {};

  // Drawn like Input, by the frame alone: the group gives its end slots a
  // pixel shape (px-rounded-l/r-md), whose own mask cut the pixel type's
  // holes into their frame a second time, while the middle slots, with only
  // the open frame, kept the frame's single mask, so their border looked
  // solid and brighter than the ends'. [--pxt-holes:initial] turns the
  // slot's own mask off (the frame's ::before keeps its holes; the flag isn't
  // inherited), as for every bordered element. No fill or shadow either, like
  // Input.
  return (
    <div
      data-slot="input-otp-slot"
      data-active={isActive}
      className={cn(
        "relative flex size-9 items-center justify-center [--px-border-color:var(--input)] [--pxt-holes:initial] text-sm transition-all outline-none aria-invalid:[--px-border-color:var(--destructive)] data-[active=true]:z-10 data-[active=true]:[--px-border-color:var(--ring)] data-[active=true]:aria-invalid:[--px-border-color:var(--destructive)]",
        className
      )}
      {...props}
    >
      {char}
      {hasFakeCaret && (
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <div className="h-4 w-px animate-caret-blink bg-foreground duration-1000" />
        </div>
      )}
    </div>
  );
}

// A dash on the slots' pixel grid (px-line, --pixel-size 3px): one pixel
// thick, three long, and two pixels from the groups on either side.
function InputOTPSeparator({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="input-otp-separator"
      className={cn(
        "mx-[calc(var(--px)*2)] h-(--px) w-[calc(var(--px)*3)] shrink-0 px-line px-line-b [--pixel-size:3px] bg-current",
        className
      )}
      role="separator"
      {...props}
    />
  );
}

export { InputOTP, InputOTPGroup, InputOTPSeparator, InputOTPSlot };
