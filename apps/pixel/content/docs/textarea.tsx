import { TextareaButtonDemo } from "@/components/docs/examples/textarea-button-demo";
import { TextareaDisabledDemo } from "@/components/docs/examples/textarea-disabled-demo";
import { TextareaFieldDemo } from "@/components/docs/examples/textarea-field-demo";
import { TextareaInvalidDemo } from "@/components/docs/examples/textarea-invalid-demo";
import { TextareaRtlDemo } from "@/components/docs/examples/textarea-rtl-demo";
import { RtlPreview } from "@/components/docs/language-selector";
import { Textarea } from "@/components/ui/textarea";
import type { DocVariant } from "@/content/docs/registry";

export const title = "Textarea";
export const description =
  "Displays a form textarea or a component that looks like a textarea.";

export const links = {
  shadcn: "https://ui.shadcn.com/docs/components/textarea",
};

export const variants: DocVariant[] = [
  {
    code: `import { Textarea } from "@/components/ui/textarea";

export function TextareaDemo() {
  return (
    <Textarea
      className="w-full max-w-md"
      placeholder="Type your message here."
    />
  );
}`,
    description: "A plain multi-line text input.",
    id: "default",
    preview: (
      <Textarea
        className="w-full max-w-md"
        placeholder="Type your message here."
      />
    ),
    title: "Default",
  },
  {
    description:
      "To enable RTL support in shadcn/ui, see the RTL configuration guide.",
    id: "rtl",
    preview: (
      <RtlPreview>
        <TextareaRtlDemo />
      </RtlPreview>
    ),
    source: "textarea-rtl-demo",
    title: "RTL",
  },
  {
    description:
      "Use Field, FieldLabel, and FieldDescription to create a textarea with a label and description.",
    id: "field",
    preview: <TextareaFieldDemo />,
    source: "textarea-field-demo",
    title: "Field",
  },
  {
    description:
      "Use the disabled prop to disable the textarea. To style the disabled state, add the data-disabled attribute to the Field component.",
    id: "disabled",
    preview: <TextareaDisabledDemo />,
    source: "textarea-disabled-demo",
    title: "Disabled",
  },
  {
    description:
      "Use the aria-invalid prop to mark the textarea as invalid. To style the invalid state, add the data-invalid attribute to the Field component.",
    id: "invalid",
    preview: <TextareaInvalidDemo />,
    source: "textarea-invalid-demo",
    title: "Invalid",
  },
  {
    description: "Pair with Button to create a textarea with a submit button.",
    id: "button",
    preview: <TextareaButtonDemo />,
    source: "textarea-button-demo",
    title: "Button",
  },
];
