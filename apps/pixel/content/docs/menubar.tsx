import { MenubarCheckboxDemo } from "@/components/docs/examples/menubar-checkbox-demo";
import { MenubarIconsDemo } from "@/components/docs/examples/menubar-icons-demo";
import { MenubarRadioDemo } from "@/components/docs/examples/menubar-radio-demo";
import { MenubarRtlDemo } from "@/components/docs/examples/menubar-rtl-demo";
import { MenubarSubmenuDemo } from "@/components/docs/examples/menubar-submenu-demo";
import { RtlPreview } from "@/components/docs/language-selector";
import {
  Menubar,
  MenubarCheckboxItem,
  MenubarContent,
  MenubarItem,
  MenubarMenu,
  MenubarRadioGroup,
  MenubarRadioItem,
  MenubarSeparator,
  MenubarShortcut,
  MenubarSub,
  MenubarSubContent,
  MenubarSubTrigger,
  MenubarTrigger,
} from "@/components/ui/menubar";
import type { DocVariant } from "@/content/docs/registry";

export const title = "Menubar";
export const description =
  "A visually persistent menu common in desktop applications.";

export const links = {
  shadcn: "https://ui.shadcn.com/docs/components/menubar",
};

export const variants: DocVariant[] = [
  {
    code: `import {
  Menubar,
  MenubarCheckboxItem,
  MenubarContent,
  MenubarItem,
  MenubarMenu,
  MenubarRadioGroup,
  MenubarRadioItem,
  MenubarSeparator,
  MenubarShortcut,
  MenubarSub,
  MenubarSubContent,
  MenubarSubTrigger,
  MenubarTrigger,
} from "@/components/ui/menubar";

export function MenubarDemo() {
  return (
    <Menubar>
      <MenubarMenu>
        <MenubarTrigger>File</MenubarTrigger>
        <MenubarContent>
          <MenubarItem>
            New Tab <MenubarShortcut>⌘T</MenubarShortcut>
          </MenubarItem>
          <MenubarItem>
            New Window <MenubarShortcut>⌘N</MenubarShortcut>
          </MenubarItem>
          <MenubarSeparator />
          <MenubarSub>
            <MenubarSubTrigger>Share</MenubarSubTrigger>
            <MenubarSubContent>
              <MenubarItem>Email link</MenubarItem>
              <MenubarItem>Copy link</MenubarItem>
            </MenubarSubContent>
          </MenubarSub>
          <MenubarSeparator />
          <MenubarItem>Print...</MenubarItem>
        </MenubarContent>
      </MenubarMenu>
      <MenubarMenu>
        <MenubarTrigger>Edit</MenubarTrigger>
        <MenubarContent>
          <MenubarItem>
            Undo <MenubarShortcut>⌘Z</MenubarShortcut>
          </MenubarItem>
          <MenubarItem>
            Redo <MenubarShortcut>⇧⌘Z</MenubarShortcut>
          </MenubarItem>
          <MenubarSeparator />
          <MenubarCheckboxItem defaultChecked>
            Show Bookmarks
          </MenubarCheckboxItem>
          <MenubarSeparator />
          <MenubarRadioGroup defaultValue="medium">
            <MenubarRadioItem value="small">Small</MenubarRadioItem>
            <MenubarRadioItem value="medium">Medium</MenubarRadioItem>
            <MenubarRadioItem value="large">Large</MenubarRadioItem>
          </MenubarRadioGroup>
        </MenubarContent>
      </MenubarMenu>
    </Menubar>
  );
}`,
    description:
      "Compose menus with items, shortcuts, submenus, checkbox items and radio groups.",
    id: "default",
    preview: (
      <Menubar>
        <MenubarMenu>
          <MenubarTrigger>File</MenubarTrigger>
          <MenubarContent>
            <MenubarItem>
              New Tab <MenubarShortcut>⌘T</MenubarShortcut>
            </MenubarItem>
            <MenubarItem>
              New Window <MenubarShortcut>⌘N</MenubarShortcut>
            </MenubarItem>
            <MenubarSeparator />
            <MenubarSub>
              <MenubarSubTrigger>Share</MenubarSubTrigger>
              <MenubarSubContent>
                <MenubarItem>Email link</MenubarItem>
                <MenubarItem>Copy link</MenubarItem>
              </MenubarSubContent>
            </MenubarSub>
            <MenubarSeparator />
            <MenubarItem>Print...</MenubarItem>
          </MenubarContent>
        </MenubarMenu>
        <MenubarMenu>
          <MenubarTrigger>Edit</MenubarTrigger>
          <MenubarContent>
            <MenubarItem>
              Undo <MenubarShortcut>⌘Z</MenubarShortcut>
            </MenubarItem>
            <MenubarItem>
              Redo <MenubarShortcut>⇧⌘Z</MenubarShortcut>
            </MenubarItem>
            <MenubarSeparator />
            <MenubarCheckboxItem defaultChecked>
              Show Bookmarks
            </MenubarCheckboxItem>
            <MenubarSeparator />
            <MenubarRadioGroup defaultValue="medium">
              <MenubarRadioItem value="small">Small</MenubarRadioItem>
              <MenubarRadioItem value="medium">Medium</MenubarRadioItem>
              <MenubarRadioItem value="large">Large</MenubarRadioItem>
            </MenubarRadioGroup>
          </MenubarContent>
        </MenubarMenu>
      </Menubar>
    ),
    title: "Default",
  },
  {
    description: "Use MenubarCheckboxItem for toggleable options.",
    id: "checkbox",
    preview: <MenubarCheckboxDemo />,
    source: "menubar-checkbox-demo",
    title: "Checkbox",
  },
  {
    description:
      "Use MenubarRadioGroup and MenubarRadioItem for single-select options.",
    id: "radio",
    preview: <MenubarRadioDemo />,
    source: "menubar-radio-demo",
    title: "Radio",
  },
  {
    description:
      "Use MenubarSub, MenubarSubTrigger, and MenubarSubContent for nested menus.",
    id: "submenu",
    preview: <MenubarSubmenuDemo />,
    source: "menubar-submenu-demo",
    title: "Submenu",
  },
  {
    id: "icons",
    preview: <MenubarIconsDemo />,
    source: "menubar-icons-demo",
    title: "With Icons",
  },
  {
    description:
      "To enable RTL support in shadcn/ui, see the RTL configuration guide.",
    id: "rtl",
    preview: (
      <RtlPreview>
        <MenubarRtlDemo />
      </RtlPreview>
    ),
    source: "menubar-rtl-demo",
    title: "RTL",
  },
];
