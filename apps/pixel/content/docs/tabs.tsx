import { TabsDisabledDemo } from "@/components/docs/examples/tabs-disabled-demo";
import { TabsIconsDemo } from "@/components/docs/examples/tabs-icons-demo";
import { TabsLineDemo } from "@/components/docs/examples/tabs-line-demo";
import { TabsRtlDemo } from "@/components/docs/examples/tabs-rtl-demo";
import { TabsVerticalDemo } from "@/components/docs/examples/tabs-vertical-demo";
import { RtlPreview } from "@/components/docs/language-selector";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import type { DocVariant } from "@/content/docs/registry";

export const title = "Tabs";
export const description =
  "A set of layered sections of content displayed one at a time.";

export const links = {
  shadcn: "https://ui.shadcn.com/docs/components/tabs",
};

export const variants: DocVariant[] = [
  {
    code: `import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";

export function TabsDemo() {
  return (
    <Tabs className="w-full max-w-md" defaultValue="account">
      <TabsList>
        <TabsTrigger value="account">Account</TabsTrigger>
        <TabsTrigger value="password">Password</TabsTrigger>
        <TabsTrigger value="team">Team</TabsTrigger>
      </TabsList>
      <TabsContent value="account">
        Make changes to your account here.
      </TabsContent>
      <TabsContent value="password">
        Change your password here.
      </TabsContent>
      <TabsContent value="team">
        Invite and manage your teammates.
      </TabsContent>
    </Tabs>
  );
}`,
    description: "Set defaultValue to the tab that should be active initially.",
    id: "default",
    preview: (
      <Tabs className="w-full max-w-md" defaultValue="account">
        <TabsList>
          <TabsTrigger value="account">Account</TabsTrigger>
          <TabsTrigger value="password">Password</TabsTrigger>
          <TabsTrigger value="team">Team</TabsTrigger>
        </TabsList>
        <TabsContent value="account">
          Make changes to your account here.
        </TabsContent>
        <TabsContent value="password">Change your password here.</TabsContent>
        <TabsContent value="team">
          Invite and manage your teammates.
        </TabsContent>
      </Tabs>
    ),
    title: "Default",
  },
  {
    description: 'Use the variant="line" prop on TabsList for a line style.',
    id: "line",
    preview: <TabsLineDemo />,
    source: "tabs-line-demo",
    title: "Line",
  },
  {
    description: 'Use orientation="vertical" for vertical tabs.',
    id: "vertical",
    preview: <TabsVerticalDemo />,
    source: "tabs-vertical-demo",
    title: "Vertical",
  },
  {
    id: "disabled",
    preview: <TabsDisabledDemo />,
    source: "tabs-disabled-demo",
    title: "Disabled",
  },
  {
    id: "icons",
    preview: <TabsIconsDemo />,
    source: "tabs-icons-demo",
    title: "Icons",
  },
  {
    description:
      "To enable RTL support in shadcn/ui, see the RTL configuration guide.",
    id: "rtl",
    preview: (
      <RtlPreview>
        <TabsRtlDemo />
      </RtlPreview>
    ),
    source: "tabs-rtl-demo",
    title: "RTL",
  },
];
