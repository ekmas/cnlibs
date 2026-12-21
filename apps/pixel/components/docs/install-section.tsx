import Link from "next/link";
import { Fragment } from "react";
import { CodeBlock } from "@/components/docs/code-block";
import { InlineCode } from "@/components/docs/inline-code";
import { InstallTabs } from "@/components/docs/install-tabs";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import type { ComponentSourceFile, DocsPagerLink } from "@/lib/docs";
import { SITE_URL } from "@/lib/site";

export function InstallSection({
  dependencies,
  manualCode,
  slug,
  uses,
}: {
  dependencies: readonly string[];
  manualCode: ComponentSourceFile[];
  slug: string;
  uses: readonly DocsPagerLink[];
}) {
  return (
    <Tabs defaultValue="cli">
      <TabsList variant="strip">
        <TabsTrigger value="cli">Shadcn CLI</TabsTrigger>
        <TabsTrigger value="manual">Manual</TabsTrigger>
      </TabsList>
      <TabsContent value="cli">
        <InstallTabs unrounded url={`${SITE_URL}/r/${slug}.json`} />
      </TabsContent>
      <TabsContent value="manual">
        <ManualSteps
          dependencies={dependencies}
          files={manualCode}
          uses={uses}
        />
      </TabsContent>
    </Tabs>
  );
}

const stepClassName = "mx-0.5 text-muted-foreground text-sm";

// "Button, Input and Select", each a link to its page.
function ComponentLinks({ links }: { links: readonly DocsPagerLink[] }) {
  return links.map((link, index) => {
    const isLast = index === links.length - 1;
    let separator = "";
    if (index > 0) {
      separator = isLast ? " and " : ", ";
    }
    return (
      <Fragment key={link.href}>
        {separator}
        <Link className="px-underline" href={link.href}>
          {link.title}
        </Link>
      </Fragment>
    );
  });
}

// What the CLI does, by hand: the packages, the components it builds on,
// its files, and the pixel utilities every component is drawn with.
function ManualSteps({
  dependencies,
  files,
  uses,
}: {
  dependencies: readonly string[];
  files: ComponentSourceFile[];
  uses: readonly DocsPagerLink[];
}) {
  if (files.length === 0) {
    return <p className={stepClassName}>Component source not available.</p>;
  }
  let step = 0;
  const next = () => {
    step += 1;
    return step;
  };
  return (
    <div className="flex flex-col gap-4 pt-4">
      {dependencies.length > 0 ? (
        <div className="flex flex-col gap-2">
          <p className={stepClassName}>{next()}. Install the dependencies:</p>
          <InstallTabs packages={dependencies} />
        </div>
      ) : null}
      {uses.length > 0 ? (
        <p className={stepClassName}>
          {next()}. Add the components it uses, from their pages:{" "}
          <ComponentLinks links={uses} />.
        </p>
      ) : null}
      {files.map((file) => (
        <div className="flex flex-col gap-2" key={file.path}>
          <p className={stepClassName}>
            {next()}. Copy this into <InlineCode>{file.path}</InlineCode>:
          </p>
          <CodeBlock code={file.code} />
        </div>
      ))}
      <p className={stepClassName}>
        {next()}. Make sure your global CSS has the pixel utilities. Every
        pixel/cnlibs theme adds them; without a theme, copy them from the{" "}
        <Link className="px-underline" href="/theme">
          theme page
        </Link>
        &apos;s Manual tab.
      </p>
    </div>
  );
}
