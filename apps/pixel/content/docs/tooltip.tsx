import { PlusIcon } from "lucide-react";
import { TooltipDisabledDemo } from "@/components/docs/examples/tooltip-disabled-demo";
import { TooltipKeyboardDemo } from "@/components/docs/examples/tooltip-keyboard-demo";
import { TooltipRtlDemo } from "@/components/docs/examples/tooltip-rtl-demo";
import { TooltipSidesDemo } from "@/components/docs/examples/tooltip-sides-demo";
import { RtlPreview } from "@/components/docs/language-selector";
import { Button } from "@/components/ui/button";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import type { DocVariant } from "@/content/docs/registry";

export const title = "Tooltip";
export const description =
  "A popup that displays information related to an element on hover or focus.";

export const links = {
  shadcn: "https://ui.shadcn.com/docs/components/tooltip",
};

export const variants: DocVariant[] = [
  {
    code: `import { Button } from "@/components/ui/button";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";

export function TooltipDemo() {
  return (
    <Tooltip>
      <TooltipTrigger render={<Button variant="outline">Hover me</Button>} />
      <TooltipContent>Add to library</TooltipContent>
    </Tooltip>
  );
}`,
    description:
      "Wrap a trigger and TooltipContent in a Tooltip. TooltipProvider is already mounted globally.",
    id: "default",
    preview: (
      <Tooltip>
        <TooltipTrigger render={<Button variant="outline">Hover me</Button>} />
        <TooltipContent>Add to library</TooltipContent>
      </Tooltip>
    ),
    title: "Default",
  },
  {
    code: `import { PlusIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";

export function TooltipIconButtonDemo() {
  return (
    <Tooltip>
      <TooltipTrigger
        render={
          <Button aria-label="Add item" size="icon" variant="outline" />
        }
      >
        <PlusIcon />
      </TooltipTrigger>
      <TooltipContent>Add item</TooltipContent>
    </Tooltip>
  );
}`,
    description:
      "Tooltips are especially useful for labeling icon-only buttons.",
    id: "icon-button",
    preview: (
      <Tooltip>
        <TooltipTrigger
          render={
            <Button aria-label="Add item" size="icon" variant="outline" />
          }
        >
          <PlusIcon />
        </TooltipTrigger>
        <TooltipContent>Add item</TooltipContent>
      </Tooltip>
    ),
    title: "Icon Button",
  },
  {
    description: "Use the side prop to change the position of the tooltip.",
    id: "sides",
    preview: <TooltipSidesDemo />,
    source: "tooltip-sides-demo",
    title: "Side",
  },
  {
    id: "keyboard",
    preview: <TooltipKeyboardDemo />,
    source: "tooltip-keyboard-demo",
    title: "With Keyboard Shortcut",
  },
  {
    description:
      "Show a tooltip on a disabled button by wrapping it with a span.",
    id: "disabled",
    preview: <TooltipDisabledDemo />,
    source: "tooltip-disabled-demo",
    title: "Disabled Button",
  },
  {
    description:
      "To enable RTL support in shadcn/ui, see the RTL configuration guide.",
    id: "rtl",
    preview: (
      <RtlPreview>
        <TooltipRtlDemo />
      </RtlPreview>
    ),
    source: "tooltip-rtl-demo",
    title: "RTL",
  },
];
