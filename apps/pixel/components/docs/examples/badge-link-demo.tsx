"use client";

import { ArrowUpRightIcon } from "lucide-react";

import { Badge } from "@/components/ui/badge";

export function BadgeLinkDemo() {
  return (
    <Badge render={<a href="#link" />}>
      Open Link <ArrowUpRightIcon data-icon="inline-end" />
    </Badge>
  );
}
