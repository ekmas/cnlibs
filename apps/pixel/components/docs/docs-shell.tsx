import type { ReactNode } from "react";

/** Shared page shell for every docs route (getting-started and component
 * docs alike) — same max-w-6xl/max-w-3xl wrapper and article, so both
 * systems stay pixel-identical instead of hand-copied classNames drifting
 * apart. `toc` renders as a sibling of the article (only component docs
 * pass one, for the sticky "On This Page" sidebar).
 *
 * The shell is a container (`docs`) whose font size is 1rem × --ui-scale;
 * its children set theirs back to 1rem. A container query's em is the
 * container's font size, so `@min-[44em]/docs:` breakpoints grow with the
 * Size setting: at a big size the TOC gives its room to the article. */
export function DocsShell({
  children,
  toc,
}: {
  children: ReactNode;
  toc?: ReactNode;
}) {
  return (
    <div className="@container/docs mx-auto flex w-full max-w-6xl flex-1 items-start gap-10 px-4 py-10 [font-size:calc(1rem*var(--ui-scale,1))] sm:px-6 *:[font-size:1rem]">
      <article className="mx-auto flex w-full min-w-0 max-w-3xl flex-col gap-10">
        {children}
      </article>
      {toc}
    </div>
  );
}
