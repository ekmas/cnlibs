import { PaginationIconsOnlyDemo } from "@/components/docs/examples/pagination-icons-only-demo";
import { PaginationRtlDemo } from "@/components/docs/examples/pagination-rtl-demo";
import { PaginationSimpleDemo } from "@/components/docs/examples/pagination-simple-demo";
import { RtlPreview } from "@/components/docs/language-selector";
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";
import type { DocVariant } from "@/content/docs/registry";

export const title = "Pagination";
export const description =
  "Pagination with page navigation, next and previous links.";

export const links = {
  shadcn: "https://ui.shadcn.com/docs/components/pagination",
};

export const variants: DocVariant[] = [
  {
    code: `import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";

export function PaginationDemo() {
  return (
    <Pagination>
      <PaginationContent>
        <PaginationItem>
          <PaginationPrevious href="#" />
        </PaginationItem>
        <PaginationItem>
          <PaginationLink href="#" isActive>
            1
          </PaginationLink>
        </PaginationItem>
        <PaginationItem>
          <PaginationLink href="#">2</PaginationLink>
        </PaginationItem>
        <PaginationItem>
          <PaginationLink href="#">3</PaginationLink>
        </PaginationItem>
        <PaginationItem>
          <PaginationEllipsis />
        </PaginationItem>
        <PaginationItem>
          <PaginationNext href="#" />
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  );
}`,
    description: "Mark the current page with isActive on PaginationLink.",
    id: "default",
    preview: (
      <Pagination>
        <PaginationContent>
          <PaginationItem>
            <PaginationPrevious href="#" />
          </PaginationItem>
          <PaginationItem>
            <PaginationLink href="#" isActive>
              1
            </PaginationLink>
          </PaginationItem>
          <PaginationItem>
            <PaginationLink href="#">2</PaginationLink>
          </PaginationItem>
          <PaginationItem>
            <PaginationLink href="#">3</PaginationLink>
          </PaginationItem>
          <PaginationItem>
            <PaginationEllipsis />
          </PaginationItem>
          <PaginationItem>
            <PaginationNext href="#" />
          </PaginationItem>
        </PaginationContent>
      </Pagination>
    ),
    title: "Default",
  },
  {
    description: "A simple pagination with only page numbers.",
    id: "simple",
    preview: <PaginationSimpleDemo />,
    source: "pagination-simple-demo",
    title: "Simple",
  },
  {
    description:
      "Use just the previous and next buttons without page numbers. This is useful for data tables with a rows per page selector.",
    id: "icons-only",
    preview: <PaginationIconsOnlyDemo />,
    source: "pagination-icons-only-demo",
    title: "Icons Only",
  },
  {
    description:
      "To enable RTL support in shadcn/ui, see the RTL configuration guide.",
    id: "rtl",
    preview: (
      <RtlPreview>
        <PaginationRtlDemo />
      </RtlPreview>
    ),
    source: "pagination-rtl-demo",
    title: "RTL",
  },
];
