"use client";

import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
} from "@/components/ui/pagination";

export function PaginationSimpleDemo() {
  return (
    <Pagination>
      <PaginationContent>
        <PaginationItem>
          <PaginationLink href="/docs">1</PaginationLink>
        </PaginationItem>
        <PaginationItem>
          <PaginationLink href="/docs" isActive>
            2
          </PaginationLink>
        </PaginationItem>
        <PaginationItem>
          <PaginationLink href="/docs">3</PaginationLink>
        </PaginationItem>
        <PaginationItem>
          <PaginationLink href="/docs">4</PaginationLink>
        </PaginationItem>
        <PaginationItem>
          <PaginationLink href="/docs">5</PaginationLink>
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  );
}
