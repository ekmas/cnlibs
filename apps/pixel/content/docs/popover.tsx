import { PopoverAlignmentsDemo } from "@/components/docs/examples/popover-alignments-demo";
import { PopoverBasicDemo } from "@/components/docs/examples/popover-basic-demo";
import { PopoverFormDemo } from "@/components/docs/examples/popover-form-demo";
import { PopoverRtlDemo } from "@/components/docs/examples/popover-rtl-demo";
import { RtlPreview } from "@/components/docs/language-selector";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from "@/components/ui/popover";
import type { DocVariant } from "@/content/docs/registry";

export const title = "Popover";
export const description =
  "Displays rich content in a portal, triggered by a button.";

export const links = {
  shadcn: "https://ui.shadcn.com/docs/components/popover",
};

export const variants: DocVariant[] = [
  {
    code: `import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from "@/components/ui/popover";

export function PopoverDemo() {
  return (
    <Popover>
      <PopoverTrigger render={<Button variant="outline">Open popover</Button>} />
      <PopoverContent className="w-80">
        <PopoverHeader>
          <PopoverTitle>Dimensions</PopoverTitle>
          <PopoverDescription>
            Set the dimensions for the layer.
          </PopoverDescription>
        </PopoverHeader>
        <div className="grid gap-2">
          <div className="grid grid-cols-3 items-center gap-4">
            <Label htmlFor="width">Width</Label>
            <Input id="width" defaultValue="100%" className="col-span-2 h-8" />
          </div>
          <div className="grid grid-cols-3 items-center gap-4">
            <Label htmlFor="maxWidth">Max. width</Label>
            <Input
              id="maxWidth"
              defaultValue="300px"
              className="col-span-2 h-8"
            />
          </div>
          <div className="grid grid-cols-3 items-center gap-4">
            <Label htmlFor="height">Height</Label>
            <Input id="height" defaultValue="25px" className="col-span-2 h-8" />
          </div>
          <div className="grid grid-cols-3 items-center gap-4">
            <Label htmlFor="maxHeight">Max. height</Label>
            <Input
              id="maxHeight"
              defaultValue="none"
              className="col-span-2 h-8"
            />
          </div>
        </div>
      </PopoverContent>
    </Popover>
  );
}`,
    description:
      "Swap the trigger's rendered element with render to use your own Button.",
    id: "default",
    preview: (
      <Popover>
        <PopoverTrigger
          render={<Button variant="outline">Open popover</Button>}
        />
        <PopoverContent className="w-80">
          <PopoverHeader>
            <PopoverTitle>Dimensions</PopoverTitle>
            <PopoverDescription>
              Set the dimensions for the layer.
            </PopoverDescription>
          </PopoverHeader>
          <div className="grid gap-2">
            <div className="grid grid-cols-3 items-center gap-4">
              <Label htmlFor="width">Width</Label>
              <Input
                id="width"
                defaultValue="100%"
                className="col-span-2 h-8"
              />
            </div>
            <div className="grid grid-cols-3 items-center gap-4">
              <Label htmlFor="maxWidth">Max. width</Label>
              <Input
                id="maxWidth"
                defaultValue="300px"
                className="col-span-2 h-8"
              />
            </div>
            <div className="grid grid-cols-3 items-center gap-4">
              <Label htmlFor="height">Height</Label>
              <Input
                id="height"
                defaultValue="25px"
                className="col-span-2 h-8"
              />
            </div>
            <div className="grid grid-cols-3 items-center gap-4">
              <Label htmlFor="maxHeight">Max. height</Label>
              <Input
                id="maxHeight"
                defaultValue="none"
                className="col-span-2 h-8"
              />
            </div>
          </div>
        </PopoverContent>
      </Popover>
    ),
    title: "Default",
  },
  {
    description: "A simple popover with a header, title, and description.",
    id: "basic",
    preview: <PopoverBasicDemo />,
    source: "popover-basic-demo",
    title: "Basic",
  },
  {
    description:
      "Use the align prop on PopoverContent to control the horizontal alignment.",
    id: "alignments",
    preview: <PopoverAlignmentsDemo />,
    source: "popover-alignments-demo",
    title: "Align",
  },
  {
    description: "A popover with form fields inside.",
    id: "form",
    preview: <PopoverFormDemo />,
    source: "popover-form-demo",
    title: "With Form",
  },
  {
    description:
      "To enable RTL support in shadcn/ui, see the RTL configuration guide.",
    id: "rtl",
    preview: (
      <RtlPreview>
        <PopoverRtlDemo />
      </RtlPreview>
    ),
    source: "popover-rtl-demo",
    title: "RTL",
  },
];
