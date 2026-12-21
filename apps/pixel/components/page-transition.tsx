"use client";

import { usePathname } from "next/navigation";
import { type ReactNode, ViewTransition } from "react";

/**
 * Wraps a page's scroller, keyed by the path, so a route change within a
 * section swaps it with the pixel dissolve (globals.css): the old and new
 * scrollers share a name and dissolve into each other, between docs pages
 * ("docs-page", the one docs layout's scroller) and between the landing,
 * theme and charts pages ("site-page", each page's own). It names the
 * scroller, not the page inside it, because a named element's snapshot
 * escapes its ancestors' clip: a scrolled page would draw over the header.
 */
export function PageTransition({
  children,
  name,
}: {
  children: ReactNode;
  name: "docs-page" | "site-page";
}) {
  const pathname = usePathname();

  return (
    <ViewTransition
      default="none"
      key={pathname}
      name={name}
      share="pixel-dissolve"
    >
      {children}
    </ViewTransition>
  );
}

/**
 * Wraps a whole page (the landing, theme and charts pages) or the docs
 * layout, so going between the docs and those pages dissolves the old page
 * out and the new one in. React only runs enter and exit for a boundary that
 * comes before any DOM node in what's added or removed, so it must be the
 * page's (or layout's) outermost element; PageTransition's boundary, deep
 * inside, never would. Within the docs the layout stays, so only its
 * scroller dissolves.
 */
export function SectionTransition({ children }: { children: ReactNode }) {
  return (
    <ViewTransition default="none" enter="pixel-dissolve" exit="pixel-dissolve">
      {children}
    </ViewTransition>
  );
}
