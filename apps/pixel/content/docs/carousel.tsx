import { CarouselApiDemo } from "@/components/docs/examples/carousel-api-demo";
import { CarouselOrientationDemo } from "@/components/docs/examples/carousel-orientation-demo";
import { CarouselPluginDemo } from "@/components/docs/examples/carousel-plugin-demo";
import { CarouselRtlDemo } from "@/components/docs/examples/carousel-rtl-demo";
import { CarouselSizeDemo } from "@/components/docs/examples/carousel-size-demo";
import { CarouselSpacingDemo } from "@/components/docs/examples/carousel-spacing-demo";
import { RtlPreview } from "@/components/docs/language-selector";
import { Card, CardContent } from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import type { DocVariant } from "@/content/docs/registry";

export const title = "Carousel";
export const description =
  "A carousel with motion and swipe built using Embla.";

export const links = {
  shadcn: "https://ui.shadcn.com/docs/components/carousel",
};

const slides = [1, 2, 3, 4, 5];

export const variants: DocVariant[] = [
  {
    code: `import { Card, CardContent } from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

const slides = [1, 2, 3, 4, 5];

export function CarouselDemo() {
  return (
    <Carousel className="w-full max-w-40">
      <CarouselContent>
        {slides.map((slide) => (
          <CarouselItem key={slide}>
            <Card>
              <CardContent className="flex aspect-square items-center justify-center p-3">
                <span className="font-medium text-2xl">{slide}</span>
              </CardContent>
            </Card>
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious />
      <CarouselNext />
    </Carousel>
  );
}`,
    description: "Swipe or use the arrow buttons to move between slides.",
    id: "default",
    preview: (
      <Carousel className="w-full max-w-40">
        <CarouselContent>
          {slides.map((slide) => (
            <CarouselItem key={slide}>
              <Card>
                <CardContent className="flex aspect-square items-center justify-center p-3">
                  <span className="font-medium text-2xl">{slide}</span>
                </CardContent>
              </Card>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious />
        <CarouselNext />
      </Carousel>
    ),
    title: "Default",
  },
  {
    description:
      "To set the size of the items, you can use the basis utility class on the <CarouselItem />.",
    id: "size",
    preview: <CarouselSizeDemo />,
    source: "carousel-size-demo",
    title: "Sizes",
  },
  {
    description:
      "To set the spacing between the items, we use a pl-[VALUE] utility on the <CarouselItem /> and a negative -ml-[VALUE] on the <CarouselContent />.",
    id: "spacing",
    preview: <CarouselSpacingDemo />,
    source: "carousel-spacing-demo",
    title: "Spacing",
  },
  {
    description:
      "Use the orientation prop to set the orientation of the carousel.",
    id: "orientation",
    preview: <CarouselOrientationDemo />,
    source: "carousel-orientation-demo",
    title: "Orientation",
  },
  {
    description:
      "Use a state and the setApi prop to get an instance of the carousel API.",
    id: "api",
    preview: <CarouselApiDemo />,
    source: "carousel-api-demo",
    title: "API",
  },
  {
    description:
      "To enable RTL support in shadcn/ui, see the RTL configuration guide.",
    id: "rtl",
    preview: (
      <RtlPreview>
        <CarouselRtlDemo />
      </RtlPreview>
    ),
    source: "carousel-rtl-demo",
    title: "RTL",
  },
  {
    description: "You can use the plugins prop to add plugins to the carousel.",
    id: "plugin",
    preview: <CarouselPluginDemo />,
    source: "carousel-plugin-demo",
    title: "Plugins",
  },
];
