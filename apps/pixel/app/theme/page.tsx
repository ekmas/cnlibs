import type { Metadata } from "next";
import { PagePanel } from "@/components/page-panel";
import {
  PageTransition,
  SectionTransition,
} from "@/components/page-transition";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { ThemeInstallCommand } from "@/components/theme/theme-install-command";
import { ThemePresetSelect } from "@/components/theme/theme-preset-select";
import { ThemePreview } from "@/components/theme/theme-preview";

export const metadata: Metadata = {
  description:
    "Preview theme presets from the pixel/cnlibs theme registry and copy the shadcn CLI command to install one.",
  title: "Theme",
};

export default function ThemePage() {
  return (
    // Framed like every page: the header a cell of its own, the page below
    // another (PagePanel).
    <SectionTransition>
      <div className="relative flex h-svh min-h-0 flex-col sm:h-[calc(100dvh-50px)]">
        <SiteHeader />
        <PagePanel>
          <PageTransition name="site-page">
            <main className="no-scrollbar relative min-h-0 flex-1 overflow-y-auto">
              <div className="flex flex-col gap-8 py-10">
                <div className="mx-auto flex w-full max-w-3xl flex-col gap-8 px-4 sm:px-6">
                  <header className="flex flex-col gap-2">
                    <h1 className="font-medium text-3xl tracking-tight">
                      Theme
                    </h1>
                    <p className="text-muted-foreground">
                      Pick a theme to preview it on the components below: build
                      one from shadcn/ui's theme options (base color, theme and
                      chart color), or pick a tweakcn theme. Your pick is saved
                      and still applied next time you load this page — install
                      it with the shadcn CLI to add it to your own project, or
                      use it to scaffold a new one.
                    </p>
                  </header>

                  <div className="flex flex-col gap-3">
                    <ThemePresetSelect />
                    <ThemeInstallCommand />
                  </div>
                </div>

                <div className="px-4 sm:px-6">
                  <ThemePreview />
                </div>
              </div>
              <SiteFooter />
            </main>
          </PageTransition>
        </PagePanel>
      </div>
    </SectionTransition>
  );
}
