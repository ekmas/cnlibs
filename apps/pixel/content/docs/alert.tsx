import { AlertCircleIcon, CheckCircle2Icon } from "lucide-react";
import { AlertActionDemo } from "@/components/docs/examples/alert-action-demo";
import { AlertBasicDemo } from "@/components/docs/examples/alert-basic-demo";
import { AlertColorsDemo } from "@/components/docs/examples/alert-colors-demo";
import { AlertRtlDemo } from "@/components/docs/examples/alert-rtl-demo";
import { RtlPreview } from "@/components/docs/language-selector";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import type { DocVariant } from "@/content/docs/registry";

export const title = "Alert";
export const description = "Displays a callout for user attention.";

export const links = {
  shadcn: "https://ui.shadcn.com/docs/components/alert",
};

export const variants: DocVariant[] = [
  {
    code: `import { CheckCircle2Icon } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

export function AlertDemo() {
  return (
    <Alert className="w-full max-w-md">
      <CheckCircle2Icon />
      <AlertTitle>Success! Your changes have been saved</AlertTitle>
      <AlertDescription>
        This is an alert with an icon, a title, and a description.
      </AlertDescription>
    </Alert>
  );
}`,
    description: "A basic alert with an icon, title, and description.",
    id: "default",
    preview: (
      <Alert className="w-full max-w-md">
        <CheckCircle2Icon />
        <AlertTitle>Success! Your changes have been saved</AlertTitle>
        <AlertDescription>
          This is an alert with an icon, a title, and a description.
        </AlertDescription>
      </Alert>
    ),
    title: "Default",
  },
  {
    code: `import { AlertCircleIcon } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

export function AlertDestructiveDemo() {
  return (
    <Alert className="w-full max-w-md" variant="destructive">
      <AlertCircleIcon />
      <AlertTitle>Unable to process your payment.</AlertTitle>
      <AlertDescription>
        Please verify your billing information and try again.
      </AlertDescription>
    </Alert>
  );
}`,
    description: "Use the destructive variant to signal an error.",
    id: "destructive",
    preview: (
      <Alert className="w-full max-w-md" variant="destructive">
        <AlertCircleIcon />
        <AlertTitle>Unable to process your payment.</AlertTitle>
        <AlertDescription>
          Please verify your billing information and try again.
        </AlertDescription>
      </Alert>
    ),
    title: "Destructive",
  },
  {
    description: "A basic alert with an icon, title and description.",
    id: "basic",
    preview: <AlertBasicDemo />,
    source: "alert-basic-demo",
    title: "Basic",
  },
  {
    description:
      "Use AlertAction to add a button or other action element to the alert.",
    id: "action",
    preview: <AlertActionDemo />,
    source: "alert-action-demo",
    title: "Action",
  },
  {
    description:
      "You can customize the alert colors by adding custom classes such as bg-amber-50 dark:bg-amber-950 to the Alert component.",
    id: "colors",
    preview: <AlertColorsDemo />,
    source: "alert-colors-demo",
    title: "Custom Colors",
  },
  {
    description:
      "To enable RTL support in shadcn/ui, see the RTL configuration guide.",
    id: "rtl",
    preview: (
      <RtlPreview>
        <AlertRtlDemo />
      </RtlPreview>
    ),
    source: "alert-rtl-demo",
    title: "RTL",
  },
];
