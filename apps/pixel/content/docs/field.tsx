import { FieldCheckboxDemo } from "@/components/docs/examples/field-checkbox-demo";
import { FieldChoiceCardDemo } from "@/components/docs/examples/field-choice-card-demo";
import { FieldFieldsetDemo } from "@/components/docs/examples/field-fieldset-demo";
import { FieldGroupDemo } from "@/components/docs/examples/field-group-demo";
import { FieldInputDemo } from "@/components/docs/examples/field-input-demo";
import { FieldRadioDemo } from "@/components/docs/examples/field-radio-demo";
import { FieldResponsiveDemo } from "@/components/docs/examples/field-responsive-demo";
import { FieldRtlDemo } from "@/components/docs/examples/field-rtl-demo";
import { FieldSelectDemo } from "@/components/docs/examples/field-select-demo";
import { FieldSliderDemo } from "@/components/docs/examples/field-slider-demo";
import { FieldSwitchDemo } from "@/components/docs/examples/field-switch-demo";
import { FieldTextareaDemo } from "@/components/docs/examples/field-textarea-demo";
import { RtlPreview } from "@/components/docs/language-selector";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSet,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import type { DocVariant } from "@/content/docs/registry";

export const title = "Field";
export const description =
  "A form field with a label, control, and validation message.";

export const links = {
  shadcn: "https://ui.shadcn.com/docs/components/field",
};

export const variants: DocVariant[] = [
  {
    code: `import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSet,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";

export function FieldDemo() {
  return (
    <FieldSet className="w-full max-w-md">
      <FieldLegend>Profile</FieldLegend>
      <FieldDescription>Update your public profile information.</FieldDescription>
      <FieldGroup>
        <Field>
          <FieldLabel htmlFor="field-name">Name</FieldLabel>
          <Input id="field-name" placeholder="Evil Rabbit" />
          <FieldDescription>This is your public display name.</FieldDescription>
        </Field>
        <Field>
          <FieldLabel htmlFor="field-email">Email</FieldLabel>
          <Input id="field-email" placeholder="you@example.com" type="email" />
        </Field>
      </FieldGroup>
    </FieldSet>
  );
}`,
    description:
      "Group related fields with FieldSet, FieldLegend, and FieldGroup.",
    id: "default",
    preview: (
      <FieldSet className="w-full max-w-md">
        <FieldLegend>Profile</FieldLegend>
        <FieldDescription>
          Update your public profile information.
        </FieldDescription>
        <FieldGroup>
          <Field>
            <FieldLabel htmlFor="field-name">Name</FieldLabel>
            <Input id="field-name" placeholder="Evil Rabbit" />
            <FieldDescription>
              This is your public display name.
            </FieldDescription>
          </Field>
          <Field>
            <FieldLabel htmlFor="field-email">Email</FieldLabel>
            <Input
              id="field-email"
              placeholder="you@example.com"
              type="email"
            />
          </Field>
        </FieldGroup>
      </FieldSet>
    ),
    title: "Default",
  },
  {
    code: `import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

export function FieldInvalidDemo() {
  return (
    <Field className="w-full max-w-md" data-invalid="true">
      <FieldLabel htmlFor="field-email-invalid">Email</FieldLabel>
      <Input
        aria-invalid
        id="field-email-invalid"
        placeholder="you@example.com"
        type="email"
      />
      <FieldError>Please enter a valid email address.</FieldError>
    </Field>
  );
}`,
    description:
      "Set data-invalid on Field and render FieldError to surface a validation message.",
    id: "invalid",
    preview: (
      <Field className="w-full max-w-md" data-invalid="true">
        <FieldLabel htmlFor="field-email-invalid">Email</FieldLabel>
        <Input
          aria-invalid
          id="field-email-invalid"
          placeholder="you@example.com"
          type="email"
        />
        <FieldError>Please enter a valid email address.</FieldError>
      </Field>
    ),
    title: "Invalid",
  },
  {
    id: "input",
    preview: <FieldInputDemo />,
    source: "field-input-demo",
    title: "Input",
  },
  {
    id: "textarea",
    preview: <FieldTextareaDemo />,
    source: "field-textarea-demo",
    title: "Textarea",
  },
  {
    id: "select",
    preview: <FieldSelectDemo />,
    source: "field-select-demo",
    title: "Select",
  },
  {
    id: "slider",
    preview: <FieldSliderDemo />,
    source: "field-slider-demo",
    title: "Slider",
  },
  {
    id: "fieldset",
    preview: <FieldFieldsetDemo />,
    source: "field-fieldset-demo",
    title: "Fieldset",
  },
  {
    id: "radio",
    preview: <FieldRadioDemo />,
    source: "field-radio-demo",
    title: "Radio",
  },
  {
    id: "switch",
    preview: <FieldSwitchDemo />,
    source: "field-switch-demo",
    title: "Switch",
  },
  {
    description:
      "Wrap Field components inside FieldLabel to create selectable field groups. This works with RadioItem, Checkbox and Switch components.",
    id: "choice-card",
    preview: <FieldChoiceCardDemo />,
    source: "field-choice-card-demo",
    title: "Choice Card",
  },
  {
    description: 'styleName="base-nova"',
    id: "checkbox",
    preview: <FieldCheckboxDemo />,
    source: "field-checkbox-demo",
    title: "Checkbox",
  },
  {
    description:
      "Stack Field components with FieldGroup. Add FieldSeparator to divide them.",
    id: "group",
    preview: <FieldGroupDemo />,
    source: "field-group-demo",
    title: "Field Group",
  },
  {
    description:
      "To enable RTL support in shadcn/ui, see the RTL configuration guide.",
    id: "rtl",
    preview: (
      <RtlPreview>
        <FieldRtlDemo />
      </RtlPreview>
    ),
    source: "field-rtl-demo",
    title: "RTL",
  },
  {
    description:
      '- Vertical fields: Default orientation stacks label, control, and helper text—ideal for mobile-first layouts. - Horizontal fields: Set orientation="horizontal" on Field to align the label and control side-by-side. Pair with FieldContent to keep descriptions aligned. - Responsive fields: Set orientation="responsive" for automatic column layouts inside container-aware parents. Apply @container/field-group classes on FieldGroup to switch orientations at specific breakpoints.',
    id: "responsive",
    preview: <FieldResponsiveDemo />,
    source: "field-responsive-demo",
    title: "Responsive Layout",
  },
];
