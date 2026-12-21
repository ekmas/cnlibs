import { DownloadIcon, ExternalLinkIcon } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import type { CSSProperties } from "react";
import { DocsPager } from "@/components/docs/docs-pager";
import { DocsShell } from "@/components/docs/docs-shell";
import { DocsToc } from "@/components/docs/docs-toc";
import { FontTryButton } from "@/components/docs/font-try-button";
import { InlineCode } from "@/components/docs/inline-code";
import { InstallTabs } from "@/components/docs/install-tabs";
import { PixelSnapBox } from "@/components/docs/pixel-snap-box";
import { Button } from "@/components/ui/button";
import { getDocsPager } from "@/lib/docs";
import {
  FONTS,
  fontFamily,
  fontFileUrl,
  fontUrl,
  type PixelFont,
} from "@/lib/pixel-font";

const TITLE = "Fonts";
const DESCRIPTION =
  "Pixel fonts to use in place of Geist Pixel. Try one on this site, then install it in your app.";

export const metadata: Metadata = {
  description: DESCRIPTION,
  title: TITLE,
};

const textClassName = "text-base text-muted-foreground leading-relaxed";

// The specimen draws in the font, its components too (font-sans and
// font-heading read --font-pixel), with the font's own letter spacing.
const specimenStyle = (font: PixelFont) =>
  ({
    "--font-pixel": fontFamily(font),
    "--tracking-normal": font.tracking ?? "0em",
    fontFamily: fontFamily(font),
    letterSpacing: "var(--tracking-normal)",
  }) as CSSProperties;

function FontSpecimen({ font }: { font: PixelFont }) {
  return (
    <PixelSnapBox className="flex flex-col gap-4 bg-background p-6 px-border-md px-rounded-md [--pixel-size:5px] sm:p-8">
      <div className="flex flex-col gap-3" style={specimenStyle(font)}>
        <p className="text-3xl">Press start</p>
        <p className="text-base">
          The quick brown fox jumps over the lazy dog.
        </p>
        <p className="text-muted-foreground text-sm">
          ABCDEFGHIJKLMNOPQRSTUVWXYZ abcdefghijklmnopqrstuvwxyz 0123456789
          !?&amp;@#%
        </p>
        {/* Just a look at the font on buttons; nothing to press. */}
        <div className="flex flex-wrap gap-2 pt-1" inert>
          <Button>New game</Button>
          <Button variant="outline">Continue</Button>
        </div>
      </div>
    </PixelSnapBox>
  );
}

function FontDownloads({ font }: { font: PixelFont }) {
  const files = [
    ...(font.files ?? []).map(({ file }) => file),
    ...(font.licenseFiles ?? []),
  ];
  return (
    <div className="flex flex-wrap gap-2">
      {files.map((file) => (
        <Button
          key={file}
          nativeButton={false}
          render={<a download href={fontFileUrl(font, file)} />}
          size="sm"
          variant="outline"
        >
          <DownloadIcon data-icon="inline-start" />
          {file}
        </Button>
      ))}
    </div>
  );
}

function FontSection({ font }: { font: PixelFont }) {
  return (
    <section className="flex scroll-mt-20 flex-col gap-3" id={font.id}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="font-medium text-xl tracking-tight">{font.name}</h2>
        <FontTryButton font={font.id} />
      </div>
      <p className={textClassName}>
        By {font.author}, {font.license}.{" "}
        <a
          className="inline-flex items-center gap-1 px-underline"
          href={font.source}
          rel="noopener noreferrer"
          target="_blank"
        >
          Source
          <ExternalLinkIcon aria-hidden className="size-[0.875em]" />
        </a>
        {font.note ? ` ${font.note}` : null}
      </p>
      <FontSpecimen font={font} />
      {font.install ? (
        <>
          <InstallTabs url={fontUrl(font)} />
          <FontDownloads font={font} />
        </>
      ) : null}
    </section>
  );
}

export default function DocsFontsPage() {
  const { next, prev } = getDocsPager("/docs/fonts");
  const tocItems = [
    { id: "installing", title: "Installing a font" },
    ...FONTS.map((font) => ({ id: font.id, title: font.name })),
  ];

  return (
    <DocsShell
      toc={
        <aside className="sticky top-12 @min-[44em]/docs:block hidden h-[calc(100dvh-9.5rem)] w-48 shrink-0">
          <DocsToc items={tocItems} title={TITLE} />
        </aside>
      }
    >
      <header className="flex flex-col gap-2">
        <h1 className="font-medium text-3xl tracking-tight">{TITLE}</h1>
        <p className={textClassName}>{DESCRIPTION}</p>
      </header>

      <section className="flex scroll-mt-20 flex-col gap-3" id="installing">
        <h2 className="font-medium text-xl tracking-tight">
          Installing a font
        </h2>
        <p className={textClassName}>
          A font's command adds its <InlineCode>@font-face</InlineCode> rules to
          your global stylesheet and sets your app's{" "}
          <InlineCode>--font-sans</InlineCode> and{" "}
          <InlineCode>--font-heading</InlineCode> to it. The rules size it to
          match Geist Pixel and center its capitals in their line, so components
          keep their proportions in any of these fonts. With a font picked in{" "}
          &quot;Customize&quot;, the{" "}
          <Link className="px-underline" href="/docs/pixel-styles">
            pixel style
          </Link>{" "}
          command installs it too. Switching fonts leaves the old font's rules
          in place (unused, so never downloaded), and adding a font or theme
          again repeats its rules; delete either if you like.
        </p>
        <p className={textClassName}>
          The rules load the font's files from this site. To host them yourself,
          download them, put them in your <InlineCode>public/fonts</InlineCode>{" "}
          folder and change each rule's <InlineCode>url()</InlineCode> to{" "}
          <InlineCode>/fonts/&lt;file&gt;</InlineCode>. Each font comes with its
          license or its author's terms; keep them with the font.
        </p>
      </section>

      {FONTS.map((font) => (
        <FontSection font={font} key={font.id} />
      ))}

      <DocsPager next={next} prev={prev} />
    </DocsShell>
  );
}
