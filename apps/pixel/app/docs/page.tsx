import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { CodeBlock } from "@/components/docs/code-block";
import { DocsPager } from "@/components/docs/docs-pager";
import { DocsShell } from "@/components/docs/docs-shell";
import { InlineCode } from "@/components/docs/inline-code";
import { InstallTabs } from "@/components/docs/install-tabs";
import { getDocsPager } from "@/lib/docs";
import { setupItemUrl } from "@/lib/setup-item";
import { SITE_URL } from "@/lib/site";
import { DEFAULT_THEME_PRESET } from "@/lib/theme-default";

const TITLE = "Introduction";
const DESCRIPTION =
  "shadcn/ui components with pixel corners, borders and focus rings.";

export const metadata: Metadata = {
  description: DESCRIPTION,
  title: TITLE,
};

const USAGE = `import { Button } from "@/components/ui/button";

export function StartButton() {
  return <Button>Press start</Button>;
}`;

const textClassName = "text-base text-muted-foreground leading-relaxed";

/** A bullet: a 4-pixel dot with a 1-step corner, centered on the first line. */
function Point({ children, title }: { children: ReactNode; title: string }) {
  return (
    <li className="flex items-start gap-2">
      <span aria-hidden className="flex h-[1lh] shrink-0 items-center">
        <span className="bg-foreground px-dot px-rounded-sm [--px-dot-size:calc(8px*var(--ui-scale,1))]" />
      </span>
      <span>
        <span className="font-medium">{title}</span>{" "}
        <span className="text-muted-foreground">{children}</span>
      </span>
    </li>
  );
}

export default function DocsIndexPage() {
  const { next, prev } = getDocsPager("/docs");

  return (
    <DocsShell>
      <header className="flex flex-col gap-2">
        <h1 className="font-medium text-3xl tracking-tight">{TITLE}</h1>
        <p className={textClassName}>{DESCRIPTION}</p>
      </header>
      <p className={textClassName}>
        pixel/cnlibs is shadcn/ui with a pixel-art look. The components are
        built on Base UI and Tailwind CSS v4, and the shadcn CLI copies their
        code into your project, so it's yours to change. It's one of the
        libraries under{" "}
        <a
          className="px-underline"
          href="https://cnlibs.com"
          rel="noopener noreferrer"
          target="_blank"
        >
          cnlibs.com
        </a>
        .
      </p>

      <section className="flex flex-col gap-3">
        <h2 className="font-medium text-xl tracking-tight">Quick start</h2>
        <p className={textClassName}>
          1. Run this in the folder where you keep your projects. It asks which
          framework to use (Next.js, Vite, TanStack Start, React Router or
          Astro) and what to call the app, then creates it in a new folder with
          that name, set up like these docs: the Modern Minimal theme, Fine
          checker pixels with Speck corners, the Cloude font, 120% size and a
          Button. Run the next commands in that folder.
        </p>
        <InstallTabs
          flags="-b base"
          subcommand="init"
          url={setupItemUrl(DEFAULT_THEME_PRESET)}
        />
        <p className={textClassName}>2. Use it:</p>
        <CodeBlock code={USAGE} />
        <p className={textClassName}>
          3. Add more components, several at once:
        </p>
        <InstallTabs url={`${SITE_URL}/r/card.json ${SITE_URL}/r/input.json`} />
        <p className={textClassName}>
          Adding pixel/cnlibs to an app you already have, or to a Laravel app?{" "}
          <Link className="px-underline" href="/docs/installation">
            Installation
          </Link>{" "}
          covers that.
        </p>
      </section>

      <section className="flex flex-col gap-3">
        <h2 className="font-medium text-xl tracking-tight">
          What's different from shadcn/ui
        </h2>
        <ul className="flex flex-col gap-3 text-base">
          <Point title="Same API.">
            Every component takes the props shadcn/ui's Base UI version does, so
            its docs and examples apply.
          </Point>
          <Point title="Corners are drawn by utilities.">
            <InlineCode>px-rounded-*</InlineCode>,{" "}
            <InlineCode>px-border-*</InlineCode> and{" "}
            <InlineCode>px-ring</InlineCode> draw the pixel corners, borders and
            focus rings. Don't add <InlineCode>rounded-*</InlineCode>,{" "}
            <InlineCode>border</InlineCode>, <InlineCode>ring-*</InlineCode> or{" "}
            <InlineCode>shadow-*</InlineCode> to them.
          </Point>
          <Point title="Colors come from your theme.">
            Pick one on the{" "}
            <Link className="px-underline" href="/theme">
              theme page
            </Link>
            , or keep the shadcn/ui theme you have.{" "}
            <Link className="px-underline" href="/docs/styling">
              Styling
            </Link>{" "}
            shows how to change one component.
          </Point>
        </ul>
      </section>

      <DocsPager next={next} prev={prev} />
    </DocsShell>
  );
}
