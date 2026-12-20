import { RadioGroupChoiceCardDemo } from "@/components/docs/examples/radio-group-choice-card-demo";
import { RadioGroupDescriptionDemo } from "@/components/docs/examples/radio-group-description-demo";
import { RadioGroupFieldsetDemo } from "@/components/docs/examples/radio-group-fieldset-demo";
import { RadioGroupInvalidDemo } from "@/components/docs/examples/radio-group-invalid-demo";
import { RadioGroupRtlDemo } from "@/components/docs/examples/radio-group-rtl-demo";
import { RtlPreview } from "@/components/docs/language-selector";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import type { DocVariant } from "@/content/docs/registry";

export const title = "Radio Group";
export const description =
  "A set of checkable buttons where no more than one can be checked at a time.";

export const links = {
  shadcn: "https://ui.shadcn.com/docs/components/radio-group",
};

export const variants: DocVariant[] = [
  {
    code: `import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";

export function RadioGroupDemo() {
  return (
    <RadioGroup className="max-w-md" defaultValue="comfortable">
      <div className="flex items-center gap-2">
        <RadioGroupItem id="r1" value="default" />
        <Label htmlFor="r1">Default</Label>
      </div>
      <div className="flex items-center gap-2">
        <RadioGroupItem id="r2" value="comfortable" />
        <Label htmlFor="r2">Comfortable</Label>
      </div>
      <div className="flex items-center gap-2">
        <RadioGroupItem id="r3" value="compact" />
        <Label htmlFor="r3">Compact</Label>
      </div>
    </RadioGroup>
  );
}`,
    description: "Set defaultValue to preselect an item in the group.",
    id: "default",
    preview: (
      <RadioGroup className="max-w-md" defaultValue="comfortable">
        <div className="flex items-center gap-2">
          <RadioGroupItem id="r1" value="default" />
          <Label htmlFor="r1">Default</Label>
        </div>
        <div className="flex items-center gap-2">
          <RadioGroupItem id="r2" value="comfortable" />
          <Label htmlFor="r2">Comfortable</Label>
        </div>
        <div className="flex items-center gap-2">
          <RadioGroupItem id="r3" value="compact" />
          <Label htmlFor="r3">Compact</Label>
        </div>
      </RadioGroup>
    ),
    title: "Default",
  },
  {
    code: `import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";

export function RadioGroupDisabledDemo() {
  return (
    <RadioGroup className="max-w-md" defaultValue="default">
      <div className="flex items-center gap-2">
        <RadioGroupItem id="r1-disabled" value="default" />
        <Label htmlFor="r1-disabled">Available</Label>
      </div>
      <div className="flex items-center gap-2">
        <RadioGroupItem disabled id="r2-disabled" value="comfortable" />
        <Label htmlFor="r2-disabled">Disabled</Label>
      </div>
    </RadioGroup>
  );
}`,
    description:
      "Disable an individual item to prevent it from being selected.",
    id: "disabled",
    preview: (
      <RadioGroup className="max-w-md" defaultValue="default">
        <div className="flex items-center gap-2">
          <RadioGroupItem id="r1-disabled" value="default" />
          <Label htmlFor="r1-disabled">Available</Label>
        </div>
        <div className="flex items-center gap-2">
          <RadioGroupItem disabled id="r2-disabled" value="comfortable" />
          <Label htmlFor="r2-disabled">Disabled</Label>
        </div>
      </RadioGroup>
    ),
    title: "Disabled",
  },
  {
    description:
      "Radio group items with a description using the Field component.",
    id: "description",
    preview: <RadioGroupDescriptionDemo />,
    source: "radio-group-description-demo",
    title: "Description",
  },
  {
    description:
      "Use FieldLabel to wrap the entire Field for a clickable card-style selection.",
    id: "choice-card",
    preview: <RadioGroupChoiceCardDemo />,
    source: "radio-group-choice-card-demo",
    title: "Choice Card",
  },
  {
    description:
      "Use FieldSet and FieldLegend to group radio items with a label and description.",
    id: "fieldset",
    preview: <RadioGroupFieldsetDemo />,
    source: "radio-group-fieldset-demo",
    title: "Fieldset",
  },
  {
    description:
      "Use aria-invalid on RadioGroupItem and data-invalid on Field to show validation errors.",
    id: "invalid",
    preview: <RadioGroupInvalidDemo />,
    source: "radio-group-invalid-demo",
    title: "Invalid",
  },
  {
    description:
      "To enable RTL support in shadcn/ui, see the RTL configuration guide.",
    id: "rtl",
    preview: (
      <RtlPreview>
        <RadioGroupRtlDemo />
      </RtlPreview>
    ),
    source: "radio-group-rtl-demo",
    title: "RTL",
  },
];
