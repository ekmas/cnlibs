import { SwitchChoiceCardDemo } from "@/components/docs/examples/switch-choice-card-demo";
import { SwitchDescriptionDemo } from "@/components/docs/examples/switch-description-demo";
import { SwitchInvalidDemo } from "@/components/docs/examples/switch-invalid-demo";
import { SwitchRtlDemo } from "@/components/docs/examples/switch-rtl-demo";
import { SwitchSizesDemo } from "@/components/docs/examples/switch-sizes-demo";
import { RtlPreview } from "@/components/docs/language-selector";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import type { DocVariant } from "@/content/docs/registry";

export const title = "Switch";
export const description =
  "A control that allows the user to toggle between on and off.";

export const links = {
  shadcn: "https://ui.shadcn.com/docs/components/switch",
};

export const variants: DocVariant[] = [
  {
    code: `import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";

export function SwitchDemo() {
  return (
    <div className="flex items-center gap-2">
      <Switch defaultChecked id="airplane-mode" />
      <Label htmlFor="airplane-mode">Airplane Mode</Label>
    </div>
  );
}`,
    description: "An uncontrolled switch paired with a label.",
    id: "default",
    preview: (
      <div className="flex items-center gap-2">
        <Switch defaultChecked id="airplane-mode" />
        <Label htmlFor="airplane-mode">Airplane Mode</Label>
      </div>
    ),
    title: "Default",
  },
  {
    code: `import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";

export function SwitchDisabledDemo() {
  return (
    <div className="flex items-center gap-2">
      <Switch defaultChecked disabled id="disabled-mode" />
      <Label htmlFor="disabled-mode">Disabled</Label>
    </div>
  );
}`,
    description: "Set disabled to prevent the switch from being toggled.",
    id: "disabled",
    preview: (
      <div className="flex items-center gap-2">
        <Switch defaultChecked disabled id="disabled-mode" />
        <Label htmlFor="disabled-mode">Disabled</Label>
      </div>
    ),
    title: "Disabled",
  },
  {
    id: "description",
    preview: <SwitchDescriptionDemo />,
    source: "switch-description-demo",
    title: "Description",
  },
  {
    description:
      "Card-style selection where FieldLabel wraps the entire Field for a clickable card pattern.",
    id: "choice-card",
    preview: <SwitchChoiceCardDemo />,
    source: "switch-choice-card-demo",
    title: "Choice Card",
  },
  {
    description:
      "Add the aria-invalid prop to the Switch component to indicate an invalid state. Add the data-invalid prop to the Field component for styling.",
    id: "invalid",
    preview: <SwitchInvalidDemo />,
    source: "switch-invalid-demo",
    title: "Invalid",
  },
  {
    description: "Use the size prop to change the size of the switch.",
    id: "sizes",
    preview: <SwitchSizesDemo />,
    source: "switch-sizes-demo",
    title: "Size",
  },
  {
    description:
      "To enable RTL support in shadcn/ui, see the RTL configuration guide.",
    id: "rtl",
    preview: (
      <RtlPreview>
        <SwitchRtlDemo />
      </RtlPreview>
    ),
    source: "switch-rtl-demo",
    title: "RTL",
  },
];
