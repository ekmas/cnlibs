import { SpinnerBadgeDemo } from "@/components/docs/examples/spinner-badge-demo";
import { SpinnerButtonDemo } from "@/components/docs/examples/spinner-button-demo";
import { SpinnerEmptyDemo } from "@/components/docs/examples/spinner-empty-demo";
import { SpinnerInputGroupDemo } from "@/components/docs/examples/spinner-input-group-demo";
import { SpinnerRtlDemo } from "@/components/docs/examples/spinner-rtl-demo";
import { SpinnerSizeDemo } from "@/components/docs/examples/spinner-size-demo";
import { RtlPreview } from "@/components/docs/language-selector";
import { Spinner } from "@/components/ui/spinner";
import type { DocVariant } from "@/content/docs/registry";

export const title = "Spinner";
export const description = "An indicator that shows an in-progress state.";

export const links = {
  shadcn: "https://ui.shadcn.com/docs/components/spinner",
};

export const variants: DocVariant[] = [
  {
    code: `import { Spinner } from "@/components/ui/spinner";

export function SpinnerDemo() {
  return (
    <div className="flex items-center gap-2 text-muted-foreground text-sm">
      <Spinner />
      Loading...
    </div>
  );
}`,
    description: "Renders a spinning loader icon to indicate pending work.",
    id: "default",
    preview: (
      <div className="flex items-center gap-2 text-muted-foreground text-sm">
        <Spinner />
        Loading...
      </div>
    ),
    title: "Default",
  },
  {
    description:
      "Use the size-* utility class to change the size of the spinner.",
    id: "size",
    preview: <SpinnerSizeDemo />,
    source: "spinner-size-demo",
    title: "Size",
  },
  {
    description:
      'Add a spinner to a button to indicate a loading state. Place the <Spinner /> before the label with data-icon="inline-start" for a start position, or after the label with data-icon="inline-end" for an end position.',
    id: "button",
    preview: <SpinnerButtonDemo />,
    source: "spinner-button-demo",
    title: "Button",
  },
  {
    description:
      'Add a spinner to a badge to indicate a loading state. Place the <Spinner /> before the label with data-icon="inline-start" for a start position, or after the label with data-icon="inline-end" for an end position.',
    id: "badge",
    preview: <SpinnerBadgeDemo />,
    source: "spinner-badge-demo",
    title: "Badge",
  },
  {
    id: "input-group",
    preview: <SpinnerInputGroupDemo />,
    source: "spinner-input-group-demo",
    title: "Input Group",
  },
  {
    id: "empty",
    preview: <SpinnerEmptyDemo />,
    source: "spinner-empty-demo",
    title: "Empty",
  },
  {
    description:
      "To enable RTL support in shadcn/ui, see the RTL configuration guide.",
    id: "rtl",
    preview: (
      <RtlPreview>
        <SpinnerRtlDemo />
      </RtlPreview>
    ),
    source: "spinner-rtl-demo",
    title: "RTL",
  },
];
