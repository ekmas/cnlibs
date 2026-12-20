"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

// Every cell pads its text two pixels from the lines above and below. The frame
// is drawn inside the table, over the first row's top (and the last row's
// bottom when no caption line follows), so those rows add the frame's width
// (--table-line: --px-border-width, or one pixel with pixel settings via
// --pxt-on) to keep the same visible gap.
// Row lines are the cells' borders (border-separate): a collapsed border is
// painted by the table, outside a row's or a cell's mask, so it couldn't take
// the pixel type (px-line-b). Each cell keeps its padding from the lines.
function Table({ className, ...props }: React.ComponentProps<"table">) {
  return (
    <div
      data-slot="table-container"
      className="relative w-full overflow-x-auto"
    >
      <table
        data-slot="table"
        className={cn(
          "w-full border-separate border-spacing-0 px-rounded-md px-border-md [--pixel-size:5px] caption-bottom text-sm [--table-line:var(--pxt-on)_var(--px)] [&>thead>tr:first-child>*]:pt-[calc(var(--px)*2_+_var(--table-line,var(--px-border-width,2px)))] [&:not(:has(>thead))>tbody>tr:first-child>*]:pt-[calc(var(--px)*2_+_var(--table-line,var(--px-border-width,2px)))] [&:not(:has(>caption))>tfoot>tr:last-child>*]:pb-[calc(var(--px)*2_+_var(--table-line,var(--px-border-width,2px)))] [&:not(:has(>caption)):not(:has(>tfoot))>tbody>tr:last-child>*]:pb-[calc(var(--px)*2_+_var(--table-line,var(--px-border-width,2px)))]",
          className
        )}
        {...props}
      />
    </div>
  );
}

function TableHeader({ className, ...props }: React.ComponentProps<"thead">) {
  return (
    <thead
      data-slot="table-header"
      className={cn(
        "[&_tr>*]:border-b-(length:--px) [&_tr>*]:px-line [&_tr>*]:px-line-b",
        className
      )}
      {...props}
    />
  );
}

function TableBody({ className, ...props }: React.ComponentProps<"tbody">) {
  return (
    <tbody
      data-slot="table-body"
      className={cn(
        "[&_tr:last-child>*]:border-b-0 [&_tr:last-child>*]:mask-none",
        className
      )}
      {...props}
    />
  );
}

function TableFooter({ className, ...props }: React.ComponentProps<"tfoot">) {
  return (
    <tfoot
      data-slot="table-footer"
      className={cn(
        "bg-muted/50 [&>tr:first-child>*]:border-t-(length:--px) [&>tr:first-child>*]:px-line [&>tr:first-child>*]:px-line-t [&>tr:last-child>*]:border-b-0",
        className
      )}
      {...props}
    />
  );
}

function TableRow({ className, ...props }: React.ComponentProps<"tr">) {
  return (
    <tr
      data-slot="table-row"
      className={cn(
        "w-full transition-colors [&>*]:border-b-(length:--px) [&>*]:px-line [&>*]:px-line-b hover:bg-muted/50 has-aria-expanded:bg-muted/50 data-[state=selected]:bg-muted",
        className
      )}
      {...props}
    />
  );
}

function TableHead({ className, ...props }: React.ComponentProps<"th">) {
  return (
    <th
      data-slot="table-head"
      className={cn(
        "px-4 py-[calc(var(--px)*2)] text-start align-middle font-medium whitespace-nowrap text-foreground [&_button]:font-normal [&:has([role=checkbox])]:pe-0",
        className
      )}
      {...props}
    />
  );
}

function TableCell({ className, ...props }: React.ComponentProps<"td">) {
  return (
    <td
      data-slot="table-cell"
      className={cn(
        "px-4 py-[calc(var(--px)*2)] align-middle whitespace-nowrap [&:has([role=checkbox])]:pe-0",
        className
      )}
      {...props}
    />
  );
}

function TableCaption({
  className,
  ...props
}: React.ComponentProps<"caption">) {
  return (
    <caption
      data-slot="table-caption"
      className={cn(
        "px-line px-line-t border-t-(length:--px) py-4 text-sm text-muted-foreground",
        className
      )}
      {...props}
    />
  );
}

export {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
};
