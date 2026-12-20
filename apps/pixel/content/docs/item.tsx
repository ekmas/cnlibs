import { BellIcon, MailIcon } from "lucide-react";
import { ItemAvatarDemo } from "@/components/docs/examples/item-avatar-demo";
import { ItemDropdownDemo } from "@/components/docs/examples/item-dropdown-demo";
import { ItemGroupDemo } from "@/components/docs/examples/item-group-demo";
import { ItemHeaderDemo } from "@/components/docs/examples/item-header-demo";
import { ItemIconDemo } from "@/components/docs/examples/item-icon-demo";
import { ItemImageDemo } from "@/components/docs/examples/item-image-demo";
import { ItemLinkDemo } from "@/components/docs/examples/item-link-demo";
import { ItemRtlDemo } from "@/components/docs/examples/item-rtl-demo";
import { ItemSizeDemo } from "@/components/docs/examples/item-size-demo";
import { ItemVariantDemo } from "@/components/docs/examples/item-variant-demo";
import { RtlPreview } from "@/components/docs/language-selector";
import { Button } from "@/components/ui/button";
import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemGroup,
  ItemMedia,
  ItemSeparator,
  ItemTitle,
} from "@/components/ui/item";
import type { DocVariant } from "@/content/docs/registry";

export const title = "Item";
export const description =
  "A flexible list item with media, content, and actions.";

export const links = {
  shadcn: "https://ui.shadcn.com/docs/components/item",
};

export const variants: DocVariant[] = [
  {
    code: `import { BellIcon, MailIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemGroup,
  ItemMedia,
  ItemSeparator,
  ItemTitle,
} from "@/components/ui/item";

export function ItemDemo() {
  return (
    <ItemGroup className="w-full max-w-md">
      <Item variant="outline">
        <ItemMedia variant="icon">
          <BellIcon />
        </ItemMedia>
        <ItemContent>
          <ItemTitle>New comment</ItemTitle>
          <ItemDescription>Someone replied to your post.</ItemDescription>
        </ItemContent>
        <ItemActions>
          <Button size="sm" variant="outline">
            View
          </Button>
        </ItemActions>
      </Item>
      <ItemSeparator />
      <Item variant="outline">
        <ItemMedia variant="icon">
          <MailIcon />
        </ItemMedia>
        <ItemContent>
          <ItemTitle>New message</ItemTitle>
          <ItemDescription>You have a new direct message.</ItemDescription>
        </ItemContent>
        <ItemActions>
          <Button size="sm" variant="outline">
            View
          </Button>
        </ItemActions>
      </Item>
    </ItemGroup>
  );
}`,
    description:
      "Group items with an icon, title, description, and trailing actions.",
    id: "default",
    preview: (
      <ItemGroup className="w-full max-w-md">
        <Item variant="outline">
          <ItemMedia variant="icon">
            <BellIcon />
          </ItemMedia>
          <ItemContent>
            <ItemTitle>New comment</ItemTitle>
            <ItemDescription>Someone replied to your post.</ItemDescription>
          </ItemContent>
          <ItemActions>
            <Button size="sm" variant="outline">
              View
            </Button>
          </ItemActions>
        </Item>
        <ItemSeparator />
        <Item variant="outline">
          <ItemMedia variant="icon">
            <MailIcon />
          </ItemMedia>
          <ItemContent>
            <ItemTitle>New message</ItemTitle>
            <ItemDescription>You have a new direct message.</ItemDescription>
          </ItemContent>
          <ItemActions>
            <Button size="sm" variant="outline">
              View
            </Button>
          </ItemActions>
        </Item>
      </ItemGroup>
    ),
    title: "Default",
  },
  {
    description: 'Use ItemMedia with variant="icon" to display an icon.',
    id: "icon",
    preview: <ItemIconDemo />,
    source: "item-icon-demo",
    title: "Icon",
  },
  {
    description:
      'You can use ItemMedia with variant="avatar" to display an avatar.',
    id: "avatar",
    preview: <ItemAvatarDemo />,
    source: "item-avatar-demo",
    title: "Avatar",
  },
  {
    description: 'Use ItemMedia with variant="image" to display an image.',
    id: "image",
    preview: <ItemImageDemo />,
    source: "item-image-demo",
    title: "Image",
  },
  {
    description:
      "Use the render prop to render the item as a link. The hover and focus states will be applied to the anchor element.",
    id: "link",
    preview: <ItemLinkDemo />,
    source: "item-link-demo",
    title: "Link",
  },
  {
    id: "dropdown",
    preview: <ItemDropdownDemo />,
    source: "item-dropdown-demo",
    title: "Dropdown",
  },
  {
    description:
      "To enable RTL support in shadcn/ui, see the RTL configuration guide.",
    id: "rtl",
    preview: (
      <RtlPreview>
        <ItemRtlDemo />
      </RtlPreview>
    ),
    source: "item-rtl-demo",
    title: "RTL",
  },
  {
    description: "Use the variant prop to change the visual style of the item.",
    id: "variant",
    preview: <ItemVariantDemo />,
    source: "item-variant-demo",
    title: "Variant",
  },
  {
    description:
      "Use the size prop to change the size of the item. Available sizes are default, sm, and xs.",
    id: "size",
    preview: <ItemSizeDemo />,
    source: "item-size-demo",
    title: "Size",
  },
  {
    description: "Use ItemGroup to group related items together.",
    id: "group",
    preview: <ItemGroupDemo />,
    source: "item-group-demo",
    title: "Group",
  },
  {
    description: "Use ItemHeader to add a header above the item content.",
    id: "header",
    preview: <ItemHeaderDemo />,
    source: "item-header-demo",
    title: "Header",
  },
];
