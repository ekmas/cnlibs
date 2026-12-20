import { CheckboxBasicDemo } from "@/components/docs/examples/checkbox-basic-demo";
import { CheckboxDescriptionDemo } from "@/components/docs/examples/checkbox-description-demo";
import { CheckboxGroupDemo } from "@/components/docs/examples/checkbox-group-demo";
import { CheckboxInvalidDemo } from "@/components/docs/examples/checkbox-invalid-demo";
import { CheckboxRtlDemo } from "@/components/docs/examples/checkbox-rtl-demo";
import { CheckboxTableDemo } from "@/components/docs/examples/checkbox-table-demo";
import { RtlPreview } from "@/components/docs/language-selector";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import type { DocVariant } from "@/content/docs/registry";

export const title = "Checkbox";
export const description =
  "A control that allows the user to toggle between checked and not checked.";

export const links = {
  shadcn: "https://ui.shadcn.com/docs/components/checkbox",
};

export const variants: DocVariant[] = [
  {
    code: `import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";

export function CheckboxDemo() {
  return (
    <div className="flex items-center gap-2">
      <Checkbox defaultChecked id="terms" />
      <Label htmlFor="terms">Accept terms and conditions</Label>
    </div>
  );
}`,
    description: "A single checkbox paired with a label.",
    id: "default",
    preview: (
      <div className="flex items-center gap-2">
        <Checkbox defaultChecked id="terms" />
        <Label htmlFor="terms">Accept terms and conditions</Label>
      </div>
    ),
    title: "Default",
  },
  {
    code: `import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";

export function CheckboxDisabledDemo() {
  return (
    <div className="flex items-center gap-2">
      <Checkbox disabled id="disabled-newsletter" />
      <Label htmlFor="disabled-newsletter">Subscribe to newsletter</Label>
    </div>
  );
}`,
    description: "Set disabled to prevent the checkbox from being toggled.",
    id: "disabled",
    preview: (
      <div className="flex items-center gap-2">
        <Checkbox disabled id="disabled-newsletter" />
        <Label htmlFor="disabled-newsletter">Subscribe to newsletter</Label>
      </div>
    ),
    title: "Disabled",
  },
  {
    description:
      "Set aria-invalid on the checkbox and data-invalid on the field wrapper to show the invalid styles.",
    id: "invalid",
    preview: <CheckboxInvalidDemo />,
    source: "checkbox-invalid-demo",
    title: "Invalid State",
  },
  {
    description:
      "Pair the checkbox with Field and FieldLabel for proper layout and labeling.",
    id: "basic",
    preview: <CheckboxBasicDemo />,
    source: "checkbox-basic-demo",
    title: "Basic",
  },
  {
    description: "Use FieldContent and FieldDescription for helper text.",
    id: "description",
    preview: <CheckboxDescriptionDemo />,
    source: "checkbox-description-demo",
    title: "Description",
  },
  {
    description: "Use multiple fields to create a checkbox list.",
    id: "group",
    preview: <CheckboxGroupDemo />,
    source: "checkbox-group-demo",
    title: "Group",
  },
  {
    description: 'styleName="base-nova"',
    id: "table",
    preview: <CheckboxTableDemo />,
    source: "checkbox-table-demo",
    title: "Table",
  },
  {
    description:
      "To enable RTL support in shadcn/ui, see the RTL configuration guide.",
    id: "rtl",
    preview: (
      <RtlPreview>
        <CheckboxRtlDemo />
      </RtlPreview>
    ),
    source: "checkbox-rtl-demo",
    title: "RTL",
  },
];
