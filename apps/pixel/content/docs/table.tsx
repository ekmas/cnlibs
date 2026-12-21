import { TableActionsDemo } from "@/components/docs/examples/table-actions-demo";
import { TableFooterDemo } from "@/components/docs/examples/table-footer-demo";
import { TableRtlDemo } from "@/components/docs/examples/table-rtl-demo";
import { RtlPreview } from "@/components/docs/language-selector";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import type { DocVariant } from "@/content/docs/registry";

export const title = "Table";
export const description = "A responsive table component.";

export const links = {
  shadcn: "https://ui.shadcn.com/docs/components/table",
};

const invoices = [
  {
    amount: "$250.00",
    invoice: "INV001",
    method: "Credit Card",
    status: "Paid",
  },
  {
    amount: "$150.00",
    invoice: "INV002",
    method: "PayPal",
    status: "Pending",
  },
  {
    amount: "$350.00",
    invoice: "INV003",
    method: "Bank Transfer",
    status: "Unpaid",
  },
];

export const variants: DocVariant[] = [
  {
    code: `import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

const invoices = [
  { invoice: "INV001", status: "Paid", method: "Credit Card", amount: "$250.00" },
  { invoice: "INV002", status: "Pending", method: "PayPal", amount: "$150.00" },
  { invoice: "INV003", status: "Unpaid", method: "Bank Transfer", amount: "$350.00" },
];

export function TableDemo() {
  return (
    <Table>
      <TableCaption>A list of your recent invoices.</TableCaption>
      <TableHeader>
        <TableRow>
          <TableHead>Invoice</TableHead>
          <TableHead>Status</TableHead>
          <TableHead>Method</TableHead>
          <TableHead className="text-right">Amount</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {invoices.map((invoice) => (
          <TableRow key={invoice.invoice}>
            <TableCell className="font-medium">{invoice.invoice}</TableCell>
            <TableCell>{invoice.status}</TableCell>
            <TableCell>{invoice.method}</TableCell>
            <TableCell className="text-right">{invoice.amount}</TableCell>
          </TableRow>
        ))}
      </TableBody>
      <TableFooter>
        <TableRow>
          <TableCell colSpan={3}>Total</TableCell>
          <TableCell className="text-right">$750.00</TableCell>
        </TableRow>
      </TableFooter>
    </Table>
  );
}`,
    description:
      "Compose Table with TableHeader, TableBody, and TableRow to render a small dataset.",
    id: "default",
    preview: (
      <Table>
        <TableCaption>A list of your recent invoices.</TableCaption>
        <TableHeader>
          <TableRow>
            <TableHead>Invoice</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Method</TableHead>
            <TableHead className="text-right">Amount</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {invoices.map((invoice) => (
            <TableRow key={invoice.invoice}>
              <TableCell className="font-medium">{invoice.invoice}</TableCell>
              <TableCell>{invoice.status}</TableCell>
              <TableCell>{invoice.method}</TableCell>
              <TableCell className="text-right">{invoice.amount}</TableCell>
            </TableRow>
          ))}
        </TableBody>
        <TableFooter>
          <TableRow>
            <TableCell colSpan={3}>Total</TableCell>
            <TableCell className="text-right">$750.00</TableCell>
          </TableRow>
        </TableFooter>
      </Table>
    ),
    title: "Default",
  },
  {
    description:
      "Use the <TableFooter /> component to add a footer to the table.",
    id: "footer",
    preview: <TableFooterDemo />,
    source: "table-footer-demo",
    title: "Footer",
  },
  {
    description:
      "A table showing actions for each row using a <DropdownMenu /> component.",
    id: "actions",
    preview: <TableActionsDemo />,
    source: "table-actions-demo",
    title: "Actions",
  },
  {
    description:
      "To enable RTL support in shadcn/ui, see the RTL configuration guide.",
    id: "rtl",
    preview: (
      <RtlPreview>
        <TableRtlDemo />
      </RtlPreview>
    ),
    source: "table-rtl-demo",
    title: "RTL",
  },
];
