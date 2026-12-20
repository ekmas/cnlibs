import { SkeletonAvatarDemo } from "@/components/docs/examples/skeleton-avatar-demo";
import { SkeletonCardDemo } from "@/components/docs/examples/skeleton-card-demo";
import { SkeletonFormDemo } from "@/components/docs/examples/skeleton-form-demo";
import { SkeletonRtlDemo } from "@/components/docs/examples/skeleton-rtl-demo";
import { SkeletonTableDemo } from "@/components/docs/examples/skeleton-table-demo";
import { SkeletonTextDemo } from "@/components/docs/examples/skeleton-text-demo";
import { RtlPreview } from "@/components/docs/language-selector";
import { Skeleton } from "@/components/ui/skeleton";
import type { DocVariant } from "@/content/docs/registry";

export const title = "Skeleton";
export const description =
  "Use to show a placeholder while content is loading.";

export const links = {
  shadcn: "https://ui.shadcn.com/docs/components/skeleton",
};

export const variants: DocVariant[] = [
  {
    code: `import { Skeleton } from "@/components/ui/skeleton";

export function SkeletonDemo() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-3">
      <Skeleton className="h-32 w-full" />
      <Skeleton className="h-4 w-3/4" />
      <Skeleton className="h-4 w-1/2" />
    </div>
  );
}`,
    description:
      "Stack skeleton blocks to mirror the shape of the content that is loading.",
    id: "default",
    preview: (
      <div className="flex w-full max-w-sm flex-col gap-3">
        <Skeleton className="h-32 w-full" />
        <Skeleton className="h-4 w-3/4" />
        <Skeleton className="h-4 w-1/2" />
      </div>
    ),
    title: "Default",
  },
  {
    id: "avatar",
    preview: <SkeletonAvatarDemo />,
    source: "skeleton-avatar-demo",
    title: "Avatar",
  },
  {
    id: "text",
    preview: <SkeletonTextDemo />,
    source: "skeleton-text-demo",
    title: "Text",
  },
  {
    id: "form",
    preview: <SkeletonFormDemo />,
    source: "skeleton-form-demo",
    title: "Form",
  },
  {
    id: "table",
    preview: <SkeletonTableDemo />,
    source: "skeleton-table-demo",
    title: "Table",
  },
  {
    description:
      "To enable RTL support in shadcn/ui, see the RTL configuration guide.",
    id: "rtl",
    preview: (
      <RtlPreview>
        <SkeletonRtlDemo />
      </RtlPreview>
    ),
    source: "skeleton-rtl-demo",
    title: "RTL",
  },
  {
    description: 'styleName="base-nova"',
    id: "card",
    preview: <SkeletonCardDemo />,
    source: "skeleton-card-demo",
    title: "Card",
  },
];
