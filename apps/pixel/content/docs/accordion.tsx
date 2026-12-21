import { AccordionBasicDemo } from "@/components/docs/examples/accordion-basic-demo";
import { AccordionBordersDemo } from "@/components/docs/examples/accordion-borders-demo";
import { AccordionCardDemo } from "@/components/docs/examples/accordion-card-demo";
import { AccordionDemo } from "@/components/docs/examples/accordion-demo";
import { AccordionDisabledDemo } from "@/components/docs/examples/accordion-disabled-demo";
import { AccordionMultipleDemo } from "@/components/docs/examples/accordion-multiple-demo";
import { AccordionRtlDemo } from "@/components/docs/examples/accordion-rtl-demo";
import { RtlPreview } from "@/components/docs/language-selector";
import type { DocVariant } from "@/content/docs/registry";

export const title = "Accordion";
export const description =
  "A vertically stacked set of interactive headings that each reveal a section of content.";

export const links = {
  shadcn: "https://ui.shadcn.com/docs/components/accordion",
};

export const variants: DocVariant[] = [
  {
    description:
      "Only one item can be open at a time. Set defaultValue to open an item on load.",
    id: "default",
    preview: <AccordionDemo />,
    source: "accordion-demo",
    title: "Default",
  },
  {
    description:
      "A basic accordion that shows one item at a time. The first item is open by default.",
    id: "basic",
    preview: <AccordionBasicDemo />,
    source: "accordion-basic-demo",
    title: "Basic",
  },
  {
    description:
      "Use the multiple prop to allow multiple items to be open at the same time.",
    id: "multiple",
    preview: <AccordionMultipleDemo />,
    source: "accordion-multiple-demo",
    title: "Multiple",
  },
  {
    description:
      "Use the disabled prop on AccordionItem to disable individual items.",
    id: "disabled",
    preview: <AccordionDisabledDemo />,
    source: "accordion-disabled-demo",
    title: "Disabled",
  },
  {
    description:
      "Frame each AccordionItem like a vertical button group: px-border-t-md on the first, px-border-v-mid in between and px-border-v-end on the last, so the lines between items are the frame's own pixel border. The line above an item belongs to the item before it, so every item after the first takes the line's width off its top padding to keep the padding even.",
    id: "borders",
    preview: <AccordionBordersDemo />,
    source: "accordion-borders-demo",
    title: "Borders",
  },
  {
    description: "Wrap the Accordion in a Card component.",
    id: "card",
    preview: <AccordionCardDemo />,
    source: "accordion-card-demo",
    title: "Card",
  },
  {
    description:
      "To enable RTL support in shadcn/ui, see the RTL configuration guide.",
    id: "rtl",
    preview: (
      <RtlPreview>
        <AccordionRtlDemo />
      </RtlPreview>
    ),
    source: "accordion-rtl-demo",
    title: "RTL",
  },
];
