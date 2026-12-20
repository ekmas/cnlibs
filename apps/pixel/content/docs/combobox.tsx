import { ComboboxAutoHighlightDemo } from "@/components/docs/examples/combobox-auto-highlight-demo";
import { ComboboxBasicDemo } from "@/components/docs/examples/combobox-basic-demo";
import { ComboboxClearDemo } from "@/components/docs/examples/combobox-clear-demo";
import { ComboboxCustomDemo } from "@/components/docs/examples/combobox-custom-demo";
import { ComboboxDemo } from "@/components/docs/examples/combobox-demo";
import { ComboboxDisabledDemo } from "@/components/docs/examples/combobox-disabled-demo";
import { ComboboxGroupsDemo } from "@/components/docs/examples/combobox-groups-demo";
import { ComboboxInputGroupDemo } from "@/components/docs/examples/combobox-input-group-demo";
import { ComboboxInvalidDemo } from "@/components/docs/examples/combobox-invalid-demo";
import { ComboboxMultipleDemo } from "@/components/docs/examples/combobox-multiple-demo";
import { ComboboxPopupDemo } from "@/components/docs/examples/combobox-popup-demo";
import { ComboboxRtlDemo } from "@/components/docs/examples/combobox-rtl-demo";
import { RtlPreview } from "@/components/docs/language-selector";
import type { DocVariant } from "@/content/docs/registry";

export const title = "Combobox";
export const description = "Autocomplete input with a list of suggestions.";

export const links = {
  shadcn: "https://ui.shadcn.com/docs/components/combobox",
};

export const variants: DocVariant[] = [
  {
    code: `import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
} from "@/components/ui/combobox";

const frameworks = ["Next.js", "SvelteKit", "Nuxt.js", "Remix", "Astro"];

export function ComboboxDemo() {
  return (
    <Combobox items={frameworks}>
      <ComboboxInput className="w-56" placeholder="Select a framework" />
      <ComboboxContent>
        <ComboboxEmpty>No framework found.</ComboboxEmpty>
        <ComboboxList>
          {(item) => (
            <ComboboxItem key={item} value={item}>
              {item}
            </ComboboxItem>
          )}
        </ComboboxList>
      </ComboboxContent>
    </Combobox>
  );
}`,
    description: "Pass an items array to filter the list as the user types.",
    id: "default",
    preview: <ComboboxDemo />,
    title: "Default",
  },
  {
    code: `import {
  Combobox,
  ComboboxChip,
  ComboboxChips,
  ComboboxChipsInput,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxItem,
  ComboboxList,
  ComboboxValue,
} from "@/components/ui/combobox";

const frameworks = ["Next.js", "SvelteKit", "Nuxt.js", "Remix", "Astro"];

export function ComboboxMultipleDemo() {
  return (
    <Combobox defaultValue={["Next.js", "Remix"]} items={frameworks} multiple>
      <ComboboxChips className="w-72">
        <ComboboxValue>
          {(value: string[]) =>
            value.map((item) => (
              <ComboboxChip key={item}>{item}</ComboboxChip>
            ))
          }
        </ComboboxValue>
        <ComboboxChipsInput placeholder="Add framework" />
      </ComboboxChips>
      <ComboboxContent>
        <ComboboxEmpty>No framework found.</ComboboxEmpty>
        <ComboboxList>
          {(item) => (
            <ComboboxItem key={item} value={item}>
              {item}
            </ComboboxItem>
          )}
        </ComboboxList>
      </ComboboxContent>
    </Combobox>
  );
}`,
    description:
      "Set multiple with ComboboxChips for a multi-select input with removable chips.",
    id: "multiple",
    preview: <ComboboxMultipleDemo />,
    title: "Multiple",
  },
  {
    code: `import {
  Combobox,
  ComboboxCollection,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxGroup,
  ComboboxInput,
  ComboboxItem,
  ComboboxLabel,
  ComboboxList,
  ComboboxSeparator,
} from "@/components/ui/combobox";

const frontend = ["React", "Vue", "Svelte"];
const backend = ["Express", "Fastify", "NestJS"];

export function ComboboxGroupsDemo() {
  return (
    <Combobox items={[...frontend, ...backend]}>
      <ComboboxInput className="w-56" placeholder="Select a library" />
      <ComboboxContent>
        <ComboboxEmpty>No library found.</ComboboxEmpty>
        <ComboboxList>
          <ComboboxGroup items={frontend}>
            <ComboboxLabel>Frontend</ComboboxLabel>
            <ComboboxCollection>
              {(item) => (
                <ComboboxItem key={item} value={item}>
                  {item}
                </ComboboxItem>
              )}
            </ComboboxCollection>
          </ComboboxGroup>
          <ComboboxSeparator />
          <ComboboxGroup items={backend}>
            <ComboboxLabel>Backend</ComboboxLabel>
            <ComboboxCollection>
              {(item) => (
                <ComboboxItem key={item} value={item}>
                  {item}
                </ComboboxItem>
              )}
            </ComboboxCollection>
          </ComboboxGroup>
        </ComboboxList>
      </ComboboxContent>
    </Combobox>
  );
}`,
    description:
      "Use ComboboxGroup and ComboboxCollection to organize items under labels.",
    id: "groups",
    preview: <ComboboxGroupsDemo />,
    title: "Groups",
  },
  {
    code: `import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
} from "@/components/ui/combobox";

const frameworks = ["Next.js", "SvelteKit", "Nuxt.js", "Remix", "Astro"];

export function ComboboxClearDemo() {
  return (
    <Combobox defaultValue="Next.js" items={frameworks}>
      <ComboboxInput
        className="w-56"
        placeholder="Select a framework"
        showClear
      />
      <ComboboxContent>
        <ComboboxEmpty>No framework found.</ComboboxEmpty>
        <ComboboxList>
          {(item) => (
            <ComboboxItem key={item} value={item}>
              {item}
            </ComboboxItem>
          )}
        </ComboboxList>
      </ComboboxContent>
    </Combobox>
  );
}`,
    description: "Set showClear on ComboboxInput to show a clear button.",
    id: "clear",
    preview: <ComboboxClearDemo />,
    title: "Clear Button",
  },
  {
    code: `import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
} from "@/components/ui/combobox";

const frameworks = ["Next.js", "SvelteKit", "Nuxt.js", "Remix", "Astro"];

export function ComboboxDisabledDemo() {
  return (
    <Combobox disabled items={frameworks}>
      <ComboboxInput
        className="w-56"
        disabled
        placeholder="Select a framework"
      />
      <ComboboxContent>
        <ComboboxEmpty>No framework found.</ComboboxEmpty>
        <ComboboxList>
          {(item) => (
            <ComboboxItem key={item} value={item}>
              {item}
            </ComboboxItem>
          )}
        </ComboboxList>
      </ComboboxContent>
    </Combobox>
  );
}`,
    description: "Set disabled on Combobox to disable the entire input.",
    id: "disabled",
    preview: <ComboboxDisabledDemo />,
    title: "Disabled",
  },
  {
    description: "A simple combobox with a list of frameworks.",
    id: "basic",
    preview: <ComboboxBasicDemo />,
    source: "combobox-basic-demo",
    title: "Basic",
  },
  {
    description: "You can render a custom component inside ComboboxItem.",
    id: "custom",
    preview: <ComboboxCustomDemo />,
    source: "combobox-custom-demo",
    title: "Custom Items",
  },
  {
    description: "Use the aria-invalid prop to make the combobox invalid.",
    id: "invalid",
    preview: <ComboboxInvalidDemo />,
    source: "combobox-invalid-demo",
    title: "Invalid",
  },
  {
    description:
      "Use the autoHighlight prop to automatically highlight the first item on filter.",
    id: "auto-highlight",
    preview: <ComboboxAutoHighlightDemo />,
    source: "combobox-auto-highlight-demo",
    title: "Auto Highlight",
  },
  {
    description:
      "You can trigger the combobox from a button or any other component by using the render prop. Move the ComboboxInput inside the ComboboxContent.",
    id: "popup",
    preview: <ComboboxPopupDemo />,
    source: "combobox-popup-demo",
    title: "Popup",
  },
  {
    description:
      "You can add an addon to the combobox by using the InputGroupAddon component inside the ComboboxInput.",
    id: "input-group",
    preview: <ComboboxInputGroupDemo />,
    source: "combobox-input-group-demo",
    title: "Input Group",
  },
  {
    description:
      "To enable RTL support in shadcn/ui, see the RTL configuration guide.",
    id: "rtl",
    preview: (
      <RtlPreview>
        <ComboboxRtlDemo />
      </RtlPreview>
    ),
    source: "combobox-rtl-demo",
    title: "RTL",
  },
];
