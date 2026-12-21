import { notFound } from "next/navigation";
import { PixelSnapBox } from "@/components/docs/pixel-snap-box";
import { docs } from "@/content/docs/registry";

export default async function PixelLabPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const load = docs[slug];
  if (!load) {
    notFound();
  }
  const doc = await load();

  return (
    <main className="flex flex-col gap-6 p-4 sm:p-8">
      <h1 className="font-medium text-2xl tracking-tight">{doc.title}</h1>
      {/* Columns exactly --lab-col wide (the width the W key picks). */}
      <div className="grid grid-cols-[repeat(auto-fill,min(100%,var(--lab-col,100%)))] items-start gap-6">
        {doc.variants.map((variant) => (
          <section className="flex min-w-0 flex-col gap-2" key={variant.id}>
            <h2 className="text-muted-foreground text-sm">{variant.title}</h2>
            <PixelSnapBox className="flex min-h-36 flex-wrap items-center justify-center gap-4 overflow-x-auto p-6 px-border-md px-rounded-md [--pixel-size:5px]">
              {variant.preview ?? (
                <span className="text-muted-foreground text-sm">
                  No preview
                </span>
              )}
            </PixelSnapBox>
          </section>
        ))}
      </div>
    </main>
  );
}
