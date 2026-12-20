import { ChevronRightIcon, Loader2Icon, PlusIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { DocVariant } from "@/content/docs/registry";

export const title = "Button";
export const description =
  "Displays a button or a component that looks like a button.";

export const links = {
  shadcn: "https://ui.shadcn.com/docs/components/button",
};

export const variants: DocVariant[] = [
  {
    code: `import { Button } from "@/components/ui/button";

export function ButtonDemo() {
  return <Button>Button</Button>;
}`,
    description: "The default button, used for primary actions.",
    id: "default",
    preview: <Button>Button</Button>,
    title: "Default",
  },
  {
    code: `import { Button } from "@/components/ui/button";

export function ButtonGradientDemo() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Button variant="gradient">Horizontal</Button>
      <Button variant="gradient-vertical">Vertical</Button>
    </div>
  );
}`,
    description:
      "Stepped gradients, horizontal or vertical. Horizontal gradients have nine even bands; vertical ones step once per pixel row. The first band is the theme's --primary and the rest fade toward the background; set --px-gradient-color to start from another color, or --px-gradient-from and --px-gradient-to to pick both ends.",
    id: "gradient",
    preview: (
      <div className="flex flex-wrap items-center gap-3">
        <Button variant="gradient">Horizontal</Button>
        <Button variant="gradient-vertical">Vertical</Button>
      </div>
    ),
    title: "Gradient",
  },
  {
    code: `import { Button } from "@/components/ui/button";

export function ButtonGradientStepsDemo() {
  return (
    <div className="flex flex-col items-start gap-3">
      <Button className="px-gradient-steps-6" variant="gradient">
        6 Step Gradient
      </Button>
      <Button className="px-gradient-steps-12" variant="gradient">
        12 Step Gradient
      </Button>
    </div>
  );
}`,
    description:
      "Horizontal gradients have nine steps by default. Add px-gradient-steps-6 for fewer, wider steps on short buttons, or px-gradient-steps-12 for more, narrower steps on long ones.",
    id: "gradient-steps",
    preview: (
      <div className="flex flex-col items-start gap-3">
        <Button className="px-gradient-steps-6" variant="gradient">
          6 Step Gradient
        </Button>
        <Button className="px-gradient-steps-12" variant="gradient">
          12 Step Gradient
        </Button>
      </div>
    ),
    title: "Gradient Steps",
  },
  {
    code: `import { Button } from "@/components/ui/button";

export function ButtonRippleDemo() {
  return <Button effect="ripple">Ripple</Button>;
}`,
    description:
      'Add effect="ripple" to a default button for a pixel ripple on press. It lives in button-ripple.tsx, which the CLI installs with the button.',
    id: "ripple",
    preview: <Button effect="ripple">Ripple</Button>,
    title: "Ripple",
  },
  {
    code: `import { Button } from "@/components/ui/button";

export function ButtonOutlineDemo() {
  return <Button variant="outline">Outline</Button>;
}`,
    description: "A button with a pixel border and a transparent background.",
    id: "outline",
    preview: <Button variant="outline">Outline</Button>,
    title: "Outline",
  },
  {
    code: `import { Button } from "@/components/ui/button";

export function ButtonSecondaryDemo() {
  return <Button variant="secondary">Secondary</Button>;
}`,
    description: "A less prominent button for secondary actions.",
    id: "secondary",
    preview: <Button variant="secondary">Secondary</Button>,
    title: "Secondary",
  },
  {
    code: `import { Button } from "@/components/ui/button";

export function ButtonGhostDemo() {
  return <Button variant="ghost">Ghost</Button>;
}`,
    description: "A borderless button that only shows its surface on hover.",
    id: "ghost",
    preview: <Button variant="ghost">Ghost</Button>,
    title: "Ghost",
  },
  {
    code: `import { Button } from "@/components/ui/button";

export function ButtonDestructiveDemo() {
  return <Button variant="destructive">Delete</Button>;
}`,
    description: "Signals a destructive or irreversible action.",
    id: "destructive",
    preview: <Button variant="destructive">Delete</Button>,
    title: "Destructive",
  },
  {
    code: `import { PlusIcon } from "lucide-react";
import { Button } from "@/components/ui/button";

export function ButtonSizesDemo() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Button size="xs">Extra Small</Button>
      <Button size="sm">Small</Button>
      <Button size="default">Default</Button>
      <Button size="lg">Large</Button>
      <Button size="icon-xs">
        <PlusIcon />
      </Button>
      <Button size="icon-sm">
        <PlusIcon />
      </Button>
      <Button size="icon">
        <PlusIcon />
      </Button>
      <Button size="icon-lg">
        <PlusIcon />
      </Button>
    </div>
  );
}`,
    description:
      "Every button size, from extra small to large, with matching icon-only sizes.",
    id: "sizes",
    preview: (
      <div className="flex flex-wrap items-center gap-3">
        <Button size="xs">Extra Small</Button>
        <Button size="sm">Small</Button>
        <Button size="default">Default</Button>
        <Button size="lg">Large</Button>
        <Button size="icon-xs">
          <PlusIcon />
        </Button>
        <Button size="icon-sm">
          <PlusIcon />
        </Button>
        <Button size="icon">
          <PlusIcon />
        </Button>
        <Button size="icon-lg">
          <PlusIcon />
        </Button>
      </div>
    ),
    title: "Sizes",
  },
  {
    code: `import { ChevronRightIcon } from "lucide-react";
import { Button } from "@/components/ui/button";

export function ButtonWithIconDemo() {
  return (
    <Button variant="outline">
      Next
      <ChevronRightIcon data-icon="inline-end" />
    </Button>
  );
}`,
    description:
      "Buttons can include an inline icon before or after the label.",
    id: "with-icon",
    preview: (
      <Button variant="outline">
        Next
        <ChevronRightIcon data-icon="inline-end" />
      </Button>
    ),
    title: "With Icon",
  },
  {
    code: `import { Loader2Icon } from "lucide-react";
import { Button } from "@/components/ui/button";

export function ButtonLoadingDemo() {
  return (
    <Button disabled>
      <Loader2Icon className="animate-spin" data-icon="inline-start" />
      Please wait
    </Button>
  );
}`,
    description: "Disable the button and show a spinner while work is pending.",
    id: "loading",
    preview: (
      <Button disabled>
        <Loader2Icon className="animate-spin" data-icon="inline-start" />
        Please wait
      </Button>
    ),
    title: "Loading",
  },
];
