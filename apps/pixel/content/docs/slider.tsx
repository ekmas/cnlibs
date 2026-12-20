import { SliderControlledDemo } from "@/components/docs/examples/slider-controlled-demo";
import { SliderDisabledDemo } from "@/components/docs/examples/slider-disabled-demo";
import { SliderMultipleDemo } from "@/components/docs/examples/slider-multiple-demo";
import { SliderRtlDemo } from "@/components/docs/examples/slider-rtl-demo";
import { SliderVerticalDemo } from "@/components/docs/examples/slider-vertical-demo";
import { RtlPreview } from "@/components/docs/language-selector";
import { Slider } from "@/components/ui/slider";
import type { DocVariant } from "@/content/docs/registry";

export const title = "Slider";
export const description =
  "An input where the user selects a value from within a given range.";

export const links = {
  shadcn: "https://ui.shadcn.com/docs/components/slider",
};

export const variants: DocVariant[] = [
  {
    code: `import { Slider } from "@/components/ui/slider";

export function SliderDemo() {
  return <Slider className="w-full max-w-md" defaultValue={[50]} />;
}`,
    description: "A single thumb slider with an uncontrolled default value.",
    id: "default",
    preview: <Slider className="w-full max-w-md" defaultValue={[50]} />,
    title: "Default",
  },
  {
    code: `import { Slider } from "@/components/ui/slider";

export function SliderRangeDemo() {
  return <Slider className="w-full max-w-md" defaultValue={[25, 75]} />;
}`,
    description:
      "Pass an array with two values to render a range slider with two thumbs.",
    id: "range",
    preview: <Slider className="w-full max-w-md" defaultValue={[25, 75]} />,
    title: "Range",
  },
  {
    description: "Use an array with multiple values for multiple thumbs.",
    id: "multiple",
    preview: <SliderMultipleDemo />,
    source: "slider-multiple-demo",
    title: "Multiple Thumbs",
  },
  {
    description: 'Use orientation="vertical" for a vertical slider.',
    id: "vertical",
    preview: <SliderVerticalDemo />,
    source: "slider-vertical-demo",
    title: "Vertical",
  },
  {
    id: "controlled",
    preview: <SliderControlledDemo />,
    source: "slider-controlled-demo",
    title: "Controlled",
  },
  {
    description: "Use the disabled prop to disable the slider.",
    id: "disabled",
    preview: <SliderDisabledDemo />,
    source: "slider-disabled-demo",
    title: "Disabled",
  },
  {
    description:
      "To enable RTL support in shadcn/ui, see the RTL configuration guide.",
    id: "rtl",
    preview: (
      <RtlPreview>
        <SliderRtlDemo />
      </RtlPreview>
    ),
    source: "slider-rtl-demo",
    title: "RTL",
  },
];
