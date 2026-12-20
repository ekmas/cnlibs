import { CodeBlock } from "@/components/docs/code-block";
import { InstallTabs } from "@/components/docs/install-tabs";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import type { ComponentSourceFile } from "@/lib/docs";
import { SITE_URL } from "@/lib/site";

export function InstallSection({
  manualCode,
  slug,
}: {
  manualCode: ComponentSourceFile[];
  slug: string;
}) {
  return (
    <Tabs defaultValue="cli">
      <TabsList variant="line">
        <TabsTrigger value="cli">Shadcn CLI</TabsTrigger>
        <TabsTrigger value="manual">Manual</TabsTrigger>
      </TabsList>
      <TabsContent value="cli">
        <InstallTabs unrounded url={`${SITE_URL}/r/${slug}.json`} />
      </TabsContent>
      <TabsContent value="manual">
        <ManualSource files={manualCode} />
      </TabsContent>
    </Tabs>
  );
}

// One file renders flush under the tabs, as before; with companion files
// (e.g. button-ripple.tsx) each block gets its install path as a caption.
function ManualSource({ files }: { files: ComponentSourceFile[] }) {
  const [first] = files;
  if (!first) {
    return (
      <p className="mx-0.5 text-muted-foreground text-sm">
        Component source not available.
      </p>
    );
  }
  if (files.length === 1) {
    return <CodeBlock code={first.code} roundedTop={false} />;
  }
  return (
    <div className="flex flex-col gap-4 pt-4">
      {files.map((file) => (
        <div className="flex flex-col gap-2" key={file.path}>
          <p className="mx-0.5 font-mono text-muted-foreground text-xs">
            {file.path}
          </p>
          <CodeBlock code={file.code} />
        </div>
      ))}
    </div>
  );
}
