import { BreadcrumbBasicDemo } from "@/components/docs/examples/breadcrumb-basic-demo";
import { BreadcrumbDropdownDemo } from "@/components/docs/examples/breadcrumb-dropdown-demo";
import { BreadcrumbEllipsisDemo } from "@/components/docs/examples/breadcrumb-ellipsis-demo";
import { BreadcrumbLinkDemo } from "@/components/docs/examples/breadcrumb-link-demo";
import { BreadcrumbRtlDemo } from "@/components/docs/examples/breadcrumb-rtl-demo";
import { BreadcrumbSeparatorDemo } from "@/components/docs/examples/breadcrumb-separator-demo";
import { RtlPreview } from "@/components/docs/language-selector";
import {
  Breadcrumb,
  BreadcrumbEllipsis,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import type { DocVariant } from "@/content/docs/registry";

export const title = "Breadcrumb";
export const description =
  "Displays the path to the current resource using a hierarchy of links.";

export const links = {
  shadcn: "https://ui.shadcn.com/docs/components/breadcrumb",
};

export const variants: DocVariant[] = [
  {
    code: `import {
  Breadcrumb,
  BreadcrumbEllipsis,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export function BreadcrumbDemo() {
  return (
    <Breadcrumb>
      <BreadcrumbList>
        <BreadcrumbItem>
          <BreadcrumbLink href="/">Home</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <DropdownMenu>
            <DropdownMenuTrigger
              aria-label="Toggle menu"
              render={<Button size="icon-sm" variant="ghost" />}
            >
              <BreadcrumbEllipsis />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start">
              <DropdownMenuItem>Documentation</DropdownMenuItem>
              <DropdownMenuItem>Themes</DropdownMenuItem>
              <DropdownMenuItem>GitHub</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbLink href="/docs/components">Components</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbPage>Breadcrumb</BreadcrumbPage>
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
  );
}`,
    description:
      "Wrap BreadcrumbEllipsis in a DropdownMenu to reveal collapsed items on click.",
    id: "default",
    preview: (
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink href="/">Home</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <DropdownMenu>
              <DropdownMenuTrigger
                aria-label="Toggle menu"
                render={<Button size="icon-sm" variant="ghost" />}
              >
                <BreadcrumbEllipsis />
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start">
                <DropdownMenuItem>Documentation</DropdownMenuItem>
                <DropdownMenuItem>Themes</DropdownMenuItem>
                <DropdownMenuItem>GitHub</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbLink href="/docs/components">Components</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>Breadcrumb</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>
    ),
    title: "Default",
  },
  {
    description: "A basic breadcrumb with a home link and a components link.",
    id: "basic",
    preview: <BreadcrumbBasicDemo />,
    source: "breadcrumb-basic-demo",
    title: "Basic",
  },
  {
    description:
      "Use a custom component as children for <BreadcrumbSeparator /> to create a custom separator.",
    id: "separator",
    preview: <BreadcrumbSeparatorDemo />,
    source: "breadcrumb-separator-demo",
    title: "Custom separator",
  },
  {
    description:
      "You can compose <BreadcrumbItem /> with a <DropdownMenu /> to create a dropdown in the breadcrumb.",
    id: "dropdown",
    preview: <BreadcrumbDropdownDemo />,
    source: "breadcrumb-dropdown-demo",
    title: "Dropdown",
  },
  {
    description:
      "To use your router's link component, pass it to the render prop on <BreadcrumbLink />. This uses Next.js's Link; React Router's, TanStack Router's and others work the same way.",
    id: "link",
    preview: <BreadcrumbLinkDemo />,
    source: "breadcrumb-link-demo",
    title: "Link component",
  },
  {
    description:
      "We provide a <BreadcrumbEllipsis /> component to show a collapsed state when the breadcrumb is too long.",
    id: "ellipsis",
    preview: <BreadcrumbEllipsisDemo />,
    source: "breadcrumb-ellipsis-demo",
    title: "Collapsed",
  },
  {
    description:
      "To enable RTL support in shadcn/ui, see the RTL configuration guide.",
    id: "rtl",
    preview: (
      <RtlPreview>
        <BreadcrumbRtlDemo />
      </RtlPreview>
    ),
    source: "breadcrumb-rtl-demo",
    title: "RTL",
  },
];
