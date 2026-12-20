import { SelectAlignItemDemo } from "@/components/docs/examples/select-align-item-demo";
import { SelectDisabledDemo } from "@/components/docs/examples/select-disabled-demo";
import { SelectInvalidDemo } from "@/components/docs/examples/select-invalid-demo";
import { SelectRtlDemo } from "@/components/docs/examples/select-rtl-demo";
import { SelectScrollableDemo } from "@/components/docs/examples/select-scrollable-demo";
import { RtlPreview } from "@/components/docs/language-selector";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { DocVariant } from "@/content/docs/registry";

export const title = "Select";
export const description =
  "Displays a list of options for the user to pick from, triggered by a button.";

export const links = {
  shadcn: "https://ui.shadcn.com/docs/components/select",
};

export const variants: DocVariant[] = [
  {
    code: `import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export function SelectDemo() {
  return (
    <Select defaultValue="apple">
      <SelectTrigger className="w-40">
        <SelectValue placeholder="Select a fruit" />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="apple">Apple</SelectItem>
        <SelectItem value="banana">Banana</SelectItem>
        <SelectItem value="blueberry">Blueberry</SelectItem>
        <SelectItem value="grapes">Grapes</SelectItem>
      </SelectContent>
    </Select>
  );
}`,
    description: "Set defaultValue on Select to preselect an item.",
    id: "default",
    preview: (
      <Select defaultValue="apple">
        <SelectTrigger className="w-40">
          <SelectValue placeholder="Select a fruit" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="apple">Apple</SelectItem>
          <SelectItem value="banana">Banana</SelectItem>
          <SelectItem value="blueberry">Blueberry</SelectItem>
          <SelectItem value="grapes">Grapes</SelectItem>
        </SelectContent>
      </Select>
    ),
    title: "Default",
  },
  {
    code: `import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export function SelectGroupedDemo() {
  return (
    <Select defaultValue="apple">
      <SelectTrigger className="w-48">
        <SelectValue placeholder="Select a food" />
      </SelectTrigger>
      <SelectContent>
        <SelectGroup>
          <SelectLabel>Fruits</SelectLabel>
          <SelectItem value="apple">Apple</SelectItem>
          <SelectItem value="banana">Banana</SelectItem>
        </SelectGroup>
        <SelectSeparator />
        <SelectGroup>
          <SelectLabel>Vegetables</SelectLabel>
          <SelectItem value="carrot">Carrot</SelectItem>
          <SelectItem value="potato">Potato</SelectItem>
        </SelectGroup>
      </SelectContent>
    </Select>
  );
}`,
    description: "Group related items with SelectGroup and SelectLabel.",
    id: "grouped",
    preview: (
      <Select defaultValue="apple">
        <SelectTrigger className="w-48">
          <SelectValue placeholder="Select a food" />
        </SelectTrigger>
        <SelectContent>
          <SelectGroup>
            <SelectLabel>Fruits</SelectLabel>
            <SelectItem value="apple">Apple</SelectItem>
            <SelectItem value="banana">Banana</SelectItem>
          </SelectGroup>
          <SelectSeparator />
          <SelectGroup>
            <SelectLabel>Vegetables</SelectLabel>
            <SelectItem value="carrot">Carrot</SelectItem>
            <SelectItem value="potato">Potato</SelectItem>
          </SelectGroup>
        </SelectContent>
      </Select>
    ),
    title: "Grouped",
  },
  {
    description:
      "Use alignItemWithTrigger on SelectContent to control whether the selected item aligns with the trigger. When true (default), the popup positions so the selected item appears over the trigger. When false, the popup aligns to the trigger edge.",
    id: "align-item",
    preview: <SelectAlignItemDemo />,
    source: "select-align-item-demo",
    title: "Align Item With Trigger",
  },
  {
    description: "A select with many items that scrolls.",
    id: "scrollable",
    preview: <SelectScrollableDemo />,
    source: "select-scrollable-demo",
    title: "Scrollable",
  },
  {
    id: "disabled",
    preview: <SelectDisabledDemo />,
    source: "select-disabled-demo",
    title: "Disabled",
  },
  {
    description:
      "Add the data-invalid attribute to the Field component and the aria-invalid attribute to the SelectTrigger component to show an error state.",
    id: "invalid",
    preview: <SelectInvalidDemo />,
    source: "select-invalid-demo",
    title: "Invalid",
  },
  {
    description:
      "To enable RTL support in shadcn/ui, see the RTL configuration guide.",
    id: "rtl",
    preview: (
      <RtlPreview>
        <SelectRtlDemo />
      </RtlPreview>
    ),
    source: "select-rtl-demo",
    title: "RTL",
  },
];
