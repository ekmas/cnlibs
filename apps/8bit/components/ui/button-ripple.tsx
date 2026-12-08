"use client";

import { Button as ButtonPrimitive } from "@base-ui/react/button";
import { useRef, useState } from "react";

// The ripple lives in its own client module so button.tsx needs no
// "use client": buttonVariants stays callable from Server Components, and
// only buttons that opt into effect="ripple" pull in this state.

interface Ripple {
  size: number;
  x: number;
  y: number;
}

// One ripple at a time: presses while it is still running are ignored, so
// mashing the button can't stack ripples. The ref is the guard because
// several events can arrive before React re-renders with the new state.
function useRipple() {
  const [ripple, setRipple] = useState<Ripple | null>(null);
  const isRunning = useRef(false);

  // x/y are relative to the element. They are moved onto the face (inset
  // by --px-face-offset), and the ripple is sized to reach the face's
  // farthest corner so it always covers the whole face by the last frame.
  const startRipple = (element: HTMLElement, x: number, y: number) => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (isRunning.current || prefersReducedMotion) {
      return;
    }
    isRunning.current = true;
    const offset =
      Number.parseFloat(
        getComputedStyle(element).getPropertyValue("--px-face-offset")
      ) || 0;
    const { width, height } = element.getBoundingClientRect();
    const faceX = x - offset;
    const faceY = y - offset;
    const faceWidth = width - 2 * offset;
    const faceHeight = height - 2 * offset;
    const size =
      2 *
      Math.hypot(
        Math.max(faceX, faceWidth - faceX),
        Math.max(faceY, faceHeight - faceY)
      );
    setRipple({ size, x: faceX, y: faceY });
  };

  const endRipple = () => {
    isRunning.current = false;
    setRipple(null);
  };

  return { endRipple, ripple, startRipple };
}

// A Base UI button that renders a pixel ripple (px-ripple in globals.css)
// from the press point, or from the center for Enter/Space.
function RippleButton({
  children,
  onKeyDown,
  onPointerDown,
  ...props
}: ButtonPrimitive.Props) {
  const { endRipple, ripple, startRipple } = useRipple();

  return (
    <ButtonPrimitive
      onKeyDown={(event) => {
        onKeyDown?.(event);
        const isPress = event.key === "Enter" || event.key === " ";
        if (isPress && !event.repeat) {
          const { currentTarget } = event;
          startRipple(
            currentTarget,
            currentTarget.offsetWidth / 2,
            currentTarget.offsetHeight / 2
          );
        }
      }}
      onPointerDown={(event) => {
        onPointerDown?.(event);
        if (event.button === 0) {
          const { currentTarget } = event;
          const rect = currentTarget.getBoundingClientRect();
          startRipple(
            currentTarget,
            event.clientX - rect.left,
            event.clientY - rect.top
          );
        }
      }}
      {...props}
    >
      {children}
      {ripple && (
        // The layer clips the ripple to the face, so it never paints over
        // the border or focus ring around it.
        <span aria-hidden="true" className="px-ripple-layer">
          <span
            className="px-ripple"
            data-slot="button-ripple"
            onAnimationEnd={endRipple}
            style={{
              height: ripple.size,
              left: ripple.x,
              top: ripple.y,
              width: ripple.size,
            }}
          />
        </span>
      )}
    </ButtonPrimitive>
  );
}

export { RippleButton };
