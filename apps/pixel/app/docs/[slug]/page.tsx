import { ExternalLinkIcon } from "lucide-react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { DocsPager } from "@/components/docs/docs-pager";
import { DocsShell } from "@/components/docs/docs-shell";
import { DocsToc } from "@/components/docs/docs-toc";
import { InstallSection } from "@/components/docs/install-section";
import { UsageSection } from "@/components/docs/usage-section";
import { VariantSection } from "@/components/docs/variant-section";
import { Button } from "@/components/ui/button";
import { docsNav } from "@/content/docs/manifest";
import { docs } from "@/content/docs/registry";
import {
  getComponentDependencies,
  getComponentSource,
  getComponentUses,
  getDocsPager,
  getExamplePackages,
  getExampleSource,
} from "@/lib/docs";

interface DocPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return docsNav.map((doc) => ({ slug: doc.slug }));
}

export async function generateMetadata({
  params,
}: DocPageProps): Promise<Metadata> {
  const { slug } = await params;
  const load = docs[slug];
  if (!load) {
    return {};
  }
  const doc = await load();
  return { description: doc.description, title: doc.title };
}

export default async function DocPage({ params }: DocPageProps) {
  const { slug } = await params;
  const load = docs[slug];
  if (!load) {
    notFound();
  }
  const doc = await load();
  const { next, prev } = getDocsPager(`/docs/${slug}`);
  const manualCode = await getComponentSource(slug);
  const dependencies = await getComponentDependencies(slug);
  const uses = await getComponentUses(slug);
  // Variants backed by an example file show that file's source, and every
  // variant lists the packages its code needs beyond its components'.
  const variants = await Promise.all(
    doc.variants.map(async (variant) => {
      const code =
        variant.code ??
        (variant.source
          ? ((await getExampleSource(variant.source)) ?? undefined)
          : undefined);
      return {
        ...variant,
        code,
        packages: code ? await getExamplePackages(code) : [],
      };
    })
  );
  const [firstVariant, ...restVariants] = variants;
  const usageCode = firstVariant?.code;
  const tocItems = [
    { id: "installation", title: "Installation" },
    ...(usageCode ? [{ id: "usage", title: "Usage" }] : []),
    ...restVariants.map((variant) => ({
      id: variant.id,
      title: variant.title,
    })),
  ];

  return (
    <DocsShell
      toc={
        tocItems.length > 1 ? (
          <aside className="sticky top-12 @min-[44em]/docs:block hidden h-[calc(100dvh-9.5rem)] w-48 shrink-0">
            <DocsToc items={tocItems} title={doc.title} />
          </aside>
        ) : null
      }
    >
      <header className="flex flex-col gap-4">
        <div className="flex flex-col gap-2">
          <h1 className="font-medium text-3xl tracking-tight">{doc.title}</h1>
          <p className="text-muted-foreground">{doc.description}</p>
        </div>
        {doc.links?.shadcn ? (
          <div className="flex flex-wrap items-center gap-2">
            <Button
              nativeButton={false}
              render={
                <a
                  href={doc.links.shadcn}
                  rel="noopener noreferrer"
                  target="_blank"
                />
              }
              className="dark:[--px-bg:var(--background)]"
              size="sm"
              variant="outline"
            >
              shadcn/ui docs
              <ExternalLinkIcon data-icon="inline-end" />
            </Button>
          </div>
        ) : null}
      </header>
      {firstVariant ? (
        <VariantSection showHeader={false} variant={firstVariant} />
      ) : null}
      <section className="flex scroll-mt-20 flex-col gap-3" id="installation">
        <h2 className="font-medium text-xl tracking-tight">Installation</h2>
        <InstallSection
          dependencies={dependencies}
          manualCode={manualCode}
          slug={slug}
          uses={uses}
        />
      </section>
      {usageCode ? (
        <UsageSection code={usageCode} note={doc.usageNote} />
      ) : null}
      {restVariants.map((variant) => (
        <VariantSection key={variant.id} variant={variant} />
      ))}
      <DocsPager next={next} prev={prev} />
    </DocsShell>
  );
}
