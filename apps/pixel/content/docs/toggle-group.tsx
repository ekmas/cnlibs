import { BoldIcon, ItalicIcon, UnderlineIcon } from "lucide-react";
import { ToggleGroupDisabledDemo } from "@/components/docs/examples/toggle-group-disabled-demo";
import { ToggleGroupFontWeightSelectorDemo } from "@/components/docs/examples/toggle-group-font-weight-selector-demo";
import { ToggleGroupOutlineDemo } from "@/components/docs/examples/toggle-group-outline-demo";
import { ToggleGroupRtlDemo } from "@/components/docs/examples/toggle-group-rtl-demo";
import { ToggleGroupSizesDemo } from "@/components/docs/examples/toggle-group-sizes-demo";
import { ToggleGroupVerticalDemo } from "@/components/docs/examples/toggle-group-vertical-demo";
import { RtlPreview } from "@/components/docs/language-selector";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import type { DocVariant } from "@/content/docs/registry";

export const title = "Toggle Group";
export const description =
  "A set of two-state buttons that can be toggled on or off.";

export const links = {
  shadcn: "https://ui.shadcn.com/docs/components/toggle-group",
};

export const variants: DocVariant[] = [
  {
    code: `import { BoldIcon, ItalicIcon, UnderlineIcon } from "lucide-react";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";

export function ToggleGroupDemo() {
  return (
    <ToggleGroup aria-label="Text formatting" defaultValue={["bold"]}>
      <ToggleGroupItem aria-label="Toggle bold" value="bold">
        <BoldIcon />
      </ToggleGroupItem>
      <ToggleGroupItem aria-label="Toggle italic" value="italic">
        <ItalicIcon />
      </ToggleGroupItem>
      <ToggleGroupItem aria-label="Toggle underline" value="underline">
        <UnderlineIcon />
      </ToggleGroupItem>
    </ToggleGroup>
  );
}`,
    description:
      "By default only one item in the group can be pressed at a time.",
    id: "default",
    preview: (
      <ToggleGroup aria-label="Text formatting" defaultValue={["bold"]}>
        <ToggleGroupItem aria-label="Toggle bold" value="bold">
          <BoldIcon />
        </ToggleGroupItem>
        <ToggleGroupItem aria-label="Toggle italic" value="italic">
          <ItalicIcon />
        </ToggleGroupItem>
        <ToggleGroupItem aria-label="Toggle underline" value="underline">
          <UnderlineIcon />
        </ToggleGroupItem>
      </ToggleGroup>
    ),
    title: "Default",
  },
  {
    code: `import { BoldIcon, ItalicIcon, UnderlineIcon } from "lucide-react";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";

export function ToggleGroupMultipleDemo() {
  return (
    <ToggleGroup
      aria-label="Text formatting"
      defaultValue={["bold", "italic"]}
      multiple
    >
      <ToggleGroupItem aria-label="Toggle bold" value="bold">
        <BoldIcon />
      </ToggleGroupItem>
      <ToggleGroupItem aria-label="Toggle italic" value="italic">
        <ItalicIcon />
      </ToggleGroupItem>
      <ToggleGroupItem aria-label="Toggle underline" value="underline">
        <UnderlineIcon />
      </ToggleGroupItem>
    </ToggleGroup>
  );
}`,
    description:
      "Pass the multiple prop to allow more than one item to be pressed at once.",
    id: "multiple",
    preview: (
      <ToggleGroup
        aria-label="Text formatting"
        defaultValue={["bold", "italic"]}
        multiple
      >
        <ToggleGroupItem aria-label="Toggle bold" value="bold">
          <BoldIcon />
        </ToggleGroupItem>
        <ToggleGroupItem aria-label="Toggle italic" value="italic">
          <ItalicIcon />
        </ToggleGroupItem>
        <ToggleGroupItem aria-label="Toggle underline" value="underline">
          <UnderlineIcon />
        </ToggleGroupItem>
      </ToggleGroup>
    ),
    title: "Multiple",
  },
  {
    description: 'Use variant="outline" for an outline style.',
    id: "outline",
    preview: <ToggleGroupOutlineDemo />,
    source: "toggle-group-outline-demo",
    title: "Outline",
  },
  {
    description: "Use the size prop to change the size of the toggle group.",
    id: "sizes",
    preview: <ToggleGroupSizesDemo />,
    source: "toggle-group-sizes-demo",
    title: "Size",
  },
  {
    description: 'Use orientation="vertical" for vertical toggle groups.',
    id: "vertical",
    preview: <ToggleGroupVerticalDemo />,
    source: "toggle-group-vertical-demo",
    title: "Vertical",
  },
  {
    id: "disabled",
    preview: <ToggleGroupDisabledDemo />,
    source: "toggle-group-disabled-demo",
    title: "Disabled",
  },
  {
    description: "A custom toggle group example.",
    id: "font-weight-selector",
    preview: <ToggleGroupFontWeightSelectorDemo />,
    source: "toggle-group-font-weight-selector-demo",
    title: "Custom",
  },
  {
    description:
      "To enable RTL support in shadcn/ui, see the RTL configuration guide.",
    id: "rtl",
    preview: (
      <RtlPreview>
        <ToggleGroupRtlDemo />
      </RtlPreview>
    ),
    source: "toggle-group-rtl-demo",
    title: "RTL",
  },
];
