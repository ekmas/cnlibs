import { BubbleAlignmentDemo } from "@/components/docs/examples/bubble-alignment-demo";
import { BubbleCollapsibleDemo } from "@/components/docs/examples/bubble-collapsible-demo";
import { BubbleGroupDemo } from "@/components/docs/examples/bubble-group-demo";
import { BubbleLinkButtonDemo } from "@/components/docs/examples/bubble-link-button-demo";
import { BubblePopoverDemo } from "@/components/docs/examples/bubble-popover-demo";
import { BubbleTooltipDemo } from "@/components/docs/examples/bubble-tooltip-demo";
import { BubbleVariantsDemo } from "@/components/docs/examples/bubble-variants-demo";
import {
  Bubble,
  BubbleContent,
  BubbleGroup,
  BubbleReactions,
} from "@/components/ui/bubble";
import type { DocVariant } from "@/content/docs/registry";

export const title = "Bubble";
export const description =
  "A chat bubble for displaying messages in a conversation.";

export const variants: DocVariant[] = [
  {
    code: `import { Bubble, BubbleContent, BubbleGroup } from "@/components/ui/bubble";

export function BubbleDemo() {
  return (
    <BubbleGroup className="w-full max-w-md">
      <Bubble align="start" variant="secondary">
        <BubbleContent>
          Hey! Are we still on for the demo tomorrow?
        </BubbleContent>
      </Bubble>
      <Bubble align="end">
        <BubbleContent>Yes, 10am works for me.</BubbleContent>
      </Bubble>
    </BubbleGroup>
  );
}`,
    description:
      "Align bubbles to start or end to represent the two sides of a conversation.",
    id: "default",
    preview: (
      <BubbleGroup className="w-full max-w-md">
        <Bubble align="start" variant="secondary">
          <BubbleContent>
            Hey! Are we still on for the demo tomorrow?
          </BubbleContent>
        </Bubble>
        <Bubble align="end">
          <BubbleContent>Yes, 10am works for me.</BubbleContent>
        </Bubble>
      </BubbleGroup>
    ),
    title: "Default",
  },
  {
    code: `import {
  Bubble,
  BubbleContent,
  BubbleReactions,
} from "@/components/ui/bubble";

export function BubbleWithReactionsDemo() {
  return (
    <Bubble align="start" className="mb-3" variant="secondary">
      <BubbleContent>Nice work on the release!</BubbleContent>
      <BubbleReactions>🎉 2</BubbleReactions>
    </Bubble>
  );
}`,
    description: "Attach a reactions pill to the bottom of a bubble.",
    id: "with-reactions",
    preview: (
      <Bubble align="start" className="mb-3" variant="secondary">
        <BubbleContent>Nice work on the release!</BubbleContent>
        <BubbleReactions>🎉 2</BubbleReactions>
      </Bubble>
    ),
    title: "With Reactions",
  },
  {
    description:
      "Use align on Bubble to align the bubble to the start or end of the conversation.",
    id: "alignment",
    preview: <BubbleAlignmentDemo />,
    source: "bubble-alignment-demo",
    title: "Alignment",
  },
  {
    description:
      "Use BubbleGroup to group consecutive bubbles from the same sender. Note the align prop should be set on the Bubble component itself, not the BubbleGroup component.",
    id: "group",
    preview: <BubbleGroupDemo />,
    source: "bubble-group-demo",
    title: "Bubble Group",
  },
  {
    description:
      "You can turn a bubble into a link or button by using the render prop on BubbleContent.",
    id: "link-button",
    preview: <BubbleLinkButtonDemo />,
    source: "bubble-link-button-demo",
    title: "Links and Buttons",
  },
  {
    description:
      "Long bubble content can be composed with Collapsible to allow for a show more or show less interaction. Use the CollapsibleTrigger component to trigger the collapsible content.",
    id: "collapsible",
    preview: <BubbleCollapsibleDemo />,
    source: "bubble-collapsible-demo",
    title: "Show More / Collapsible",
  },
  {
    description:
      "Wrap a bubble in a Tooltip to reveal metadata on hover, such as when a message was read.",
    id: "tooltip",
    preview: <BubbleTooltipDemo />,
    source: "bubble-tooltip-demo",
    title: "Tooltip",
  },
  {
    description:
      "Pair a bubble with a Popover to surface more information on demand, such as the full error message for a failed action.",
    id: "popover",
    preview: <BubblePopoverDemo />,
    source: "bubble-popover-demo",
    title: "Popover",
  },
  {
    description: "Use variant to change the visual treatment of the bubble.",
    id: "variants",
    preview: <BubbleVariantsDemo />,
    source: "bubble-variants-demo",
    title: "Variants",
  },
];
