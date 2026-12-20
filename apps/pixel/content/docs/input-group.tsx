import { MailIcon, SearchIcon } from "lucide-react";
import { InputGroupBlockEndDemo } from "@/components/docs/examples/input-group-block-end-demo";
import { InputGroupBlockStartDemo } from "@/components/docs/examples/input-group-block-start-demo";
import { InputGroupCustomDemo } from "@/components/docs/examples/input-group-custom-demo";
import { InputGroupDropdownDemo } from "@/components/docs/examples/input-group-dropdown-demo";
import { InputGroupIconDemo } from "@/components/docs/examples/input-group-icon-demo";
import { InputGroupInlineEndDemo } from "@/components/docs/examples/input-group-inline-end-demo";
import { InputGroupInlineStartDemo } from "@/components/docs/examples/input-group-inline-start-demo";
import { InputGroupKbdDemo } from "@/components/docs/examples/input-group-kbd-demo";
import { InputGroupRtlDemo } from "@/components/docs/examples/input-group-rtl-demo";
import { InputGroupSpinnerDemo } from "@/components/docs/examples/input-group-spinner-demo";
import { InputGroupTextDemo } from "@/components/docs/examples/input-group-text-demo";
import { InputGroupTextareaDemo } from "@/components/docs/examples/input-group-textarea-demo";
import { RtlPreview } from "@/components/docs/language-selector";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from "@/components/ui/input-group";
import type { DocVariant } from "@/content/docs/registry";

export const title = "Input Group";
export const description =
  "Groups an input with addons such as buttons and icons.";

export const links = {
  shadcn: "https://ui.shadcn.com/docs/components/input-group",
};

export const variants: DocVariant[] = [
  {
    code: `import { SearchIcon } from "lucide-react";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group";

export function InputGroupDemo() {
  return (
    <InputGroup className="w-full max-w-sm">
      <InputGroupAddon>
        <SearchIcon />
      </InputGroupAddon>
      <InputGroupInput placeholder="Search..." />
    </InputGroup>
  );
}`,
    description: "Add an icon addon before the input.",
    id: "default",
    preview: (
      <InputGroup className="w-full max-w-sm">
        <InputGroupAddon>
          <SearchIcon />
        </InputGroupAddon>
        <InputGroupInput placeholder="Search..." />
      </InputGroup>
    ),
    title: "Default",
  },
  {
    code: `import { MailIcon } from "lucide-react";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from "@/components/ui/input-group";

export function InputGroupWithButtonDemo() {
  return (
    <InputGroup className="w-full max-w-sm">
      <InputGroupAddon>
        <MailIcon />
      </InputGroupAddon>
      <InputGroupInput placeholder="you@example.com" type="email" />
      <InputGroupAddon align="inline-end">
        <InputGroupButton size="sm">Subscribe</InputGroupButton>
      </InputGroupAddon>
    </InputGroup>
  );
}`,
    description: "Add a button addon after the input, e.g. to submit a form.",
    id: "with-button",
    preview: (
      <InputGroup className="w-full max-w-sm">
        <InputGroupAddon>
          <MailIcon />
        </InputGroupAddon>
        <InputGroupInput placeholder="you@example.com" type="email" />
        <InputGroupAddon align="inline-end">
          <InputGroupButton size="sm">Subscribe</InputGroupButton>
        </InputGroupAddon>
      </InputGroup>
    ),
    title: "With Button",
  },
  {
    description:
      'Use align="inline-start" to position the addon at the start of the input. This is the default.',
    id: "inline-start",
    preview: <InputGroupInlineStartDemo />,
    source: "input-group-inline-start-demo",
    title: "inline-start",
  },
  {
    description:
      'Use align="inline-end" to position the addon at the end of the input.',
    id: "inline-end",
    preview: <InputGroupInlineEndDemo />,
    source: "input-group-inline-end-demo",
    title: "inline-end",
  },
  {
    description:
      'Use align="block-start" to position the addon above the input.',
    id: "block-start",
    preview: <InputGroupBlockStartDemo />,
    source: "input-group-block-start-demo",
    title: "block-start",
  },
  {
    description: 'Use align="block-end" to position the addon below the input.',
    id: "block-end",
    preview: <InputGroupBlockEndDemo />,
    source: "input-group-block-end-demo",
    title: "block-end",
  },
  {
    description: 'styleName="base-nova"',
    id: "icon",
    preview: <InputGroupIconDemo />,
    source: "input-group-icon-demo",
    title: "Icon",
  },
  {
    description: 'styleName="base-nova"',
    id: "text",
    preview: <InputGroupTextDemo />,
    source: "input-group-text-demo",
    title: "Text",
  },
  {
    description: 'styleName="base-nova"',
    id: "kbd",
    preview: <InputGroupKbdDemo />,
    source: "input-group-kbd-demo",
    title: "Kbd",
  },
  {
    description: 'styleName="base-nova"',
    id: "dropdown",
    preview: <InputGroupDropdownDemo />,
    source: "input-group-dropdown-demo",
    title: "Dropdown",
  },
  {
    description: 'styleName="base-nova"',
    id: "spinner",
    preview: <InputGroupSpinnerDemo />,
    source: "input-group-spinner-demo",
    title: "Spinner",
  },
  {
    description: 'styleName="base-nova"',
    id: "textarea",
    preview: <InputGroupTextareaDemo />,
    source: "input-group-textarea-demo",
    title: "Textarea",
  },
  {
    description:
      "To enable RTL support in shadcn/ui, see the RTL configuration guide.",
    id: "rtl",
    preview: (
      <RtlPreview>
        <InputGroupRtlDemo />
      </RtlPreview>
    ),
    source: "input-group-rtl-demo",
    title: "RTL",
  },
  {
    description:
      'Add the data-slot="input-group-control" attribute to your custom input for automatic focus state handling.',
    id: "custom",
    preview: <InputGroupCustomDemo />,
    source: "input-group-custom-demo",
    title: "Custom Input",
  },
];
