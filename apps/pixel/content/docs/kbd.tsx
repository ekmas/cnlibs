import { KbdButtonDemo } from "@/components/docs/examples/kbd-button-demo";
import { KbdGroupDemo } from "@/components/docs/examples/kbd-group-demo";
import { KbdInputGroupDemo } from "@/components/docs/examples/kbd-input-group-demo";
import { KbdRtlDemo } from "@/components/docs/examples/kbd-rtl-demo";
import { KbdTooltipDemo } from "@/components/docs/examples/kbd-tooltip-demo";
import { RtlPreview } from "@/components/docs/language-selector";
import { Kbd, KbdGroup } from "@/components/ui/kbd";
import type { DocVariant } from "@/content/docs/registry";

export const title = "Kbd";
export const description = "Displays keyboard input or shortcuts.";

export const links = {
  shadcn: "https://ui.shadcn.com/docs/components/kbd",
};

export const variants: DocVariant[] = [
  {
    code: `import { Kbd, KbdGroup } from "@/components/ui/kbd";

export function KbdDemo() {
  return (
    <div className="flex flex-col items-center gap-4">
      <KbdGroup>
        <Kbd>⌘</Kbd>
        <Kbd>K</Kbd>
      </KbdGroup>
      <KbdGroup>
        <Kbd>Ctrl</Kbd>
        <Kbd>C</Kbd>
      </KbdGroup>
    </div>
  );
}`,
    description: "Group Kbd elements to represent a keyboard shortcut.",
    id: "default",
    preview: (
      <div className="flex flex-col items-center gap-4">
        <KbdGroup>
          <Kbd>⌘</Kbd>
          <Kbd>K</Kbd>
        </KbdGroup>
        <KbdGroup>
          <Kbd>Ctrl</Kbd>
          <Kbd>C</Kbd>
        </KbdGroup>
      </div>
    ),
    title: "Default",
  },
  {
    description: "Use the KbdGroup component to group keyboard keys together.",
    id: "group",
    preview: <KbdGroupDemo />,
    source: "kbd-group-demo",
    title: "Group",
  },
  {
    description:
      "Use the Kbd component inside a Button component to display a keyboard key inside a button.",
    id: "button",
    preview: <KbdButtonDemo />,
    source: "kbd-button-demo",
    title: "Button",
  },
  {
    description:
      "You can use the Kbd component inside a Tooltip component to display a tooltip with a keyboard key.",
    id: "tooltip",
    preview: <KbdTooltipDemo />,
    source: "kbd-tooltip-demo",
    title: "Tooltip",
  },
  {
    description:
      "You can use the Kbd component inside a InputGroupAddon component to display a keyboard key inside an input group.",
    id: "input-group",
    preview: <KbdInputGroupDemo />,
    source: "kbd-input-group-demo",
    title: "Input Group",
  },
  {
    description:
      "To enable RTL support in shadcn/ui, see the RTL configuration guide.",
    id: "rtl",
    preview: (
      <RtlPreview>
        <KbdRtlDemo />
      </RtlPreview>
    ),
    source: "kbd-rtl-demo",
    title: "RTL",
  },
];
