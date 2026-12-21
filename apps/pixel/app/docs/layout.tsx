import type { ReactNode } from "react";
import { DocsSidebar } from "@/components/docs/docs-sidebar";
import {
  PageTransition,
  SectionTransition,
} from "@/components/page-transition";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar";

export default function DocsLayout({ children }: { children: ReactNode }) {
  return (
    // Between docs pages only the scroller dissolves (PageTransition); going
    // to or from another section, the whole layout does (SectionTransition).
    // The sidebar's width (16rem, scaled with --ui-scale) is rounded down to
    // a whole number of pixels (the frames' 10px, scaled and rounded the way
    // the px utilities do it), so its patterned right edge lines up with the
    // header's bottom edge. The frames (header, sidebar, main, footer) keep
    // that auto size whatever Pixel settings pick: [--px-size-override:initial]
    // on each. `!` beats the provider's inline --sidebar-width.
    <SectionTransition>
      <SidebarProvider className="h-svh min-h-0 flex-col [--sidebar-width:round(down,calc(16rem*var(--ui-scale,1)),round(calc(10px*var(--ui-scale,1)),1px))]! sm:h-[calc(100dvh-50px)]">
        <SiteHeader leading={<SidebarTrigger className="hidden" />} />
        <div className="flex min-h-0 flex-1 overflow-hidden">
          {/* From lg only: on a tablet the sidebar left the docs a narrow
              column, and the header's menu already lists every page. */}
          <div className="hidden lg:contents">
            <DocsSidebar />
          </div>
          {/* The frame doesn't scroll: its padding keeps the scroller off the
            patterned right and bottom edges, so content slides under them
            instead of showing through the pattern. */}
          <SidebarInset className="min-h-0 overflow-hidden px-frame-b px-frame-br px-frame-r px-rounded-br-md pr-(--pxd) pb-(--pxd) [--pixel-size:0px] [--px-size-override:initial] sm:[--pixel-size:10px]">
            {/* The scroller below resets --pxf-r: the frame's padding already
              keeps it off the right edge, so the footer's seam runs right up
              to it. The texture picked in Pixel settings (lib/pixel-texture.ts):
              it fills the frame's inside and stays put while the page
              scrolls over it. Surfaces over it take the page background:
              previews, code blocks, the docs' links, and the strip tabs
              (Preview/Code, package managers; their own default). */}
            <div
              aria-hidden
              className="pointer-events-none absolute top-0 right-(--pxd) bottom-(--pxd) left-0"
              data-slot="page-texture"
            />
            <PageTransition name="docs-page">
              <div className="no-scrollbar relative flex min-h-0 flex-1 flex-col overflow-y-auto [--pxf-r:0px]">
                <div className="flex flex-1 flex-col [--pixel-size:3px]">
                  {children}
                </div>
                <SiteFooter />
              </div>
            </PageTransition>
          </SidebarInset>
        </div>
      </SidebarProvider>
    </SectionTransition>
  );
}
