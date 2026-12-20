import {
  CalculatorIcon,
  CalendarIcon,
  SettingsIcon,
  SmileIcon,
} from "lucide-react";
import { CommandBasicDemo } from "@/components/docs/examples/command-basic-demo";
import { CommandGroupsDemo } from "@/components/docs/examples/command-groups-demo";
import { CommandRtlDemo } from "@/components/docs/examples/command-rtl-demo";
import { CommandScrollableDemo } from "@/components/docs/examples/command-scrollable-demo";
import { CommandShortcutsDemo } from "@/components/docs/examples/command-shortcuts-demo";
import { RtlPreview } from "@/components/docs/language-selector";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
  CommandShortcut,
} from "@/components/ui/command";
import type { DocVariant } from "@/content/docs/registry";

export const title = "Command";
export const description = "A fast, composable command menu built on cmdk.";

export const links = {
  shadcn: "https://ui.shadcn.com/docs/components/command",
};

export const variants: DocVariant[] = [
  {
    code: `import {
  CalculatorIcon,
  CalendarIcon,
  SettingsIcon,
  SmileIcon,
} from "lucide-react";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
  CommandShortcut,
} from "@/components/ui/command";

export function CommandDemo() {
  return (
    <Command className="w-full max-w-md">
      <CommandInput placeholder="Type a command or search..." />
      <CommandList>
        <CommandEmpty>No results found.</CommandEmpty>
        <CommandGroup heading="Suggestions">
          <CommandItem>
            <CalendarIcon />
            Calendar
          </CommandItem>
          <CommandItem>
            <SmileIcon />
            Search Emoji
          </CommandItem>
          <CommandItem>
            <CalculatorIcon />
            Calculator
          </CommandItem>
        </CommandGroup>
        <CommandSeparator />
        <CommandGroup heading="Settings">
          <CommandItem>
            <SettingsIcon />
            Preferences
            <CommandShortcut>⌘,</CommandShortcut>
          </CommandItem>
        </CommandGroup>
      </CommandList>
    </Command>
  );
}`,
    description:
      "A static command list grouped into sections, with a search input and keyboard shortcuts.",
    id: "default",
    preview: (
      <Command className="w-full max-w-md">
        <CommandInput placeholder="Type a command or search..." />
        <CommandList>
          <CommandEmpty>No results found.</CommandEmpty>
          <CommandGroup heading="Suggestions">
            <CommandItem>
              <CalendarIcon />
              Calendar
            </CommandItem>
            <CommandItem>
              <SmileIcon />
              Search Emoji
            </CommandItem>
            <CommandItem>
              <CalculatorIcon />
              Calculator
            </CommandItem>
          </CommandGroup>
          <CommandSeparator />
          <CommandGroup heading="Settings">
            <CommandItem>
              <SettingsIcon />
              Preferences
              <CommandShortcut>⌘,</CommandShortcut>
            </CommandItem>
          </CommandGroup>
        </CommandList>
      </Command>
    ),
    title: "Default",
  },
  {
    description: "A simple command menu in a dialog.",
    id: "basic",
    preview: <CommandBasicDemo />,
    source: "command-basic-demo",
    title: "Basic",
  },
  {
    id: "shortcuts",
    preview: <CommandShortcutsDemo />,
    source: "command-shortcuts-demo",
    title: "Shortcuts",
  },
  {
    description: "A command menu with groups, icons and separators.",
    id: "groups",
    preview: <CommandGroupsDemo />,
    source: "command-groups-demo",
    title: "Groups",
  },
  {
    description: "Scrollable command menu with multiple items.",
    id: "scrollable",
    preview: <CommandScrollableDemo />,
    source: "command-scrollable-demo",
    title: "Scrollable",
  },
  {
    description:
      "To enable RTL support in shadcn/ui, see the RTL configuration guide.",
    id: "rtl",
    preview: (
      <RtlPreview>
        <CommandRtlDemo />
      </RtlPreview>
    ),
    source: "command-rtl-demo",
    title: "RTL",
  },
];
