import { DropdownMenuAvatarDemo } from "@/components/docs/examples/dropdown-menu-avatar-demo";
import { DropdownMenuBasicDemo } from "@/components/docs/examples/dropdown-menu-basic-demo";
import { DropdownMenuCheckboxesDemo } from "@/components/docs/examples/dropdown-menu-checkboxes-demo";
import { DropdownMenuCheckboxesIconsDemo } from "@/components/docs/examples/dropdown-menu-checkboxes-icons-demo";
import { DropdownMenuComplexDemo } from "@/components/docs/examples/dropdown-menu-complex-demo";
import { DropdownMenuDestructiveDemo } from "@/components/docs/examples/dropdown-menu-destructive-demo";
import { DropdownMenuIconsDemo } from "@/components/docs/examples/dropdown-menu-icons-demo";
import { DropdownMenuRadioGroupDemo } from "@/components/docs/examples/dropdown-menu-radio-group-demo";
import { DropdownMenuRadioIconsDemo } from "@/components/docs/examples/dropdown-menu-radio-icons-demo";
import { DropdownMenuRtlDemo } from "@/components/docs/examples/dropdown-menu-rtl-demo";
import { DropdownMenuShortcutsDemo } from "@/components/docs/examples/dropdown-menu-shortcuts-demo";
import { DropdownMenuSubmenuDemo } from "@/components/docs/examples/dropdown-menu-submenu-demo";
import { RtlPreview } from "@/components/docs/language-selector";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import type { DocVariant } from "@/content/docs/registry";

export const title = "Dropdown Menu";
export const description =
  "Displays a menu to the user, triggered by a button.";

export const links = {
  shadcn: "https://ui.shadcn.com/docs/components/dropdown-menu",
};

export const variants: DocVariant[] = [
  {
    code: `import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export function DropdownMenuDemo() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger render={<Button variant="outline">Open Menu</Button>} />
      <DropdownMenuContent>
        <DropdownMenuGroup>
          <DropdownMenuLabel>My Account</DropdownMenuLabel>
          <DropdownMenuSeparator />
          <DropdownMenuItem>
            Profile
            <DropdownMenuShortcut>⇧⌘P</DropdownMenuShortcut>
          </DropdownMenuItem>
          <DropdownMenuItem>
            Billing
            <DropdownMenuShortcut>⌘B</DropdownMenuShortcut>
          </DropdownMenuItem>
          <DropdownMenuItem>Settings</DropdownMenuItem>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuItem variant="destructive">Log out</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}`,
    description:
      "A menu of actions grouped under a label, with shortcuts and a destructive item.",
    id: "default",
    preview: (
      <DropdownMenu>
        <DropdownMenuTrigger
          render={<Button variant="outline">Open Menu</Button>}
        />
        <DropdownMenuContent>
          <DropdownMenuGroup>
            <DropdownMenuLabel>My Account</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem>
              Profile
              <DropdownMenuShortcut>⇧⌘P</DropdownMenuShortcut>
            </DropdownMenuItem>
            <DropdownMenuItem>
              Billing
              <DropdownMenuShortcut>⌘B</DropdownMenuShortcut>
            </DropdownMenuItem>
            <DropdownMenuItem>Settings</DropdownMenuItem>
          </DropdownMenuGroup>
          <DropdownMenuSeparator />
          <DropdownMenuItem variant="destructive">Log out</DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    ),
    title: "Default",
  },
  {
    description: "A basic dropdown menu with labels and separators.",
    id: "basic",
    preview: <DropdownMenuBasicDemo />,
    source: "dropdown-menu-basic-demo",
    title: "Basic",
  },
  {
    description: "Use DropdownMenuSub to nest secondary actions.",
    id: "submenu",
    preview: <DropdownMenuSubmenuDemo />,
    source: "dropdown-menu-submenu-demo",
    title: "Submenu",
  },
  {
    description: "Add DropdownMenuShortcut to show keyboard hints.",
    id: "shortcuts",
    preview: <DropdownMenuShortcutsDemo />,
    source: "dropdown-menu-shortcuts-demo",
    title: "Shortcuts",
  },
  {
    description: "Combine icons with labels for quick scanning.",
    id: "icons",
    preview: <DropdownMenuIconsDemo />,
    source: "dropdown-menu-icons-demo",
    title: "Icons",
  },
  {
    description: "Use DropdownMenuCheckboxItem for toggles.",
    id: "checkboxes",
    preview: <DropdownMenuCheckboxesDemo />,
    source: "dropdown-menu-checkboxes-demo",
    title: "Checkboxes",
  },
  {
    description: "Add icons to checkbox items.",
    id: "checkboxes-icons",
    preview: <DropdownMenuCheckboxesIconsDemo />,
    source: "dropdown-menu-checkboxes-icons-demo",
    title: "Checkboxes Icons",
  },
  {
    description: "Use DropdownMenuRadioGroup for exclusive choices.",
    id: "radio-group",
    preview: <DropdownMenuRadioGroupDemo />,
    source: "dropdown-menu-radio-group-demo",
    title: "Radio Group",
  },
  {
    description: "Show radio options with icons.",
    id: "radio-icons",
    preview: <DropdownMenuRadioIconsDemo />,
    source: "dropdown-menu-radio-icons-demo",
    title: "Radio Icons",
  },
  {
    description: 'Use variant="destructive" for irreversible actions.',
    id: "destructive",
    preview: <DropdownMenuDestructiveDemo />,
    source: "dropdown-menu-destructive-demo",
    title: "Destructive",
  },
  {
    description: "An account switcher dropdown triggered by an avatar.",
    id: "avatar",
    preview: <DropdownMenuAvatarDemo />,
    source: "dropdown-menu-avatar-demo",
    title: "Avatar",
  },
  {
    description: "A richer example combining groups, icons, and submenus.",
    id: "complex",
    preview: <DropdownMenuComplexDemo />,
    source: "dropdown-menu-complex-demo",
    title: "Complex",
  },
  {
    description:
      "To enable RTL support in shadcn/ui, see the RTL configuration guide.",
    id: "rtl",
    preview: (
      <RtlPreview>
        <DropdownMenuRtlDemo />
      </RtlPreview>
    ),
    source: "dropdown-menu-rtl-demo",
    title: "RTL",
  },
];
