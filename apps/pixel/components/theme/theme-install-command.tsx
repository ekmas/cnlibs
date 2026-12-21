"use client";

import Link from "next/link";
import { useCallback, useRef, useState } from "react";
import { CodeBlock } from "@/components/docs/code-block";
import { InstallTabs } from "@/components/docs/install-tabs";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { PIXEL_UTILITIES_CSS } from "@/lib/generated/pixel-utilities";
import { BASE_FONT, findFont, fontItem } from "@/lib/pixel-font";
import { setupItemUrl } from "@/lib/setup-item";
import { SITE_URL } from "@/lib/site";
import { themeCssVarsToText } from "@/lib/theme-css";
import { useResolvedTheme } from "@/lib/theme-preset";

// The font item every theme installs with it, written out as CSS for the
// Manual tab: its @font-face rules and the font variables.
function fontItemCss(): string {
  const item = fontItem(findFont(BASE_FONT));
  const faces = Object.values(item.css).map((face) => {
    const lines = Object.entries(face).map(
      ([property, value]) => `  ${property}: ${value};`
    );
    return `@font-face {\n${lines.join("\n")}\n}`;
  });
  const variables = Object.entries(item.cssVars.theme).map(
    ([name, value]) => `  --${name}: ${value};`
  );
  return `${faces.join("\n\n")}\n\n@theme inline {\n${variables.join("\n")}\n}`;
}

const BASE_FONT_CSS = fontItemCss();

export function ThemeInstallCommand() {
  // A preset's pre-built item, or a shadcn/ui tab theme built on request
  // (app/r/themes/shadcn/[config]).
  const theme = useResolvedTheme();
  const url = `${SITE_URL}/r/themes/${theme.installSlug}.json`;
  // The Manual tab's CSS is far wider and taller than the commands, and the
  // dialog sizes itself to its content, so it grew on switching. The manual
  // panel takes the commands panel's size instead, measured as the tab
  // changes, and its CSS scrolls inside it. The code keeps the commands'
  // width (an inner box) so it lines up with the tabs, and the panel reaches
  // into the dialog's padding, where its scrollbar goes, however wide the
  // browser draws one (none on a phone).
  const [tab, setTab] = useState("cli");
  const [manualSize, setManualSize] = useState<{
    height: number;
    width: number;
  } | null>(null);
  const cliPanelRef = useRef<HTMLDivElement>(null);
  const handleTabChange = useCallback((value: unknown) => {
    const panel = cliPanelRef.current;
    if (value === "manual" && panel) {
      const { height, width } = panel.getBoundingClientRect();
      setManualSize({ height, width });
    }
    setTab(String(value));
  }, []);

  return (
    <Dialog>
      <DialogTrigger render={<Button />}>Install</DialogTrigger>
      <DialogContent className="max-h-[calc(100dvh-2rem)] grid-rows-[auto_minmax(0,1fr)] [--px-border-color:transparent] sm:max-w-max">
        <DialogHeader>
          <DialogTitle>Install this theme</DialogTitle>
          <DialogDescription>
            Copy the command for your package manager below.
          </DialogDescription>
        </DialogHeader>
        {/* The dialog never scrolls (its pixel frame would scroll away with
            the content): it's capped to the screen, and this body scrolls,
            reaching to just inside the frame so its scrollbar sits in the
            padding, not on the frame. It never scrolls sideways: a long line
            scrolls in its own code block. */}
        <div className="code-scrollbar -mx-4 min-h-0 overflow-y-auto overflow-x-hidden px-4">
          <Tabs onValueChange={handleTabChange} value={tab}>
            <TabsList variant="strip">
              <TabsTrigger value="cli">Shadcn CLI</TabsTrigger>
              <TabsTrigger value="manual">Manual</TabsTrigger>
            </TabsList>
            <TabsContent ref={cliPanelRef} value="cli">
              <div className="flex flex-col gap-4 pt-4">
                <div className="flex flex-col gap-2">
                  <p className="mx-0.5 text-muted-foreground text-sm">
                    New app, set up like these docs, in a new folder (it asks
                    for the framework and name):
                  </p>
                  <InstallTabs
                    compact
                    flags="-b base"
                    subcommand="init"
                    unrounded
                    url={setupItemUrl(theme.installSlug)}
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <p className="mx-0.5 text-muted-foreground text-sm">
                    Or add it to an app that uses shadcn/ui:
                  </p>
                  <InstallTabs
                    compact
                    flags="--overwrite"
                    subcommand="add"
                    unrounded
                    url={url}
                  />
                </div>
              </div>
            </TabsContent>
            <TabsContent
              className="code-scrollbar -me-4 flex-none overflow-y-auto overflow-x-hidden"
              style={
                manualSize
                  ? {
                      height: manualSize.height,
                      width: `calc(${manualSize.width}px + var(--spacing) * 4)`,
                    }
                  : undefined
              }
              value="manual"
            >
              <div
                className="flex flex-col gap-4 pt-4"
                style={manualSize ? { width: manualSize.width } : undefined}
              >
                <div className="flex flex-col gap-2">
                  <p className="mx-0.5 text-muted-foreground text-sm">
                    Theme colors — paste into your globals.css:
                  </p>
                  <CodeBlock code={themeCssVarsToText(theme.cssVars)} />
                </div>
                <div className="flex flex-col gap-2">
                  <p className="mx-0.5 text-muted-foreground text-sm">
                    Pixel-corner utilities:
                  </p>
                  <CodeBlock code={PIXEL_UTILITIES_CSS} />
                </div>
                <div className="flex flex-col gap-2">
                  <p className="mx-0.5 text-muted-foreground text-sm">
                    The Geist Pixel font, as your sans and heading font:
                  </p>
                  <CodeBlock code={BASE_FONT_CSS} />
                </div>
                <p className="mx-0.5 text-muted-foreground text-sm">
                  The CLI also adds{" "}
                  <Link className="px-underline" href="/docs/button">
                    Button
                  </Link>
                  ; its page has the code.
                </p>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </DialogContent>
    </Dialog>
  );
}
