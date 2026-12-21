import type { Metadata } from "next";
import Link from "next/link";
import { Fragment, type ReactNode } from "react";
import { CodeBlock } from "@/components/docs/code-block";
import { DocsPager } from "@/components/docs/docs-pager";
import { DocsShell } from "@/components/docs/docs-shell";
import { InlineCode } from "@/components/docs/inline-code";
import { PixelStyleInstall } from "@/components/pixel-style-install";
import { getDocsPager } from "@/lib/docs";
import { TEXTURES } from "@/lib/pixel-texture";
import {
  CORNER_SHAPES,
  PIXEL_SIZE,
  PIXEL_TYPES,
  SHADOWS,
} from "@/lib/pixel-type";
import { SITE_URL } from "@/lib/site";

const TITLE = "Pixel Styles";
const DESCRIPTION =
  "Install the look you pick with Customize (pixel type, corner shape, pixel size, shadow and texture) in your own app.";

export const metadata: Metadata = {
  description: DESCRIPTION,
  title: TITLE,
};

const TEXTURE_SNIPPET = `<main className="relative">
  {/* The texture: an empty layer behind the content */}
  <div
    aria-hidden
    className="pointer-events-none absolute inset-0 px-texture-hearts"
  />
  <div className="relative">{/* your content */}</div>
</main>`;

const TEXTURE_VARIABLES = `.px-texture-hearts {
  --px-texture-color: var(--primary); /* default: --foreground */
  --px-texture-opacity: 20%; /* default: the texture's own */
  --px-texture-size: 6px; /* default: the pixel style's pixel, else 4px */
}`;

const textClassName = "text-base text-muted-foreground leading-relaxed";

/** "a, b and c", each as inline code with its name after it. */
function OptionList({
  options,
}: {
  options: readonly { id: string; name?: string }[];
}) {
  return options.map((option, index) => {
    let separator: ReactNode = null;
    if (index > 0) {
      separator = index === options.length - 1 ? " and " : ", ";
    }
    return (
      <Fragment key={option.id}>
        {separator}
        <InlineCode>{option.id}</InlineCode>
        {option.name && option.name !== option.id ? ` (${option.name})` : null}
      </Fragment>
    );
  });
}

export default function DocsPixelStylesPage() {
  const { next, prev } = getDocsPager("/docs/pixel-styles");
  const textures = TEXTURES.filter((texture) => texture.id !== "none").map(
    ({ id }) => ({ id })
  );

  return (
    <DocsShell>
      <header className="flex flex-col gap-2">
        <h1 className="font-medium text-3xl tracking-tight">{TITLE}</h1>
        <p className={textClassName}>{DESCRIPTION}</p>
      </header>

      <section className="flex flex-col gap-3">
        <h2 className="font-medium text-xl tracking-tight">
          Install your look
        </h2>
        <p className={textClassName}>
          Pick a look with &quot;Customize&quot; in the header; this command
          installs it, and follows your picks (a picked texture and{" "}
          <Link className="px-underline" href="/docs/fonts">
            font
          </Link>{" "}
          too). It restyles the pixel utilities, which every pixel/cnlibs theme
          and component installs.
        </p>
        <PixelStyleInstall />
      </section>

      <section className="flex flex-col gap-3">
        <h2 className="font-medium text-xl tracking-tight">What it adds</h2>
        <p className={textClassName}>
          CSS only, in your global stylesheet; your components don't change. A{" "}
          <InlineCode>pixel-style</InlineCode> layer inside{" "}
          <InlineCode>base</InlineCode> sets the pixel size on every element and
          redraws every <InlineCode>px-rounded-*</InlineCode> and{" "}
          <InlineCode>px-border-*</InlineCode> shape in your corner shape and
          pixel type, giving components room for deeper corners. A few{" "}
          <InlineCode>@property</InlineCode> rules keep its switches from
          reaching child elements, and a shadow adds unlayered rules for{" "}
          <InlineCode>[data-slot="button"]</InlineCode>.
        </p>
        <p className={textClassName}>
          The CLI merges CSS, so a second style lands on top of the first and
          whatever the new one doesn't set stays, a shadow or a corner shape. To
          switch, delete the <InlineCode>@layer pixel-style</InlineCode> block,
          then the <InlineCode>@property --px-size-override</InlineCode>,{" "}
          <InlineCode>--px-clip</InlineCode> and{" "}
          <InlineCode>--pxt-*</InlineCode> rules and any{" "}
          <InlineCode>[data-slot="button"]</InlineCode> shadow rules at the end
          of the file, then install the new one.
        </p>
      </section>

      <section className="flex flex-col gap-3">
        <h2 className="font-medium text-xl tracking-tight">Textures</h2>
        <p className={textClassName}>
          A texture installs as a <InlineCode>px-texture-*</InlineCode> utility,
          drawn in one pixel type's pixels. It paints a whole element, so put it
          on an empty layer behind your content:
        </p>
        <CodeBlock code={TEXTURE_SNIPPET} />
        <p className={textClassName}>
          Three variables change its color, opacity and pixel size:
        </p>
        <CodeBlock code={TEXTURE_VARIABLES} />
      </section>

      <section className="flex flex-col gap-3">
        <h2 className="font-medium text-xl tracking-tight">URLs</h2>
        <p className={textClassName}>
          A pixel style is{" "}
          <InlineCode>{`${SITE_URL}/r/pixel-styles/{type}-{corner}-{size}-{shadow}.json`}</InlineCode>
          :
        </p>
        <ul className="flex list-disc flex-col gap-2 ps-6 text-base text-muted-foreground leading-relaxed">
          <li>
            type: <OptionList options={PIXEL_TYPES} />
          </li>
          <li>
            corner: <OptionList options={CORNER_SHAPES} />
          </li>
          <li>
            size: {PIXEL_SIZE.min} to {PIXEL_SIZE.max} (pixels; 4 at most with{" "}
            <InlineCode>steps3</InlineCode>)
          </li>
          <li>
            shadow: <OptionList options={SHADOWS} />
          </li>
        </ul>
        <p className={textClassName}>
          A texture is{" "}
          <InlineCode>{`${SITE_URL}/r/textures/{texture}-{type}.json`}</InlineCode>
          , with a type above and one of: <OptionList options={textures} />.
        </p>
      </section>

      <DocsPager next={next} prev={prev} />
    </DocsShell>
  );
}
