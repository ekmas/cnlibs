import { NativeSelectGroupsDemo } from "@/components/docs/examples/native-select-groups-demo";
import { NativeSelectInvalidDemo } from "@/components/docs/examples/native-select-invalid-demo";
import { NativeSelectRtlDemo } from "@/components/docs/examples/native-select-rtl-demo";
import { RtlPreview } from "@/components/docs/language-selector";
import {
  NativeSelect,
  NativeSelectOption,
} from "@/components/ui/native-select";
import type { DocVariant } from "@/content/docs/registry";

export const title = "Native Select";
export const description = "A styled native select element.";

export const links = {
  shadcn: "https://ui.shadcn.com/docs/components/native-select",
};

export const variants: DocVariant[] = [
  {
    code: `import {
  NativeSelect,
  NativeSelectOption,
} from "@/components/ui/native-select";

export function NativeSelectDemo() {
  return (
    <NativeSelect defaultValue="apple" aria-label="Fruit">
      <NativeSelectOption value="apple">Apple</NativeSelectOption>
      <NativeSelectOption value="banana">Banana</NativeSelectOption>
      <NativeSelectOption value="blueberry">Blueberry</NativeSelectOption>
      <NativeSelectOption value="grapes">Grapes</NativeSelectOption>
    </NativeSelect>
  );
}`,
    description:
      "Renders a real browser <select>, styled to match pixel/cnlibs.",
    id: "default",
    preview: (
      <NativeSelect aria-label="Fruit" defaultValue="apple">
        <NativeSelectOption value="apple">Apple</NativeSelectOption>
        <NativeSelectOption value="banana">Banana</NativeSelectOption>
        <NativeSelectOption value="blueberry">Blueberry</NativeSelectOption>
        <NativeSelectOption value="grapes">Grapes</NativeSelectOption>
      </NativeSelect>
    ),
    title: "Default",
  },
  {
    code: `import {
  NativeSelect,
  NativeSelectOption,
} from "@/components/ui/native-select";

export function NativeSelectDisabledDemo() {
  return (
    <NativeSelect disabled defaultValue="apple" aria-label="Fruit">
      <NativeSelectOption value="apple">Apple</NativeSelectOption>
      <NativeSelectOption value="banana">Banana</NativeSelectOption>
    </NativeSelect>
  );
}`,
    description: "Set disabled to prevent the select from being changed.",
    id: "disabled",
    preview: (
      <NativeSelect aria-label="Fruit" defaultValue="apple" disabled>
        <NativeSelectOption value="apple">Apple</NativeSelectOption>
        <NativeSelectOption value="banana">Banana</NativeSelectOption>
      </NativeSelect>
    ),
    title: "Disabled",
  },
  {
    description:
      "Use NativeSelectOptGroup to organize options into categories.",
    id: "groups",
    preview: <NativeSelectGroupsDemo />,
    source: "native-select-groups-demo",
    title: "Groups",
  },
  {
    description:
      "Use aria-invalid to show validation errors and the data-invalid attribute to the Field component for styling.",
    id: "invalid",
    preview: <NativeSelectInvalidDemo />,
    source: "native-select-invalid-demo",
    title: "Invalid",
  },
  {
    description:
      "To enable RTL support in shadcn/ui, see the RTL configuration guide.",
    id: "rtl",
    preview: (
      <RtlPreview>
        <NativeSelectRtlDemo />
      </RtlPreview>
    ),
    source: "native-select-rtl-demo",
    title: "RTL",
  },
];
