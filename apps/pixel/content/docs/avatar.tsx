import { AvatarBadgeDemo } from "@/components/docs/examples/avatar-badge-demo";
import { AvatarBadgeIconDemo } from "@/components/docs/examples/avatar-badge-icon-demo";
import { AvatarBasicDemo } from "@/components/docs/examples/avatar-basic-demo";
import { AvatarDropdownDemo } from "@/components/docs/examples/avatar-dropdown-demo";
import { AvatarGroupCountDemo } from "@/components/docs/examples/avatar-group-count-demo";
import { AvatarGroupCountIconDemo } from "@/components/docs/examples/avatar-group-count-icon-demo";
import { AvatarRtlDemo } from "@/components/docs/examples/avatar-rtl-demo";
import { RtlPreview } from "@/components/docs/language-selector";
import {
  Avatar,
  AvatarFallback,
  AvatarGroup,
  AvatarGroupCount,
  AvatarImage,
} from "@/components/ui/avatar";
import type { DocVariant } from "@/content/docs/registry";

export const title = "Avatar";
export const description =
  "An image element with a fallback for representing the user.";

export const links = {
  shadcn: "https://ui.shadcn.com/docs/components/avatar",
};

export const variants: DocVariant[] = [
  {
    code: `import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

export function AvatarDemo() {
  return (
    <Avatar>
      <AvatarImage alt="@shadcn" src="https://github.com/shadcn.png" />
      <AvatarFallback>CN</AvatarFallback>
    </Avatar>
  );
}`,
    description:
      "Renders the image when it loads, falling back to the fallback content otherwise.",
    id: "default",
    preview: (
      <Avatar>
        <AvatarImage alt="@shadcn" src="https://github.com/shadcn.png" />
        <AvatarFallback>CN</AvatarFallback>
      </Avatar>
    ),
    title: "Default",
  },
  {
    code: `import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

export function AvatarSizesDemo() {
  return (
    <div className="flex items-center gap-3">
      <Avatar size="sm">
        <AvatarImage alt="@shadcn" src="https://github.com/shadcn.png" />
        <AvatarFallback>CN</AvatarFallback>
      </Avatar>
      <Avatar size="default">
        <AvatarImage alt="@shadcn" src="https://github.com/shadcn.png" />
        <AvatarFallback>CN</AvatarFallback>
      </Avatar>
      <Avatar size="lg">
        <AvatarImage alt="@shadcn" src="https://github.com/shadcn.png" />
        <AvatarFallback>CN</AvatarFallback>
      </Avatar>
    </div>
  );
}`,
    description: "Every avatar size, from small to large.",
    id: "sizes",
    preview: (
      <div className="flex items-center gap-3">
        <Avatar size="sm">
          <AvatarImage alt="@shadcn" src="https://github.com/shadcn.png" />
          <AvatarFallback>CN</AvatarFallback>
        </Avatar>
        <Avatar size="default">
          <AvatarImage alt="@shadcn" src="https://github.com/shadcn.png" />
          <AvatarFallback>CN</AvatarFallback>
        </Avatar>
        <Avatar size="lg">
          <AvatarImage alt="@shadcn" src="https://github.com/shadcn.png" />
          <AvatarFallback>CN</AvatarFallback>
        </Avatar>
      </div>
    ),
    title: "Sizes",
  },
  {
    code: `import {
  Avatar,
  AvatarFallback,
  AvatarGroup,
  AvatarGroupCount,
  AvatarImage,
} from "@/components/ui/avatar";

export function AvatarGroupDemo() {
  return (
    <AvatarGroup>
      <Avatar className="z-10">
        <AvatarImage alt="@shadcn" src="https://github.com/shadcn.png" />
        <AvatarFallback>CN</AvatarFallback>
      </Avatar>
      <Avatar className="z-20">
        <AvatarImage alt="@vercel" src="https://github.com/vercel.png" />
        <AvatarFallback>VC</AvatarFallback>
      </Avatar>
      <Avatar className="z-30">
        <AvatarFallback>KL</AvatarFallback>
      </Avatar>
      <AvatarGroupCount className="z-40">+3</AvatarGroupCount>
    </AvatarGroup>
  );
}`,
    description: "Stack avatars together with an overflow count.",
    id: "group",
    preview: (
      <AvatarGroup>
        <Avatar className="z-10">
          <AvatarImage alt="@shadcn" src="https://github.com/shadcn.png" />
          <AvatarFallback>CN</AvatarFallback>
        </Avatar>
        <Avatar className="z-20">
          <AvatarImage alt="@vercel" src="https://github.com/vercel.png" />
          <AvatarFallback>VC</AvatarFallback>
        </Avatar>
        <Avatar className="z-30">
          <AvatarFallback>KL</AvatarFallback>
        </Avatar>
        <AvatarGroupCount className="z-40">+3</AvatarGroupCount>
      </AvatarGroup>
    ),
    title: "Group",
  },
  {
    description: "A basic avatar component with an image and a fallback.",
    id: "basic",
    preview: <AvatarBasicDemo />,
    source: "avatar-basic-demo",
    title: "Basic",
  },
  {
    description:
      "Use the AvatarBadge component to add a badge to the avatar. The badge is positioned at the bottom right of the avatar.",
    id: "badge",
    preview: <AvatarBadgeDemo />,
    source: "avatar-badge-demo",
    title: "Badge",
  },
  {
    description: "You can also use an icon inside <AvatarBadge>.",
    id: "badge-icon",
    preview: <AvatarBadgeIconDemo />,
    source: "avatar-badge-icon-demo",
    title: "Badge with Icon",
  },
  {
    description: "Use <AvatarGroupCount> to add a count to the group.",
    id: "group-count",
    preview: <AvatarGroupCountDemo />,
    source: "avatar-group-count-demo",
    title: "Avatar Group Count",
  },
  {
    description: "You can also use an icon inside <AvatarGroupCount>.",
    id: "group-count-icon",
    preview: <AvatarGroupCountIconDemo />,
    source: "avatar-group-count-icon-demo",
    title: "Avatar Group with Icon",
  },
  {
    description:
      "You can use the Avatar component as a trigger for a dropdown menu.",
    id: "dropdown",
    preview: <AvatarDropdownDemo />,
    source: "avatar-dropdown-demo",
    title: "Dropdown",
  },
  {
    description:
      "To enable RTL support in shadcn/ui, see the RTL configuration guide.",
    id: "rtl",
    preview: (
      <RtlPreview>
        <AvatarRtlDemo />
      </RtlPreview>
    ),
    source: "avatar-rtl-demo",
    title: "RTL",
  },
];
