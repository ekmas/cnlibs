"use client";

import { ExternalLinkIcon } from "lucide-react";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export interface TocItem {
  id: string;
  title: string;
}

const ISSUE_URL = "https://github.com/ekmas/cnlibs/issues/new";

/** Active-item indicator: a pixel dot centered on the rail, matching
 * DocsSidebar's ActiveDot. */
function ActiveDot() {
  return (
    <span
      aria-hidden
      className="absolute top-1/2 left-[calc(-1*(--spacing(4)+var(--toc-line,1px)/2))] z-10 shrink-0 -translate-x-1/2 -translate-y-1/2 bg-primary px-dot px-rounded-sm supports-[translate:round(1px,1px)]:[translate:round(-50%,1px)_round(-50%,1px)]"
    />
  );
}

export function DocsToc({ items, title }: { items: TocItem[]; title: string }) {
  const [activeId, setActiveId] = useState<string | null>(null);

  useEffect(() => {
    const headings = items
      .map((item) => document.getElementById(item.id))
      .filter((element): element is HTMLElement => element !== null);

    if (headings.length === 0) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        }
      },
      { rootMargin: "-80px 0% -70% 0%" }
    );

    for (const heading of headings) {
      observer.observe(heading);
    }

    return () => observer.disconnect();
  }, [items]);

  const issueUrl = `${ISSUE_URL}?${new URLSearchParams({
    title: `${title} component`,
  })}`;

  return (
    <nav className="code-scrollbar flex h-full flex-col gap-4 overflow-y-auto text-sm">
      <div className="flex flex-col gap-2 pl-2">
        <p className="font-medium text-base text-muted-foreground tracking-wide">
          On This Page
        </p>
        {/* The rail is the list's ::before, a pixel wide and in the pixel
            type (px-line-l): on the list itself, the mask cut off the half of
            the active dot that sits past the rail. */}
        <ul className="relative flex flex-col gap-1.5 px-line pl-[calc(--spacing(4)+var(--px))] [--toc-line:var(--px)] before:absolute before:inset-y-0 before:left-0 before:w-(--px) before:bg-border before:px-line-l">
          {items.map((item) => (
            <li className="relative" key={item.id}>
              {activeId === item.id && <ActiveDot />}
              <a
                className={cn(
                  "text-muted-foreground transition-colors hover:text-foreground",
                  activeId === item.id && "font-medium text-foreground"
                )}
                href={`#${item.id}`}
              >
                {item.title}
              </a>
            </li>
          ))}
        </ul>
      </div>
      {/* The default size for the corner picked in Pixel settings (like the
          header's buttons), at the small size's height. */}
      <Button
        className="min-h-8 w-full shrink-0 gap-1 dark:[--px-bg:var(--background)]"
        nativeButton={false}
        render={<a href={issueUrl} rel="noopener noreferrer" target="_blank" />}
        variant="outline"
      >
        Report an issue
        <ExternalLinkIcon data-icon="inline-end" />
      </Button>
    </nav>
  );
}
