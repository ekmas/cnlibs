import { InputBadgeDemo } from "@/components/docs/examples/input-badge-demo";
import { InputBasicDemo } from "@/components/docs/examples/input-basic-demo";
import { InputButtonGroupDemo } from "@/components/docs/examples/input-button-group-demo";
import { InputFieldDemo } from "@/components/docs/examples/input-field-demo";
import { InputFieldgroupDemo } from "@/components/docs/examples/input-fieldgroup-demo";
import { InputFileDemo } from "@/components/docs/examples/input-file-demo";
import { InputFormDemo } from "@/components/docs/examples/input-form-demo";
import { InputGridDemo } from "@/components/docs/examples/input-grid-demo";
import { InputInlineDemo } from "@/components/docs/examples/input-inline-demo";
import { InputInputGroupDemo } from "@/components/docs/examples/input-input-group-demo";
import { InputInvalidDemo } from "@/components/docs/examples/input-invalid-demo";
import { InputRequiredDemo } from "@/components/docs/examples/input-required-demo";
import { InputRtlDemo } from "@/components/docs/examples/input-rtl-demo";
import { RtlPreview } from "@/components/docs/language-selector";
import { Input } from "@/components/ui/input";
import type { DocVariant } from "@/content/docs/registry";

export const title = "Input";
export const description =
  "Displays a form input field or a component that looks like an input field.";

export const links = {
  shadcn: "https://ui.shadcn.com/docs/components/input",
};

export const variants: DocVariant[] = [
  {
    code: `import { Input } from "@/components/ui/input";

export function InputDemo() {
  return <Input className="w-full max-w-sm" placeholder="Email" type="email" />;
}`,
    description: "A standard text input.",
    id: "default",
    preview: (
      <Input className="w-full max-w-sm" placeholder="Email" type="email" />
    ),
    title: "Default",
  },
  {
    code: `import { Input } from "@/components/ui/input";

export function InputDisabledDemo() {
  return (
    <Input className="w-full max-w-sm" disabled placeholder="Email" type="email" />
  );
}`,
    description: "Set disabled to prevent interaction with the input.",
    id: "disabled",
    preview: (
      <Input
        className="w-full max-w-sm"
        disabled
        placeholder="Email"
        type="email"
      />
    ),
    title: "Disabled",
  },
  {
    description: 'styleName="base-nova"',
    id: "basic",
    preview: <InputBasicDemo />,
    source: "input-basic-demo",
    title: "Basic",
  },
  {
    description:
      "Use Field, FieldLabel, and FieldDescription to create an input with a label and description.",
    id: "field",
    preview: <InputFieldDemo />,
    source: "input-field-demo",
    title: "Field",
  },
  {
    description:
      "Use FieldGroup to show multiple Field blocks and to build forms.",
    id: "fieldgroup",
    preview: <InputFieldgroupDemo />,
    source: "input-fieldgroup-demo",
    title: "Field Group",
  },
  {
    description:
      "Use the aria-invalid prop to mark the input as invalid. To style the invalid state, add the data-invalid attribute to the Field component.",
    id: "invalid",
    preview: <InputInvalidDemo />,
    source: "input-invalid-demo",
    title: "Invalid",
  },
  {
    description: 'Use the type="file" prop to create a file input.',
    id: "file",
    preview: <InputFileDemo />,
    source: "input-file-demo",
    title: "File",
  },
  {
    description:
      'Use Field with orientation="horizontal" to create an inline input. Pair with Button to create a search input with a button.',
    id: "inline",
    preview: <InputInlineDemo />,
    source: "input-inline-demo",
    title: "Inline",
  },
  {
    description: "Use a grid layout to place multiple inputs side by side.",
    id: "grid",
    preview: <InputGridDemo />,
    source: "input-grid-demo",
    title: "Grid",
  },
  {
    description: "Use the required attribute to indicate required inputs.",
    id: "required",
    preview: <InputRequiredDemo />,
    source: "input-required-demo",
    title: "Required",
  },
  {
    description: "Use Badge in the label to highlight a recommended field.",
    id: "badge",
    preview: <InputBadgeDemo />,
    source: "input-badge-demo",
    title: "Badge",
  },
  {
    description:
      "To add icons, text, or buttons inside an input, use the InputGroup component. See the Input Group component for more examples.",
    id: "input-group",
    preview: <InputInputGroupDemo />,
    source: "input-input-group-demo",
    title: "Input Group",
  },
  {
    description:
      "To add buttons to an input, use the ButtonGroup component. See the Button Group component for more examples.",
    id: "button-group",
    preview: <InputButtonGroupDemo />,
    source: "input-button-group-demo",
    title: "Button Group",
  },
  {
    description:
      "A full form example with multiple inputs, a select, and a button.",
    id: "form",
    preview: <InputFormDemo />,
    source: "input-form-demo",
    title: "Form",
  },
  {
    description:
      "To enable RTL support in shadcn/ui, see the RTL configuration guide.",
    id: "rtl",
    preview: (
      <RtlPreview>
        <InputRtlDemo />
      </RtlPreview>
    ),
    source: "input-rtl-demo",
    title: "RTL",
  },
];
