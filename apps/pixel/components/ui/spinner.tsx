import { cn } from "@/lib/utils";

// The 12 pixels of a hollow ring on a 5x5 grid (the corners and the middle
// left out), in order around it. Each one fades out over a trailing tail (see
// animate-pixel-spin-dot), and the negative animation-delay staggers them so
// the lit pixels read as one line sweeping counter-clockwise around the ring.
// They're rects in one SVG with crisp edges, so neighbours always meet on a
// whole device pixel: as a grid of boxes, a size like size-3 (fractional
// cells) left faint gaps between them. The pixels take the text colour
// (currentColor), like an icon.
const SPINNER_PIXELS = [
  { x: 1, y: 0, delay: "-825ms" },
  { x: 2, y: 0, delay: "-750ms" },
  { x: 3, y: 0, delay: "-675ms" },
  { x: 0, y: 1, delay: "0ms" },
  { x: 4, y: 1, delay: "-600ms" },
  { x: 0, y: 2, delay: "-75ms" },
  { x: 4, y: 2, delay: "-525ms" },
  { x: 0, y: 3, delay: "-150ms" },
  { x: 4, y: 3, delay: "-450ms" },
  { x: 1, y: 4, delay: "-225ms" },
  { x: 2, y: 4, delay: "-300ms" },
  { x: 3, y: 4, delay: "-375ms" },
] as const;

function Spinner({ className, ...props }: React.ComponentProps<"svg">) {
  return (
    <svg
      data-slot="spinner"
      role="status"
      aria-label="Loading"
      viewBox="0 0 5 5"
      shapeRendering="crispEdges"
      className={cn("size-5 shrink-0", className)}
      {...props}
    >
      {SPINNER_PIXELS.map((pixel) => (
        <rect
          className="animate-pixel-spin-dot"
          fill="currentColor"
          height={1}
          key={`${pixel.x}-${pixel.y}`}
          style={{ animationDelay: pixel.delay }}
          width={1}
          x={pixel.x}
          y={pixel.y}
        />
      ))}
    </svg>
  );
}

export { Spinner };
