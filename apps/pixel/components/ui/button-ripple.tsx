"use client";

import { Button as ButtonPrimitive } from "@base-ui/react/button";
import { useEffect, useRef, useState } from "react";

// The ripple lives in its own client module so button.tsx needs no
// "use client": buttonVariants stays callable from Server Components, and
// only buttons that opt into effect="ripple" pull in this state.

// Where a press started, in viewport coordinates; null means the center
// (Enter/Space).
interface Ripple {
  clientX: number | null;
  clientY: number | null;
}

// The ripple grows one pixel ring per step, at an even pace: about GROW_MS
// over all its rings, each step kept between STEP_MIN_MS and STEP_MAX_MS so
// a small button still shows each ring and a wide one doesn't drag. Then it
// fades out over FADE_MS.
const GROW_MS = 325;
const STEP_MIN_MS = 12;
const STEP_MAX_MS = 30;
const FADE_MS = 175;

// One ripple at a time: presses while it is still running are ignored, so
// mashing the button can't stack ripples. The ref is the guard because
// several events can arrive before React re-renders with the new state.
function useRipple() {
  const [ripple, setRipple] = useState<Ripple | null>(null);
  const isRunning = useRef(false);

  const startRipple = (clientX: number | null, clientY: number | null) => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (isRunning.current || prefersReducedMotion) {
      return;
    }
    isRunning.current = true;
    setRipple({ clientX, clientY });
  };

  const endRipple = () => {
    isRunning.current = false;
    setRipple(null);
  };

  return { endRipple, ripple, startRipple };
}

// Draws the ripple on a canvas with one canvas pixel per button pixel (--px),
// scaled up with image-rendering: pixelated: a pixel circle that grows one
// whole pixel at a time from the press point, on the face's pixel grid.
function useRippleCanvas(ripple: Ripple | null, onEnd: () => void) {
  const layerRef = useRef<HTMLSpanElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const onEndRef = useRef(onEnd);
  onEndRef.current = onEnd;

  useEffect(() => {
    const layer = layerRef.current;
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!(ripple && layer && canvas && context)) {
      return;
    }
    // --px can hold an unresolved calc(), so measure it.
    const probe = document.createElement("span");
    probe.style.cssText = "position:absolute;width:var(--px)";
    layer.append(probe);
    const px = probe.getBoundingClientRect().width || 4;
    probe.remove();

    const rect = layer.getBoundingClientRect();
    const cols = Math.ceil(rect.width / px);
    const rows = Math.ceil(rect.height / px);
    canvas.width = cols;
    canvas.height = rows;
    canvas.style.width = `${cols * px}px`;
    canvas.style.height = `${rows * px}px`;
    const x = (ripple.clientX ?? rect.left + rect.width / 2) - rect.left;
    const y = (ripple.clientY ?? rect.top + rect.height / 2) - rect.top;
    const cx = Math.min(cols - 1, Math.max(0, Math.floor(x / px)));
    const cy = Math.min(rows - 1, Math.max(0, Math.floor(y / px)));
    // Far enough to cover the face's farthest corner.
    const reach =
      Math.hypot(Math.max(cx, cols - 1 - cx), Math.max(cy, rows - 1 - cy)) + 1;
    context.fillStyle = getComputedStyle(layer).color;

    const draw = (radius: number, alpha: number) => {
      context.clearRect(0, 0, cols, rows);
      context.globalAlpha = alpha;
      for (let row = 0; row < rows; row += 1) {
        const dy = row - cy;
        if (Math.abs(dy) <= radius) {
          const half = Math.floor(Math.sqrt(radius * radius - dy * dy));
          context.fillRect(cx - half, row, 2 * half + 1, 1);
        }
      }
    };

    const rings = Math.ceil(reach);
    const stepMs = Math.min(
      STEP_MAX_MS,
      Math.max(STEP_MIN_MS, GROW_MS / rings)
    );
    const growMs = rings * stepMs;
    const start = performance.now();
    let frame = 0;
    const tick = (now: number) => {
      const elapsed = now - start;
      if (elapsed >= growMs + FADE_MS) {
        onEndRef.current();
        return;
      }
      if (elapsed < growMs) {
        // A whole number of rings: the radius grows exactly one pixel per step.
        draw(Math.floor(elapsed / stepMs) + 0.5, 0.4);
      } else {
        const q = (elapsed - growMs) / FADE_MS;
        draw(rings + 0.5, 0.4 * (1 - q * q));
      }
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [ripple]);

  return { canvasRef, layerRef };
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
  const { canvasRef, layerRef } = useRippleCanvas(ripple, endRipple);

  return (
    <ButtonPrimitive
      onKeyDown={(event) => {
        onKeyDown?.(event);
        const isPress = event.key === "Enter" || event.key === " ";
        if (isPress && !event.repeat) {
          startRipple(null, null);
        }
      }}
      onPointerDown={(event) => {
        onPointerDown?.(event);
        if (event.button === 0) {
          startRipple(event.clientX, event.clientY);
        }
      }}
      {...props}
    >
      {children}
      {ripple && (
        // The layer clips the ripple to the face, so it never paints over
        // the border or focus ring around it.
        <span aria-hidden="true" className="px-ripple-layer" ref={layerRef}>
          <canvas
            className="px-ripple"
            data-slot="button-ripple"
            ref={canvasRef}
          />
        </span>
      )}
    </ButtonPrimitive>
  );
}

export { RippleButton };
