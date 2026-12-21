"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { type ReactNode, useLayoutEffect, useRef } from "react";
import { DocsSearch } from "@/components/docs/docs-search";
import { MobileNav } from "@/components/mobile-nav";
import { PixelSettingsMenu } from "@/components/pixel-settings";
import { ThemeToggle } from "@/components/theme-toggle";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { snapHeaderDivider } from "@/lib/header-snap";
import { EXTERNAL_LINKS, NAV_LINKS } from "@/lib/site-nav";
import { cn } from "@/lib/utils";

/**
 * A border like the frame's, between the site name and the section links
 * (where the links show, from 55em of the header): one frame pixel wide
 * (the frame's own size, not the picked one) in the page backdrop the
 * frame's edges show.
 * With a marked pixel type the frame's border is the holes cut around its
 * edge pixels' marks, so this draws only those holes (the edge tile,
 * --pxt-hole-edge, as a mask gated on --pxt-holes; Regular keeps the solid
 * band).
 *
 * To read as one more tile column of the header's border, it sits on the
 * border's tile grid. The header's mask stretches its edge tiles so a whole
 * number fit each side (mask-repeat: round), so a column falls on the top
 * and bottom rows' tiles only at whole multiples of their stretched width,
 * which depends on the header's width. Around it, every space is the one
 * inside the border at the header's ends (its padding less the border's
 * pixel): before the name (the padding), between the name and the divider
 * and between the divider and the links (the header's gap plus the
 * divider's margins). So the name, which starts at the padding like the
 * docs sidebar's labels, must end where that space before a tile column
 * starts: snapHeaderDivider (lib/header-snap.ts), run before the first
 * paint and again whenever the header or the name resizes, widens or narrows
 * the two gaps around the name's "/" (--brand-gap, by at most a quarter of a
 * tile each) to land the divider on the nearest column, one tile wide. It spans the
 * header's full height, so its own round tiles are the side edges' tiles.
 * The header, framed on every side, trims its top and bottom pixel for
 * Regular (the frame clips itself one pixel in), so it meets both edges and
 * splits the header in two; with a marked type its end tiles are the
 * edges' own.
 */
function HeaderDivider() {
  const ref = useRef<HTMLDivElement>(null);

  // Before the browser paints a client-side render (a page change); the
  // first page load is snapped earlier still (lib/header-snap.ts).
  useLayoutEffect(() => {
    const divider = ref.current;
    const header = divider?.parentElement;
    if (!(divider && header)) {
      return;
    }
    const snap = () => snapHeaderDivider(divider);
    snap();
    // The header's size sets the grid; the name before it sets where it is.
    const observer = new ResizeObserver(snap);
    observer.observe(header);
    if (divider.previousElementSibling) {
      observer.observe(divider.previousElementSibling);
    }
    return () => observer.disconnect();
  }, []);

  return (
    <Separator
      className="@min-[55em]/header:mx-[calc(var(--spacing)*4-var(--pxd))] -my-(--pxd) @min-[55em]/header:block hidden bg-secondary [--px-size-override:initial] [mask-image:var(--pxt-holes)_var(--pxt-hole-edge)] [mask-repeat:no-repeat_round] [mask-size:100%_var(--px)] data-vertical:w-[var(--divider-width,var(--px))]"
      data-header-divider
      orientation="vertical"
      ref={ref}
      // The early script sets its width before React hydrates it.
      suppressHydrationWarning
    />
  );
}

/**
 * The site header itself; SiteHeader (site-header.tsx, a server component)
 * renders it with the repository's star count, which it fetches.
 */
export function SiteHeaderBar({
  leading,
  className,
  githubStars,
}: {
  leading?: ReactNode;
  className?: string;
  /** Shown beside the GitHub icon, which then widens to fit it. */
  githubStars?: ReactNode;
}) {
  const pathname = usePathname();

  return (
    // A container whose em grows with Size (its font size is 1rem times
    // --ui-scale; every child sets its own), so what shows at which width
    // follows Size: the GitHub and X buttons from 26em, the search's and
    // Customize's labels from 38em, the section links from 55em, the wide
    // search and the star count from 64em, each where the header's content
    // box (padding not counted) holds it with about an em to spare in
    // Pixelbasel, wider than Geist Pixel. A font wider still grows the em by
    // --font-width (lib/pixel-font.ts). Viewport breakpoints let the header
    // overflow at a big Size.
    <header
      className={cn(
        "@container/header flex h-[calc(--spacing(14)+2*var(--pxd,0px))] w-full shrink-0 items-center gap-2 border-b bg-background px-5 py-(--pxd) [font-size:calc(1rem*var(--ui-scale,1)*var(--font-width,1))] sm:gap-4 sm:px-8",
        // A cell of the page frame of its own, framed on every side (from sm;
        // a phone gets a plain bottom border), its top corners rounded; the
        // page below is another (PagePanel), with the backdrop between.
        "relative px-edge-b px-frame-b px-frame-l px-frame-r px-frame-t px-frame-tl px-frame-tr px-rounded-t-md [--pixel-size:0px] [--px-size-override:initial] sm:border-b-0 sm:[--pixel-size:10px]",
        className
      )}
    >
      {leading}
      {/* Narrower than 55em the section links don't fit; the menu holds
          them. */}
      <MobileNav className="@min-[55em]/header:hidden" />
      {/* Its gaps around the "/" take up the divider's snap to the border's
          grid (--brand-gap, HeaderDivider). */}
      <span
        className="flex items-center @min-[55em]/header:gap-[calc(var(--spacing)*2+var(--brand-gap,0px))] gap-2 text-sm"
        // The early script sets --brand-gap before React hydrates it.
        suppressHydrationWarning
      >
        <Link className="font-medium tracking-tight" href="/">
          pixel
        </Link>

        <span className="hidden text-muted-foreground sm:inline">/</span>

        <Link
          className="hidden text-muted-foreground tracking-tight transition-colors hover:text-foreground sm:inline"
          href="https://cnlibs.com"
          target="_blank"
        >
          cnlibs.com
        </Link>
      </span>
      <HeaderDivider />
      <nav className="@min-[55em]/header:flex hidden items-center gap-4 text-sm">
        {NAV_LINKS.map((link) => (
          <Link
            className={cn(
              "text-muted-foreground transition-colors hover:text-foreground",
              link.isActive(pathname) && "text-foreground"
            )}
            href={link.href}
            key={link.label}
          >
            {link.label}
          </Link>
        ))}
      </nav>
      {/* The search and the buttons, gap-2 apart at the header's end: the
          external links (narrower than 26em they live in the menu), the
          light/dark switch and, last, Pixel settings ("Customize"). End
          aligned: a button rounds its width up to whole pixels after the
          group has sized itself, so it can stick out a pixel or two; this
          way it does into the free space before the group, not past the
          header's edge. */}
      <div className="ml-auto flex items-center justify-end gap-2">
        <DocsSearch />
        <nav
          aria-label="Elsewhere"
          className="@min-[26em]/header:flex hidden items-center gap-2"
        >
          {EXTERNAL_LINKS.map((link) => {
            const count = link.id === "github" ? githubStars : null;
            // The star count shows from 64em of the header, with the wide
            // search; narrower, there's no room, so the button stays square.
            return (
              <Button
                className={cn(
                  count &&
                    "@min-[64em]/header:w-auto @min-[64em]/header:gap-1.5 @min-[64em]/header:px-3"
                )}
                key={link.id}
                nativeButton={false}
                render={
                  <a
                    href={link.href}
                    rel="noopener noreferrer"
                    target="_blank"
                  />
                }
                size="icon"
                variant="ghost"
              >
                <link.icon />
                <span className="sr-only">{link.label}</span>
                {count ? (
                  <span className="@min-[64em]/header:inline hidden">
                    {count}
                  </span>
                ) : null}
              </Button>
            );
          })}
        </nav>
        <ThemeToggle />
        <PixelSettingsMenu />
      </div>
    </header>
  );
}
