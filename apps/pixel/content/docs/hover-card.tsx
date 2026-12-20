import { HoverCardRtlDemo } from "@/components/docs/examples/hover-card-rtl-demo";
import { HoverCardSidesDemo } from "@/components/docs/examples/hover-card-sides-demo";
import { RtlPreview } from "@/components/docs/language-selector";
import { Button } from "@/components/ui/button";
import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "@/components/ui/hover-card";
import type { DocVariant } from "@/content/docs/registry";

export const title = "Hover Card";
export const description =
  "For sighted users to preview content available behind a link.";

export const links = {
  shadcn: "https://ui.shadcn.com/docs/components/hover-card",
};

export const variants: DocVariant[] = [
  {
    code: `import { Button } from "@/components/ui/button";
import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "@/components/ui/hover-card";

export function HoverCardDemo() {
  return (
    <HoverCard>
      <HoverCardTrigger render={<Button variant="ghost">@pixel</Button>} />
      <HoverCardContent>
        <div className="flex flex-col gap-1">
          <p className="text-sm font-heading">@pixel</p>
          <p className="text-sm text-muted-foreground">
            Pixel-cornered components for React, built on Base UI.
          </p>
        </div>
      </HoverCardContent>
    </HoverCard>
  );
}`,
    description:
      "Hovering the trigger opens a preview card with additional content.",
    id: "default",
    preview: (
      <HoverCard>
        <HoverCardTrigger render={<Button variant="ghost">@pixel</Button>} />
        <HoverCardContent>
          <div className="flex flex-col gap-1">
            <p className="font-heading text-sm">@pixel</p>
            <p className="text-muted-foreground text-sm">
              Pixel-cornered components for React, built on Base UI.
            </p>
          </div>
        </HoverCardContent>
      </HoverCard>
    ),
    title: "Default",
  },
  {
    description: 'styleName="base-nova"',
    id: "sides",
    preview: <HoverCardSidesDemo />,
    source: "hover-card-sides-demo",
    title: "Sides",
  },
  {
    description:
      "To enable RTL support in shadcn/ui, see the RTL configuration guide.",
    id: "rtl",
    preview: (
      <RtlPreview>
        <HoverCardRtlDemo />
      </RtlPreview>
    ),
    source: "hover-card-rtl-demo",
    title: "RTL",
  },
];
