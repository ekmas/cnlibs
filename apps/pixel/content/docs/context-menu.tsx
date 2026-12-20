import { ContextMenuBasicDemo } from "@/components/docs/examples/context-menu-basic-demo";
import { ContextMenuCheckboxesDemo } from "@/components/docs/examples/context-menu-checkboxes-demo";
import { ContextMenuDestructiveDemo } from "@/components/docs/examples/context-menu-destructive-demo";
import { ContextMenuGroupsDemo } from "@/components/docs/examples/context-menu-groups-demo";
import { ContextMenuIconsDemo } from "@/components/docs/examples/context-menu-icons-demo";
import { ContextMenuRadioDemo } from "@/components/docs/examples/context-menu-radio-demo";
import { ContextMenuRtlDemo } from "@/components/docs/examples/context-menu-rtl-demo";
import { ContextMenuShortcutsDemo } from "@/components/docs/examples/context-menu-shortcuts-demo";
import { ContextMenuSidesDemo } from "@/components/docs/examples/context-menu-sides-demo";
import { ContextMenuSubmenuDemo } from "@/components/docs/examples/context-menu-submenu-demo";
import { RtlPreview } from "@/components/docs/language-selector";
import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuSeparator,
  ContextMenuShortcut,
  ContextMenuTrigger,
} from "@/components/ui/context-menu";
import type { DocVariant } from "@/content/docs/registry";

export const title = "Context Menu";
export const description =
  "Displays a menu located at the pointer, triggered by a right click.";

export const links = {
  shadcn: "https://ui.shadcn.com/docs/components/context-menu",
};

export const variants: DocVariant[] = [
  {
    code: `import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuSeparator,
  ContextMenuShortcut,
  ContextMenuTrigger,
} from "@/components/ui/context-menu";

export function ContextMenuDemo() {
  return (
    <ContextMenu>
      <ContextMenuTrigger className="flex h-32 w-full max-w-md items-center justify-center border border-dashed text-sm text-muted-foreground">
        Right click here
      </ContextMenuTrigger>
      <ContextMenuContent>
        <ContextMenuItem>
          Back
          <ContextMenuShortcut>⌘[</ContextMenuShortcut>
        </ContextMenuItem>
        <ContextMenuItem>
          Forward
          <ContextMenuShortcut>⌘]</ContextMenuShortcut>
        </ContextMenuItem>
        <ContextMenuItem>Reload</ContextMenuItem>
        <ContextMenuSeparator />
        <ContextMenuItem variant="destructive">Delete</ContextMenuItem>
      </ContextMenuContent>
    </ContextMenu>
  );
}`,
    description:
      "Right click the box to open a menu anchored to the pointer position.",
    id: "default",
    preview: (
      <ContextMenu>
        <ContextMenuTrigger className="flex h-32 w-full max-w-md items-center justify-center border border-dashed text-muted-foreground text-sm">
          Right click here
        </ContextMenuTrigger>
        <ContextMenuContent>
          <ContextMenuItem>
            Back
            <ContextMenuShortcut>⌘[</ContextMenuShortcut>
          </ContextMenuItem>
          <ContextMenuItem>
            Forward
            <ContextMenuShortcut>⌘]</ContextMenuShortcut>
          </ContextMenuItem>
          <ContextMenuItem>Reload</ContextMenuItem>
          <ContextMenuSeparator />
          <ContextMenuItem variant="destructive">Delete</ContextMenuItem>
        </ContextMenuContent>
      </ContextMenu>
    ),
    title: "Default",
  },
  {
    description: "A simple context menu with a few actions.",
    id: "basic",
    preview: <ContextMenuBasicDemo />,
    source: "context-menu-basic-demo",
    title: "Basic",
  },
  {
    description: "Use ContextMenuSub to nest secondary actions.",
    id: "submenu",
    preview: <ContextMenuSubmenuDemo />,
    source: "context-menu-submenu-demo",
    title: "Submenu",
  },
  {
    description: "Add ContextMenuShortcut to show keyboard hints.",
    id: "shortcuts",
    preview: <ContextMenuShortcutsDemo />,
    source: "context-menu-shortcuts-demo",
    title: "Shortcuts",
  },
  {
    description: "Group related actions and separate them with dividers.",
    id: "groups",
    preview: <ContextMenuGroupsDemo />,
    source: "context-menu-groups-demo",
    title: "Groups",
  },
  {
    description: "Combine icons with labels for quick scanning.",
    id: "icons",
    preview: <ContextMenuIconsDemo />,
    source: "context-menu-icons-demo",
    title: "Icons",
  },
  {
    description: "Use ContextMenuCheckboxItem for toggles.",
    id: "checkboxes",
    preview: <ContextMenuCheckboxesDemo />,
    source: "context-menu-checkboxes-demo",
    title: "Checkboxes",
  },
  {
    description: "Use ContextMenuRadioItem for exclusive choices.",
    id: "radio",
    preview: <ContextMenuRadioDemo />,
    source: "context-menu-radio-demo",
    title: "Radio",
  },
  {
    description:
      'Use variant="destructive" to style the menu item as destructive.',
    id: "destructive",
    preview: <ContextMenuDestructiveDemo />,
    source: "context-menu-destructive-demo",
    title: "Destructive",
  },
  {
    description: "Control submenu placement with side and align props.",
    id: "sides",
    preview: <ContextMenuSidesDemo />,
    source: "context-menu-sides-demo",
    title: "Sides",
  },
  {
    description:
      "To enable RTL support in shadcn/ui, see the RTL configuration guide.",
    id: "rtl",
    preview: (
      <RtlPreview>
        <ContextMenuRtlDemo />
      </RtlPreview>
    ),
    source: "context-menu-rtl-demo",
    title: "RTL",
  },
];
