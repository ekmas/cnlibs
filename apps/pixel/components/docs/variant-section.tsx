import { CodeBlock } from "@/components/docs/code-block";
import { InstallTabs } from "@/components/docs/install-tabs";
import { PixelSnapBox } from "@/components/docs/pixel-snap-box";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import type { DocVariant } from "@/content/docs/registry";

export function VariantSection({
  showHeader = true,
  variant,
}: {
  showHeader?: boolean;
  /** `packages`: npm packages its code needs beyond its components'. */
  variant: DocVariant & { packages?: readonly string[] };
}) {
  const packages = variant.packages ?? [];
  return (
    <section className="flex scroll-mt-20 flex-col gap-3" id={variant.id}>
      {showHeader ? (
        <>
          <h2 className="font-heading font-weight-heading text-xl tracking-tight">
            {variant.title}
          </h2>
          {variant.description ? (
            <p className="text-muted-foreground text-sm">
              {variant.description}
            </p>
          ) : null}
        </>
      ) : null}
      <Tabs defaultValue="preview">
        <TabsList variant="strip">
          <TabsTrigger value="preview">Preview</TabsTrigger>
          <TabsTrigger value="code">Code</TabsTrigger>
        </TabsList>
        <TabsContent value="preview">
          {/* An example too wide for the box scrolls (justify-center-safe:
              a centered overflow can't be scrolled to on its left). Message
              Scroller items render in full here (no content-visibility), so
              the page doesn't shift as a transcript scrolls into view and
              its items swap their estimated size for their own. */}
          <PixelSnapBox className="justify-center-safe mx-0.5 flex min-h-36 flex-wrap items-center gap-4 overflow-x-auto bg-background p-6 px-border-b-md px-rounded-b-md [--pixel-size:5px] sm:p-10 [&_[data-slot=message-scroller-item]]:[content-visibility:visible]">
            {variant.preview ?? (
              <span className="text-muted-foreground text-sm">
                Example coming soon
              </span>
            )}
          </PixelSnapBox>
        </TabsContent>
        <TabsContent value="code">
          {variant.code ? (
            <CodeBlock code={variant.code} roundedTop={false} />
          ) : (
            <div className="mx-0.5 flex min-h-36 items-center justify-center bg-background p-10 px-border-b-md px-rounded-b-md [--pixel-size:5px]">
              <span className="text-muted-foreground text-sm">
                Code coming soon
              </span>
            </div>
          )}
        </TabsContent>
      </Tabs>
      {packages.length > 0 ? (
        <>
          <p className="text-muted-foreground text-sm">
            This example also needs{" "}
            {packages.length === 1 ? "this package" : "these packages"}:
          </p>
          <InstallTabs compact packages={packages} />
        </>
      ) : null}
    </section>
  );
}
