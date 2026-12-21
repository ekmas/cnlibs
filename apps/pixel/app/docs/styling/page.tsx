import type { Metadata } from "next";
import Link from "next/link";
import { CodeBlock } from "@/components/docs/code-block";
import { DocsPager } from "@/components/docs/docs-pager";
import { DocsShell } from "@/components/docs/docs-shell";
import { InlineCode } from "@/components/docs/inline-code";
import { InstallTabs } from "@/components/docs/install-tabs";
import { getDocsPager } from "@/lib/docs";
import { SITE_URL } from "@/lib/site";

const TITLE = "Styling";
const DESCRIPTION = "Change colors, corners and sizes.";

export const metadata: Metadata = {
  description: DESCRIPTION,
  title: TITLE,
};

const ONE_COMPONENT = `// Bigger pixels, so bigger corners
<Card className="[--pixel-size:8px]" />

// A different fill
<Button className="[--px-bg:var(--chart-2)]">Save</Button>

// A different border
<Input className="[--px-border-color:var(--primary)]" />

// A different focus ring
<Button className="[--px-ring-color:var(--chart-1)]">Save</Button>`;

const OWN_ELEMENT = `<div className="bg-card p-4 px-rounded-md px-border-md [--pixel-size:4px]">
  A panel with pixel corners and a pixel border
</div>`;

const SCALE_ROOT = `:root {
  --ui-scale: 1.25;
}`;

const SCALE_SECTION = `<div className="[--ui-scale:1.25]">
  {/* everything in here is drawn 25% bigger */}
</div>`;

const textClassName = "text-base text-muted-foreground leading-relaxed";
const h2ClassName = "font-medium text-xl tracking-tight";

export default function DocsStylingPage() {
  const { next, prev } = getDocsPager("/docs/styling");

  return (
    <DocsShell>
      <header className="flex flex-col gap-2">
        <h1 className="font-medium text-3xl tracking-tight">{TITLE}</h1>
        <p className={textClassName}>{DESCRIPTION}</p>
      </header>

      <section className="flex scroll-mt-20 flex-col gap-3" id="colors">
        <h2 className={h2ClassName}>Colors</h2>
        <p className={textClassName}>
          Components read your theme's CSS variables (
          <InlineCode>--primary</InlineCode>, <InlineCode>--border</InlineCode>{" "}
          and the rest), like shadcn/ui. Edit them in your global CSS, or
          install another theme from the{" "}
          <Link className="px-underline" href="/theme">
            theme page
          </Link>
          .
        </p>
      </section>

      <section className="flex scroll-mt-20 flex-col gap-3" id="one-component">
        <h2 className={h2ClassName}>Change one component</h2>
        <p className={textClassName}>
          Set these variables in its <InlineCode>className</InlineCode>:
        </p>
        <ul className="flex list-disc flex-col gap-2 ps-6 text-base text-muted-foreground leading-relaxed">
          <li>
            <InlineCode>--pixel-size</InlineCode>: the size of one pixel, so of
            the corners.
          </li>
          <li>
            <InlineCode>--px-bg</InlineCode>: the fill of buttons, toggles,
            tabs, badges and the select trigger. Use it instead of{" "}
            <InlineCode>bg-*</InlineCode>, which these components keep for the
            focus ring. Inputs and menu items take <InlineCode>bg-*</InlineCode>{" "}
            as usual.
          </li>
          <li>
            <InlineCode>--px-border-color</InlineCode>: the border.
          </li>
          <li>
            <InlineCode>--px-ring-color</InlineCode>: the focus ring.
          </li>
        </ul>
        <CodeBlock code={ONE_COMPONENT} />
      </section>

      <section className="flex scroll-mt-20 flex-col gap-3" id="own-elements">
        <h2 className={h2ClassName}>Your own elements</h2>
        <p className={textClassName}>
          The utilities work on any element. See{" "}
          <Link className="px-underline" href="/docs/pixel-utilities">
            Pixel Utilities
          </Link>{" "}
          for all of them.
        </p>
        <CodeBlock code={OWN_ELEMENT} />
      </section>

      <section className="flex scroll-mt-20 flex-col gap-3" id="avoid">
        <h2 className={h2ClassName}>What not to use</h2>
        <p className={textClassName}>
          Each component is cut to its pixel shape, which also cuts off anything
          drawn outside it. So <InlineCode>rounded-*</InlineCode>,{" "}
          <InlineCode>border</InlineCode>, <InlineCode>ring-*</InlineCode>,{" "}
          <InlineCode>outline</InlineCode> and <InlineCode>shadow-*</InlineCode>{" "}
          don't show, or show cut. Use <InlineCode>px-rounded-*</InlineCode>,{" "}
          <InlineCode>px-border-*</InlineCode> and{" "}
          <InlineCode>px-ring</InlineCode> instead.
        </p>
      </section>

      <section className="flex scroll-mt-20 flex-col gap-3" id="scaling">
        <h2 className={h2ClassName}>Scaling</h2>
        <p className={textClassName}>
          Optional: one variable, <InlineCode>--ui-scale</InlineCode>, sizes
          every component (spacing, text and corners), keeping pixels crisp.
        </p>
        <InstallTabs url={`${SITE_URL}/r/ui-scale.json`} />
        <p className={textClassName}>
          Set it in your global CSS (1.25 is 25% bigger):
        </p>
        <CodeBlock code={SCALE_ROOT} />
        <p className={textClassName}>Or for part of a page:</p>
        <CodeBlock code={SCALE_SECTION} />
        <p className={textClassName}>
          Text scales through the <InlineCode>text-*</InlineCode> classes, so
          give text that has none (the browser's 16px){" "}
          <InlineCode>text-base</InlineCode>. In your own arbitrary values,
          write spacing as <InlineCode>--spacing(4)</InlineCode>, not{" "}
          <InlineCode>var(--spacing)</InlineCode>, so it follows a scaled part
          of the page. A pixel style keeps its pixel size at any scale, and the
          Switch and the Slider's thumb keep their size.
        </p>
      </section>

      <section className="flex scroll-mt-20 flex-col gap-3" id="how-it-works">
        <h2 className={h2ClassName}>How it works</h2>
        <p className={textClassName}>
          Every pixel shape is one <InlineCode>clip-path</InlineCode> polygon,
          its staircase sized by <InlineCode>--pixel-size</InlineCode>. Inside
          it, <InlineCode>::before</InlineCode> draws the border and{" "}
          <InlineCode>::after</InlineCode> the fill (
          <InlineCode>--px-bg</InlineCode>), and the element's own background
          shows as a thin band around them when it's focused: the focus ring.
        </p>
      </section>

      <DocsPager next={next} prev={prev} />
    </DocsShell>
  );
}
