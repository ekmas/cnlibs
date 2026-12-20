import { DrawerDialogDemo } from "@/components/docs/examples/drawer-dialog-demo";
import { DrawerNestedDemo } from "@/components/docs/examples/drawer-nested-demo";
import { DrawerNonModalDemo } from "@/components/docs/examples/drawer-non-modal-demo";
import { DrawerSnapPointsDemo } from "@/components/docs/examples/drawer-snap-points-demo";
import { DrawerSwipeHandleDemo } from "@/components/docs/examples/drawer-swipe-handle-demo";
import { Button } from "@/components/ui/button";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer";
import type { DocVariant } from "@/content/docs/registry";

export const title = "Drawer";
export const description =
  "A panel that slides in from the edge of the screen.";

export const links = {
  shadcn: "https://ui.shadcn.com/docs/components/drawer",
};

export const variants: DocVariant[] = [
  {
    code: `import { Button } from "@/components/ui/button";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer";

export function DrawerDemo() {
  return (
    <Drawer>
      <DrawerTrigger render={<Button variant="outline">Open Drawer</Button>} />
      <DrawerContent>
        <div className="mx-auto flex w-full max-w-sm flex-col gap-4">
          <DrawerHeader>
            <DrawerTitle>Edit profile</DrawerTitle>
            <DrawerDescription>
              Make changes to your profile here. Click save when you're done.
            </DrawerDescription>
          </DrawerHeader>
          <DrawerFooter>
            <Button>Save changes</Button>
            <DrawerClose render={<Button variant="outline">Cancel</Button>} />
          </DrawerFooter>
        </div>
      </DrawerContent>
    </Drawer>
  );
}`,
    description:
      "Slides up from the bottom edge of the screen. This is the default swipe direction.",
    id: "default",
    preview: (
      <Drawer>
        <DrawerTrigger
          render={<Button variant="outline">Open Drawer</Button>}
        />
        <DrawerContent>
          <div className="mx-auto flex w-full max-w-sm flex-col gap-4">
            <DrawerHeader>
              <DrawerTitle>Edit profile</DrawerTitle>
              <DrawerDescription>
                Make changes to your profile here. Click save when you're done.
              </DrawerDescription>
            </DrawerHeader>
            <DrawerFooter>
              <Button>Save changes</Button>
              <DrawerClose render={<Button variant="outline">Cancel</Button>} />
            </DrawerFooter>
          </div>
        </DrawerContent>
      </Drawer>
    ),
    title: "Default",
  },
  {
    code: `import { Button } from "@/components/ui/button";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer";

export function DrawerRightDemo() {
  return (
    <Drawer swipeDirection="right">
      <DrawerTrigger render={<Button variant="outline">Open Side Drawer</Button>} />
      <DrawerContent>
        <DrawerHeader>
          <DrawerTitle>Notifications</DrawerTitle>
          <DrawerDescription>
            You have no new notifications.
          </DrawerDescription>
        </DrawerHeader>
        <DrawerFooter>
          <DrawerClose render={<Button variant="outline">Close</Button>} />
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  );
}`,
    description:
      "Set swipeDirection to slide the drawer in from a different edge.",
    id: "side",
    preview: (
      <Drawer swipeDirection="right">
        <DrawerTrigger
          render={<Button variant="outline">Open Side Drawer</Button>}
        />
        <DrawerContent>
          <DrawerHeader>
            <DrawerTitle>Notifications</DrawerTitle>
            <DrawerDescription>
              You have no new notifications.
            </DrawerDescription>
          </DrawerHeader>
          <DrawerFooter>
            <DrawerClose render={<Button variant="outline">Close</Button>} />
          </DrawerFooter>
        </DrawerContent>
      </Drawer>
    ),
    title: "Side",
  },
  {
    description: "Use showSwipeHandle on Drawer to render a swipe handle.",
    id: "swipe-handle",
    preview: <DrawerSwipeHandleDemo />,
    source: "drawer-swipe-handle-demo",
    title: "Swipe Handle",
  },
  {
    description:
      "Open drawers from inside another drawer. Parent drawers stay mounted and stack behind the frontmost drawer.",
    id: "nested",
    preview: <DrawerNestedDemo />,
    source: "drawer-nested-demo",
    title: "Nested",
  },
  {
    description:
      'Set modal={false} to allow interaction with the rest of the page while the drawer is open. Combine with disablePointerDismissal to prevent the drawer from closing on outside presses. Use modal="trap-focus" to keep focus inside the drawer while leaving scroll and pointer interaction unrestricted.',
    id: "non-modal",
    preview: <DrawerNonModalDemo />,
    source: "drawer-non-modal-demo",
    title: "Non Modal",
  },
  {
    description:
      "Use snapPoints to snap a drawer to preset heights. Numbers between 0 and 1 represent fractions of the viewport. Numbers greater than 1 are treated as pixel values. String values support px and rem units. Snap points apply to vertical drawers.",
    id: "snap-points",
    preview: <DrawerSnapPointsDemo />,
    source: "drawer-snap-points-demo",
    title: "Snap Points",
  },
  {
    description:
      "You can combine the Dialog and Drawer components to create a responsive dialog. This renders a Dialog component on desktop and a Drawer on mobile.",
    id: "dialog",
    preview: <DrawerDialogDemo />,
    source: "drawer-dialog-demo",
    title: "Responsive",
  },
];
