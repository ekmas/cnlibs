import Link from "next/link";
import { HomeShowcase } from "@/components/home/home-showcase";
import { PagePanel } from "@/components/page-panel";
import {
  PageTransition,
  SectionTransition,
} from "@/components/page-transition";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { Button } from "@/components/ui/button";

export default function Home() {
  // Framed like every page: the header a cell of its own, the page below
  // another (PagePanel). On lg+ the page is
  // exactly one screen: the hero on the left (scrolling on its own only when
  // the window is too short for it), the showcase filling the rest. Below lg
  // the showcase is hidden and the page scrolls if it has to.
  return (
    <SectionTransition>
      {/* The page is long HTML (the showcase), and Chrome paints part of it
          before it has all arrived: the third column and the footer came a
          frame later and the hero jumped up. This holds the first paint
          until the end of the page is parsed (React puts it in <head>). */}
      <link
        // biome-ignore lint/suspicious/noUnknownAttribute: blocking="render" is HTML's render-blocking attribute, newer than Biome's list.
        blocking="render"
        href="#home-end"
        rel="expect"
      />
      <div className="relative flex h-svh min-h-0 flex-col overflow-hidden sm:h-[calc(100dvh-50px)]">
        <SiteHeader />
        <PagePanel>
          <PageTransition name="site-page">
            <div className="no-scrollbar relative flex min-h-0 flex-1 flex-col overflow-y-auto lg:overflow-hidden">
              <main className="flex flex-1 lg:min-h-0">
                <section className="no-scrollbar justify-center-safe flex w-full flex-col items-center gap-6 px-6 py-12 text-center sm:px-10 lg:w-[calc(30rem*var(--ui-scale,1))] lg:max-w-[46%] lg:shrink-0 lg:items-start lg:overflow-y-auto lg:py-8 lg:text-start">
                  <div className="flex flex-col gap-3">
                    <h1 className="mb-3 font-medium text-5xl tracking-tight sm:text-6xl">
                      pixel/cnlibs
                    </h1>
                    <p className="text-balance text-lg">
                      Pixel-perfect components based on shadcn/ui.
                    </p>
                    <p className="max-w-md text-pretty text-muted-foreground">
                      Every corner, border and focus ring sits on a real pixel
                      grid. Base UI inside, the shadcn CLI to install, your CSS
                      variables to theme.
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center justify-center gap-3">
                    <Button nativeButton={false} render={<Link href="/docs" />}>
                      Get started
                    </Button>
                    <Button
                      nativeButton={false}
                      render={<Link href="/docs/components" />}
                      variant="outline"
                    >
                      Browse components
                    </Button>
                  </div>
                </section>
                <div className="relative hidden min-w-0 flex-1 lg:flex">
                  <HomeShowcase />
                </div>
              </main>
              <SiteFooter />
              <div hidden id="home-end" />
            </div>
          </PageTransition>
        </PagePanel>
      </div>
    </SectionTransition>
  );
}
