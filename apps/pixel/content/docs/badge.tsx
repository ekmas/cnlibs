import { CheckIcon } from "lucide-react";
import { BadgeColorsDemo } from "@/components/docs/examples/badge-colors-demo";
import { BadgeLinkDemo } from "@/components/docs/examples/badge-link-demo";
import { BadgeRtlDemo } from "@/components/docs/examples/badge-rtl-demo";
import { BadgeSpinnerDemo } from "@/components/docs/examples/badge-spinner-demo";
import { BadgeVariantsDemo } from "@/components/docs/examples/badge-variants-demo";
import { RtlPreview } from "@/components/docs/language-selector";
import { Badge } from "@/components/ui/badge";
import type { DocVariant } from "@/content/docs/registry";

export const title = "Badge";
export const description =
  "Displays a badge or a component that looks like a badge.";

export const links = {
  shadcn: "https://ui.shadcn.com/docs/components/badge",
};

export const variants: DocVariant[] = [
  {
    code: `import { Badge } from "@/components/ui/badge";

export function BadgeDemo() {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <Badge>Default</Badge>
      <Badge variant="secondary">Secondary</Badge>
      <Badge variant="destructive">Destructive</Badge>
      <Badge variant="outline">Outline</Badge>
    </div>
  );
}`,
    description: "Badges come in a few variants to signal different states.",
    id: "default",
    preview: (
      <div className="flex flex-wrap items-center gap-2">
        <Badge>Default</Badge>
        <Badge variant="secondary">Secondary</Badge>
        <Badge variant="destructive">Destructive</Badge>
        <Badge variant="outline">Outline</Badge>
      </div>
    ),
    title: "Default",
  },
  {
    code: `import { CheckIcon } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export function BadgeWithIconDemo() {
  return (
    <Badge variant="secondary">
      <CheckIcon data-icon="inline-start" />
      Verified
    </Badge>
  );
}`,
    description: "Badges can include an inline icon before the label.",
    id: "with-icon",
    preview: (
      <Badge variant="secondary">
        <CheckIcon data-icon="inline-start" />
        Verified
      </Badge>
    ),
    title: "With Icon",
  },
  {
    description: "Use the variant prop to change the variant of the badge.",
    id: "variants",
    preview: <BadgeVariantsDemo />,
    source: "badge-variants-demo",
    title: "Variants",
  },
  {
    description:
      'You can render a spinner inside the badge. Remember to add the data-icon="inline-start" or data-icon="inline-end" prop to the spinner.',
    id: "spinner",
    preview: <BadgeSpinnerDemo />,
    source: "badge-spinner-demo",
    title: "With Spinner",
  },
  {
    description: "Use the render prop to render a link as a badge.",
    id: "link",
    preview: <BadgeLinkDemo />,
    source: "badge-link-demo",
    title: "Link",
  },
  {
    description:
      "You can customize the colors of a badge by adding custom classes such as bg-green-50 dark:bg-green-800 to the Badge component.",
    id: "colors",
    preview: <BadgeColorsDemo />,
    source: "badge-colors-demo",
    title: "Custom Colors",
  },
  {
    description:
      "To enable RTL support in shadcn/ui, see the RTL configuration guide.",
    id: "rtl",
    preview: (
      <RtlPreview>
        <BadgeRtlDemo />
      </RtlPreview>
    ),
    source: "badge-rtl-demo",
    title: "RTL",
  },
];
