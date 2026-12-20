import { SeparatorListDemo } from "@/components/docs/examples/separator-list-demo";
import { SeparatorMenuDemo } from "@/components/docs/examples/separator-menu-demo";
import { SeparatorRtlDemo } from "@/components/docs/examples/separator-rtl-demo";
import { SeparatorVerticalDemo } from "@/components/docs/examples/separator-vertical-demo";
import { RtlPreview } from "@/components/docs/language-selector";
import { Separator } from "@/components/ui/separator";
import type { DocVariant } from "@/content/docs/registry";

export const title = "Separator";
export const description = "Visually or semantically separates content.";

export const links = {
  shadcn: "https://ui.shadcn.com/docs/components/separator",
};

export const variants: DocVariant[] = [
  {
    code: `import { Separator } from "@/components/ui/separator";

export function SeparatorDemo() {
  return (
    <div className="flex w-full max-w-md flex-col gap-4">
      <div className="space-y-1">
        <h4 className="font-heading text-sm">
          pixel/cnlibs
        </h4>
        <p className="text-muted-foreground text-sm">
          Pixel-cornered UI components.
        </p>
      </div>
      <Separator />
      <div className="flex h-5 items-center gap-4 text-sm">
        <span>Docs</span>
        <Separator orientation="vertical" />
        <span>Components</span>
        <Separator orientation="vertical" />
        <span>Themes</span>
      </div>
    </div>
  );
}`,
    description:
      "Set orientation to vertical to separate items laid out in a row.",
    id: "default",
    preview: (
      <div className="flex w-full max-w-md flex-col gap-4">
        <div className="space-y-1">
          <h4 className="font-heading text-sm">pixel/cnlibs</h4>
          <p className="text-muted-foreground text-sm">
            Pixel-cornered UI components.
          </p>
        </div>
        <Separator />
        <div className="flex h-5 items-center gap-4 text-sm">
          <span>Docs</span>
          <Separator orientation="vertical" />
          <span>Components</span>
          <Separator orientation="vertical" />
          <span>Themes</span>
        </div>
      </div>
    ),
    title: "Default",
  },
  {
    description: 'Use orientation="vertical" for a vertical separator.',
    id: "vertical",
    preview: <SeparatorVerticalDemo />,
    source: "separator-vertical-demo",
    title: "Vertical",
  },
  {
    description: "Vertical separators between menu items with descriptions.",
    id: "menu",
    preview: <SeparatorMenuDemo />,
    source: "separator-menu-demo",
    title: "Menu",
  },
  {
    description: "Horizontal separators between list items.",
    id: "list",
    preview: <SeparatorListDemo />,
    source: "separator-list-demo",
    title: "List",
  },
  {
    description:
      "To enable RTL support in shadcn/ui, see the RTL configuration guide.",
    id: "rtl",
    preview: (
      <RtlPreview>
        <SeparatorRtlDemo />
      </RtlPreview>
    ),
    source: "separator-rtl-demo",
    title: "RTL",
  },
];
