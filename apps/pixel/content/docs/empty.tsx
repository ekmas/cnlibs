import { InboxIcon } from "lucide-react";
import { EmptyAvatarDemo } from "@/components/docs/examples/empty-avatar-demo";
import { EmptyAvatarGroupDemo } from "@/components/docs/examples/empty-avatar-group-demo";
import { EmptyBackgroundDemo } from "@/components/docs/examples/empty-background-demo";
import { EmptyInputGroupDemo } from "@/components/docs/examples/empty-input-group-demo";
import { EmptyOutlineDemo } from "@/components/docs/examples/empty-outline-demo";
import { EmptyRtlDemo } from "@/components/docs/examples/empty-rtl-demo";
import { RtlPreview } from "@/components/docs/language-selector";
import { Button } from "@/components/ui/button";
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty";
import type { DocVariant } from "@/content/docs/registry";

export const title = "Empty";
export const description =
  "Displays an empty state with an icon, title, and action.";

export const links = {
  shadcn: "https://ui.shadcn.com/docs/components/empty",
};

export const variants: DocVariant[] = [
  {
    code: `import { InboxIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty";

export function EmptyDemo() {
  return (
    <Empty className="w-full max-w-md">
      <EmptyHeader>
        <EmptyMedia variant="icon">
          <InboxIcon />
        </EmptyMedia>
        <EmptyTitle>No messages yet</EmptyTitle>
        <EmptyDescription>
          You don't have any messages yet. Start a conversation to see it
          here.
        </EmptyDescription>
      </EmptyHeader>
      <EmptyContent>
        <Button size="sm">Start a conversation</Button>
      </EmptyContent>
    </Empty>
  );
}`,
    description:
      "Combine EmptyMedia, EmptyTitle, and EmptyDescription to explain an empty state.",
    id: "default",
    preview: (
      <Empty className="w-full max-w-md">
        <EmptyHeader>
          <EmptyMedia variant="icon">
            <InboxIcon />
          </EmptyMedia>
          <EmptyTitle>No messages yet</EmptyTitle>
          <EmptyDescription>
            You don't have any messages yet. Start a conversation to see it
            here.
          </EmptyDescription>
        </EmptyHeader>
        <EmptyContent>
          <Button size="sm">Start a conversation</Button>
        </EmptyContent>
      </Empty>
    ),
    title: "Default",
  },
  {
    description:
      "To enable RTL support in shadcn/ui, see the RTL configuration guide.",
    id: "rtl",
    preview: (
      <RtlPreview>
        <EmptyRtlDemo />
      </RtlPreview>
    ),
    source: "empty-rtl-demo",
    title: "RTL",
  },
  {
    description:
      "Use the border utility class to create an outline empty state.",
    id: "outline",
    preview: <EmptyOutlineDemo />,
    source: "empty-outline-demo",
    title: "Outline",
  },
  {
    description:
      "Use the bg-* and bg-gradient-* utilities to add a background to the empty state.",
    id: "background",
    preview: <EmptyBackgroundDemo />,
    source: "empty-background-demo",
    title: "Background",
  },
  {
    description:
      "Use the EmptyMedia component to display an avatar in the empty state.",
    id: "avatar",
    preview: <EmptyAvatarDemo />,
    source: "empty-avatar-demo",
    title: "Avatar",
  },
  {
    description:
      "Use the EmptyMedia component to display an avatar group in the empty state.",
    id: "avatar-group",
    preview: <EmptyAvatarGroupDemo />,
    source: "empty-avatar-group-demo",
    title: "Avatar Group",
  },
  {
    description:
      "You can add an InputGroup component to the EmptyContent component.",
    id: "input-group",
    preview: <EmptyInputGroupDemo />,
    source: "empty-input-group-demo",
    title: "InputGroup",
  },
];
