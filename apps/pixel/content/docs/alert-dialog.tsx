import { AlertDialogBasicDemo } from "@/components/docs/examples/alert-dialog-basic-demo";
import { AlertDialogDestructiveDemo } from "@/components/docs/examples/alert-dialog-destructive-demo";
import { AlertDialogMediaDemo } from "@/components/docs/examples/alert-dialog-media-demo";
import { AlertDialogRtlDemo } from "@/components/docs/examples/alert-dialog-rtl-demo";
import { AlertDialogSmallDemo } from "@/components/docs/examples/alert-dialog-small-demo";
import { AlertDialogSmallMediaDemo } from "@/components/docs/examples/alert-dialog-small-media-demo";
import { RtlPreview } from "@/components/docs/language-selector";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import type { DocVariant } from "@/content/docs/registry";

export const title = "Alert Dialog";
export const description =
  "A modal dialog that interrupts the user with important content and expects a response.";

export const links = {
  shadcn: "https://ui.shadcn.com/docs/components/alert-dialog",
};

export const variants: DocVariant[] = [
  {
    code: `import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";

export function AlertDialogDemo() {
  return (
    <AlertDialog>
      <AlertDialogTrigger render={<Button variant="outline">Delete Account</Button>} />
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
          <AlertDialogDescription>
            This action cannot be undone. This will permanently delete your
            account and remove your data from our servers.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
          <AlertDialogAction>Continue</AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}`,
    description:
      "Opens a modal that interrupts the user and asks them to confirm a destructive action.",
    id: "default",
    preview: (
      <AlertDialog>
        <AlertDialogTrigger
          render={<Button variant="outline">Delete Account</Button>}
        />
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone. This will permanently delete your
              account and remove your data from our servers.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction>Continue</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    ),
    title: "Default",
  },
  {
    description:
      "A basic alert dialog with a title, description, and cancel and continue buttons.",
    id: "basic",
    preview: <AlertDialogBasicDemo />,
    source: "alert-dialog-basic-demo",
    title: "Basic",
  },
  {
    description: 'Use the size="sm" prop to make the alert dialog smaller.',
    id: "small",
    preview: <AlertDialogSmallDemo />,
    source: "alert-dialog-small-demo",
    title: "Small",
  },
  {
    description:
      "Use the AlertDialogMedia component to add a media element such as an icon or image to the alert dialog.",
    id: "media",
    preview: <AlertDialogMediaDemo />,
    source: "alert-dialog-media-demo",
    title: "Media",
  },
  {
    description:
      'Use the size="sm" prop to make the alert dialog smaller and the AlertDialogMedia component to add a media element such as an icon or image to the alert dialog.',
    id: "small-media",
    preview: <AlertDialogSmallMediaDemo />,
    source: "alert-dialog-small-media-demo",
    title: "Small with Media",
  },
  {
    description:
      "Use the AlertDialogAction component to add a destructive action button to the alert dialog.",
    id: "destructive",
    preview: <AlertDialogDestructiveDemo />,
    source: "alert-dialog-destructive-demo",
    title: "Destructive",
  },
  {
    description:
      "To enable RTL support in shadcn/ui, see the RTL configuration guide.",
    id: "rtl",
    preview: (
      <RtlPreview>
        <AlertDialogRtlDemo />
      </RtlPreview>
    ),
    source: "alert-dialog-rtl-demo",
    title: "RTL",
  },
];
