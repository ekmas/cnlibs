import { CardEdgeToEdgeDemo } from "@/components/docs/examples/card-edge-to-edge-demo";
import { CardImageDemo } from "@/components/docs/examples/card-image-demo";
import { CardRtlDemo } from "@/components/docs/examples/card-rtl-demo";
import { CardSmallDemo } from "@/components/docs/examples/card-small-demo";
import { CardSpacingDemo } from "@/components/docs/examples/card-spacing-demo";
import { RtlPreview } from "@/components/docs/language-selector";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import type { DocVariant } from "@/content/docs/registry";

export const title = "Card";
export const description = "Displays a card with header, content, and footer.";

export const links = {
  shadcn: "https://ui.shadcn.com/docs/components/card",
};

export const variants: DocVariant[] = [
  {
    code: `import { Button } from "@/components/ui/button";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export function CardDemo() {
  return (
    <Card className="w-full max-w-md">
      <CardHeader>
        <CardTitle>Login to your account</CardTitle>
        <CardDescription>
          Enter your email below to login to your account
        </CardDescription>
        <CardAction>
          <Button variant="ghost">Sign Up</Button>
        </CardAction>
      </CardHeader>
      <CardContent>
        <form>
          <div className="flex flex-col gap-6">
            <div className="grid gap-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                placeholder="m@example.com"
                required
              />
            </div>
            <div className="grid gap-2">
              <div className="flex items-center">
                <Label htmlFor="password">Password</Label>
                <button
                  type="button"
                  className="ml-auto inline-block text-xs px-underline"
                >
                  Forgot your password?
                </button>
              </div>
              <Input id="password" type="password" required />
            </div>
          </div>
        </form>
      </CardContent>
      <CardFooter className="flex-col gap-2">
        <Button type="submit" className="w-full">
          Login
        </Button>
        <Button variant="outline" className="w-full">
          Login with Google
        </Button>
      </CardFooter>
    </Card>
  );
}`,
    description: "A login card with a header, form fields, and footer actions.",
    id: "default",
    preview: (
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle>Login to your account</CardTitle>
          <CardDescription>
            Enter your email below to login to your account
          </CardDescription>
          <CardAction>
            <Button variant="ghost">Sign Up</Button>
          </CardAction>
        </CardHeader>
        <CardContent>
          <form>
            <div className="flex flex-col gap-6">
              <div className="grid gap-2">
                <Label htmlFor="card-demo-email">Email</Label>
                <Input
                  id="card-demo-email"
                  type="email"
                  placeholder="m@example.com"
                  required
                />
              </div>
              <div className="grid gap-2">
                <div className="flex items-center">
                  <Label htmlFor="card-demo-password">Password</Label>
                  <button
                    type="button"
                    className="ml-auto inline-block text-xs px-underline"
                  >
                    Forgot your password?
                  </button>
                </div>
                <Input id="card-demo-password" type="password" required />
              </div>
            </div>
          </form>
        </CardContent>
        <CardFooter className="flex-col gap-2">
          <Button type="submit" className="w-full">
            Login
          </Button>
          <Button variant="outline" className="w-full">
            Login with Google
          </Button>
        </CardFooter>
      </Card>
    ),
    title: "Default",
  },
  {
    description:
      'Use the size="sm" prop to set the size of the card to small. The small size variant uses smaller spacing.',
    id: "small",
    preview: <CardSmallDemo />,
    source: "card-small-demo",
    title: "Size",
  },
  {
    description:
      "In addition to the size prop, you can use the --card-spacing CSS variable to control the spacing between sections and the inset of card parts.",
    id: "spacing",
    preview: <CardSpacingDemo />,
    source: "card-spacing-demo",
    title: "Spacing",
  },
  {
    description:
      "In addition to the size prop, you can use the --card-spacing CSS variable to control the spacing between sections and the inset of card parts.",
    id: "edge-to-edge",
    preview: <CardEdgeToEdgeDemo />,
    source: "card-edge-to-edge-demo",
    title: "Edge To Edge",
  },
  {
    description:
      "Add an image before the card header to create a card with an image.",
    id: "image",
    preview: <CardImageDemo />,
    source: "card-image-demo",
    title: "Image",
  },
  {
    description:
      "To enable RTL support in shadcn/ui, see the RTL configuration guide.",
    id: "rtl",
    preview: (
      <RtlPreview>
        <CardRtlDemo />
      </RtlPreview>
    ),
    source: "card-rtl-demo",
    title: "RTL",
  },
];
