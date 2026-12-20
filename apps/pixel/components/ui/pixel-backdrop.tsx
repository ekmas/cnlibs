"use client";

import * as React from "react";

// Size of one backdrop pixel, in CSS px.
const CELL = 8;

/**
 * A pixelated backdrop for modal overlays: blurs what's behind the overlay,
 * then samples it once per CELL x CELL block and fills the block with that
 * color. Returns the overlay's style plus the SVG filter it points at, which
 * has to render inside the overlay (it's referenced by id).
 *
 * Browsers that can't use an SVG filter as a backdrop-filter drop the
 * declaration and keep the overlay's backdrop-blur-xs class.
 */
function usePixelBackdrop() {
  const id = `px-backdrop-${React.useId().replace(/[^\w-]/g, "")}`;
  const half = CELL / 2;

  return {
    filter: (
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute size-0 overflow-hidden"
        focusable="false"
      >
        <filter
          colorInterpolationFilters="sRGB"
          height="100%"
          id={id}
          primitiveUnits="userSpaceOnUse"
          width="100%"
          x="0"
          y="0"
        >
          <feGaussianBlur result="soft" stdDeviation={half} />
          <feFlood height="1" width="1" x={half} y={half} />
          <feComposite height={CELL} width={CELL} />
          <feTile result="grid" />
          <feComposite in="soft" in2="grid" operator="in" />
          <feMorphology operator="dilate" radius={half} />
        </filter>
      </svg>
    ),
    style: { backdropFilter: `url(#${id})` } satisfies React.CSSProperties,
  };
}

export { usePixelBackdrop };
