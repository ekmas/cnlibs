import { Slider as SliderPrimitive } from "@base-ui/react/slider";

import { cn } from "@/lib/utils";

// Out-of-range values would draw the range and thumb past the track.
function clampValue(
  input: SliderPrimitive.Root.Props["value"],
  min: number,
  max: number
) {
  if (input === undefined) {
    return input;
  }
  if (typeof input === "number") {
    return Math.min(Math.max(input, min), max);
  }
  return input.map((item) => Math.min(Math.max(item, min), max));
}

function Slider({
  className,
  defaultValue,
  value,
  min = 0,
  max = 100,
  ...props
}: SliderPrimitive.Root.Props) {
  const clampedValue = clampValue(value, min, max);
  const clampedDefault = clampValue(defaultValue, min, max);
  const _values = Array.isArray(clampedValue)
    ? clampedValue
    : Array.isArray(clampedDefault)
      ? clampedDefault
      : [min, max];

  return (
    <SliderPrimitive.Root
      className={cn("data-horizontal:w-full data-vertical:h-full", className)}
      data-slot="slider"
      defaultValue={clampedDefault}
      value={clampedValue}
      min={min}
      max={max}
      thumbAlignment="edge"
      {...props}
    >
      <SliderPrimitive.Control className="relative flex w-full touch-none items-center select-none data-disabled:opacity-50 data-vertical:h-full data-vertical:min-h-40 data-vertical:w-auto data-vertical:flex-col">
        <SliderPrimitive.Track
          data-slot="slider-track"
          className="relative grow overflow-hidden px-rounded-sm [--pixel-size:1px] [--px-size-override:initial] bg-muted select-none data-horizontal:h-1.5 data-horizontal:w-full data-vertical:h-full data-vertical:w-1.5"
        >
          <SliderPrimitive.Indicator
            data-slot="slider-range"
            className="bg-primary select-none data-horizontal:h-full data-vertical:w-full"
          />
        </SliderPrimitive.Track>
        {/* The thumb is six 3px pixels across at any Size or picked pixel
            size (plus the focus ring's offset): a one-step corner, a border
            one pixel thick with square inner corners in every look (what
            pixel settings draw), and a 4x4 face. */}
        {Array.from({ length: _values.length }, (_, index) => (
          <SliderPrimitive.Thumb
            data-slot="slider-thumb"
            key={index}
            className="block size-[calc(var(--px)*6_+_var(--px-border-offset)*2)] shrink-0 px-rounded-sm px-border-sm px-ring [--pixel-size:3px] [--px-size-override:3px] [&::after]:[--px-size-override:3px] [&::before]:[--px-size-override:3px] [&::before]:[--pxs-iw:var(--px)] [&::before]:[--pxs-sm-itl:var(--px)_var(--px)] [&::before]:[--pxs-sm-itr:calc(100%_-_var(--px))_var(--px)] [&::before]:[--pxs-sm-ibr:calc(100%_-_var(--px))_calc(100%_-_var(--px))] [&::before]:[--pxs-sm-ibl:var(--px)_calc(100%_-_var(--px))] [--px-border-color:oklch(0.55_0_0)] [--px-bg:white] [--px-border-offset:2px] [--px-face-offset:2px] shadow-xs transition-colors select-none focus-visible:outline-hidden disabled:pointer-events-none disabled:opacity-50"
          />
        ))}
      </SliderPrimitive.Control>
    </SliderPrimitive.Root>
  );
}

export { Slider };
