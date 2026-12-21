import { CircleCheckIcon, CircleIcon } from "lucide-react";
import { MarkerBorderDemo } from "@/components/docs/examples/marker-border-demo";
import { MarkerIconDemo } from "@/components/docs/examples/marker-icon-demo";
import { MarkerLinkButtonDemo } from "@/components/docs/examples/marker-link-button-demo";
import { MarkerShimmerDemo } from "@/components/docs/examples/marker-shimmer-demo";
import { MarkerStatusDemo } from "@/components/docs/examples/marker-status-demo";
import { MarkerVariantsDemo } from "@/components/docs/examples/marker-variants-demo";
import { Button } from "@/components/ui/button";
import { Marker, MarkerContent, MarkerIcon } from "@/components/ui/marker";
import type { DocVariant } from "@/content/docs/registry";

export const title = "Marker";
export const description =
  "A small marker for highlighting or annotating content.";

export const variants: DocVariant[] = [
  {
    code: `import { CircleCheckIcon, CircleIcon } from "lucide-react";
import { Marker, MarkerContent, MarkerIcon } from "@/components/ui/marker";

export function MarkerDemo() {
  return (
    <div className="flex w-full max-w-md flex-col gap-2">
      <Marker>
        <MarkerIcon>
          <CircleCheckIcon />
        </MarkerIcon>
        <MarkerContent>Order confirmed</MarkerContent>
      </Marker>
      <Marker>
        <MarkerIcon>
          <CircleIcon />
        </MarkerIcon>
        <MarkerContent>Preparing shipment</MarkerContent>
      </Marker>
    </div>
  );
}`,
    description: "Pair a MarkerIcon with MarkerContent to annotate a line.",
    id: "default",
    preview: (
      <div className="flex w-full max-w-md flex-col gap-2">
        <Marker>
          <MarkerIcon>
            <CircleCheckIcon />
          </MarkerIcon>
          <MarkerContent>Order confirmed</MarkerContent>
        </Marker>
        <Marker>
          <MarkerIcon>
            <CircleIcon />
          </MarkerIcon>
          <MarkerContent>Preparing shipment</MarkerContent>
        </Marker>
      </div>
    ),
    title: "Default",
  },
  {
    code: `import { Button } from "@/components/ui/button";
import { Marker, MarkerContent } from "@/components/ui/marker";

export function MarkerSeparatorDemo() {
  return (
    <div className="flex w-full max-w-xs flex-col gap-4">
      <Button className="w-full" variant="outline">
        Continue with Email
      </Button>
      <Marker variant="separator">
        <MarkerContent>OR</MarkerContent>
      </Marker>
      <Button className="w-full" variant="outline">
        Continue with Google
      </Button>
    </div>
  );
}`,
    description:
      "The separator variant draws a line on either side of the content, useful for dividing sections.",
    id: "separator",
    preview: (
      <div className="flex w-full max-w-xs flex-col gap-4">
        <Button className="w-full" variant="outline">
          Continue with Email
        </Button>
        <Marker variant="separator">
          <MarkerContent>OR</MarkerContent>
        </Marker>
        <Button className="w-full" variant="outline">
          Continue with Google
        </Button>
      </div>
    ),
    title: "Separator",
  },
  {
    description:
      "Use variant to switch between an inline marker, bordered row, and labeled separator.",
    id: "variants",
    preview: <MarkerVariantsDemo />,
    source: "marker-variants-demo",
    title: "Variants",
  },
  {
    description:
      'Set role="status" and include a Spinner for streaming or in-progress markers so updates are announced.',
    id: "status",
    preview: <MarkerStatusDemo />,
    source: "marker-status-demo",
    title: "Status",
  },
  {
    description:
      "Add the shimmer utility class to MarkerContent for an animated streaming-text effect. The utility ships with the shadcn package — see the shimmer docs for installation.",
    id: "shimmer",
    preview: <MarkerShimmerDemo />,
    source: "marker-shimmer-demo",
    title: "Shimmer",
  },
  {
    description:
      "Use the border variant for status rows that should keep the default marker alignment while separating the next row.",
    id: "border",
    preview: <MarkerBorderDemo />,
    source: "marker-border-demo",
    title: "Border",
  },
  {
    description:
      "Use MarkerIcon to render an icon alongside the content. Use flex-col to stack the icon above the content.",
    id: "icon",
    preview: <MarkerIconDemo />,
    source: "marker-icon-demo",
    title: "With Icon",
  },
  {
    description:
      "Turn a marker into a link or button with the render prop on Marker.",
    id: "link-button",
    preview: <MarkerLinkButtonDemo />,
    source: "marker-link-button-demo",
    title: "Links and Buttons",
  },
];
