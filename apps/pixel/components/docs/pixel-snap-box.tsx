"use client";

import { type ReactNode, useLayoutEffect, useRef } from "react";

// Ignore offsets smaller than this (in CSS px); they're already on the grid.
const EPSILON = 0.01;

// The classes of the pixel utilities that draw a shape (px-rounded-*,
// px-border-*, px-frame-*).
const DRAWS_PIXELS = /(^|\s)px-(rounded|border|frame)-/;

// Puts one element on the device-pixel grid: rounds its size up to whole
// device pixels if it draws a pixel shape (a text-sized width is usually
// fractional), then moves its top-left corner onto the grid with a relative
// offset, which doesn't change the layout around it.
function snapToDevicePixels(element: HTMLElement) {
  const { position } = getComputedStyle(element);
  if (position !== "static" && position !== "relative") {
    return;
  }
  const ratio = window.devicePixelRatio || 1;
  element.style.left = "";
  element.style.top = "";
  element.style.minWidth = "";
  element.style.minHeight = "";
  // Only an element that draws a pixel shape itself needs a whole size. A
  // wrapper (a flex row, a button group) is left at its size: a min-height
  // would stretch some of its items and not those with a fixed height.
  if (DRAWS_PIXELS.test(element.className)) {
    const size = element.getBoundingClientRect();
    const width = Math.ceil(size.width * ratio - EPSILON) / ratio;
    const height = Math.ceil(size.height * ratio - EPSILON) / ratio;
    if (width - size.width > EPSILON) {
      element.style.minWidth = `${width}px`;
    }
    if (height - size.height > EPSILON) {
      element.style.minHeight = `${height}px`;
    }
  }
  const { left, top } = element.getBoundingClientRect();
  const dx = Math.round(left * ratio) / ratio - left;
  const dy = Math.round(top * ratio) / ratio - top;
  if (Math.abs(dx) < EPSILON && Math.abs(dy) < EPSILON) {
    return;
  }
  if (position === "static") {
    element.style.position = "relative";
  }
  element.style.left = `${dx}px`;
  element.style.top = `${dy}px`;
}

/** A docs preview box that keeps its children on whole device pixels.
 * Centering a component whose width comes from its text puts it on a
 * fractional position, and the pixel corners and borders (clip-path and mask
 * shapes) then blur across two device pixels. */
export function PixelSnapBox({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const box = ref.current;
    if (!box) {
      return;
    }
    const snapChildren = () => {
      for (const child of box.children) {
        if (child instanceof HTMLElement) {
          snapToDevicePixels(child);
        }
      }
    };
    snapChildren();
    const resizeObserver = new ResizeObserver(snapChildren);
    resizeObserver.observe(box);
    // A snapped child's min-width/min-height holds it at its old size, so it
    // never reports shrinking and would stay stuck. Its own children aren't
    // held (an accordion's items shrink frame by frame as a panel closes),
    // and content that mounts later (a collapsible's panel) is caught when
    // it unmounts by the mutation observer.
    for (const child of box.children) {
      resizeObserver.observe(child);
      for (const grandchild of child.children) {
        resizeObserver.observe(grandchild);
      }
    }
    const mutationObserver = new MutationObserver(snapChildren);
    mutationObserver.observe(box, {
      characterData: true,
      childList: true,
      subtree: true,
    });
    document.fonts?.ready.then(snapChildren);
    return () => {
      resizeObserver.disconnect();
      mutationObserver.disconnect();
    };
  }, []);

  return (
    <div className={className} ref={ref}>
      {children}
    </div>
  );
}
