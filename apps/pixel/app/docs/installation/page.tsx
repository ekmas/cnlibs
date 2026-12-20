import type { Metadata } from "next";
import Link from "next/link";
import { CodeBlock } from "@/components/docs/code-block";
import { DocsPager } from "@/components/docs/docs-pager";
import { DocsShell } from "@/components/docs/docs-shell";
import { InlineCode } from "@/components/docs/inline-code";
import { InstallTabs } from "@/components/docs/install-tabs";
import { getDocsPager } from "@/lib/docs";
import { setupItemUrl } from "@/lib/setup-item";
import { SITE_URL } from "@/lib/site";
import { DEFAULT_THEME_PRESET } from "@/lib/theme-default";

const TITLE = "Installation";
const DESCRIPTION = "Set up pixel/cnlibs in a new or existing app.";

export const metadata: Metadata = {
  description: DESCRIPTION,
  title: TITLE,
};

const REGISTRIES = `{
  "registries": {
    "@pixel": "${SITE_URL}/r/{name}.json"
  }
}`;

const textClassName = "text-base text-muted-foreground leading-relaxed";
const h2ClassName = "font-medium text-xl tracking-tight";

export default function DocsInstallationPage() {
  const { next, prev } = getDocsPager("/docs/installation");

  return (
    <DocsShell>
      <header className="flex flex-col gap-2">
        <h1 className="font-medium text-3xl tracking-tight">{TITLE}</h1>
        <p className={textClassName}>{DESCRIPTION}</p>
      </header>
      <p className={textClassName}>
        pixel/cnlibs works in any React 19 app with Tailwind CSS v4: Next.js,
        Vite, TanStack Start, React Router, Astro, Laravel and others. Every
        command below is a shadcn CLI command; pick your package manager in the
        tabs.
      </p>

      <section className="flex scroll-mt-20 flex-col gap-3" id="new-project">
        <h2 className={h2ClassName}>New app</h2>
        <p className={textClassName}>
          Run this in the folder where you keep your projects. It asks which
          framework to use and what to call the app, then creates it in a new
          folder with that name, set up like these docs: the Modern Minimal
          theme, Fine checker pixels with Speck corners, the Cloude font, 120%
          size (100% on a phone) and a Button. Run the next commands in that
          folder. To skip the questions, add the framework (
          <InlineCode>-t next</InlineCode>, <InlineCode>-t vite</InlineCode>,{" "}
          <InlineCode>-t start</InlineCode>,{" "}
          <InlineCode>-t react-router</InlineCode> or{" "}
          <InlineCode>-t astro</InlineCode>) and the name (
          <InlineCode>-n my-app</InlineCode>).
        </p>
        <InstallTabs
          flags="-b base"
          subcommand="init"
          url={setupItemUrl(DEFAULT_THEME_PRESET)}
        />
        <p className={textClassName}>
          For Laravel, create the app with{" "}
          <InlineCode>laravel new --react</InlineCode> first: its React starter
          kit already uses shadcn/ui, so add the theme as for an existing app
          below.
        </p>
      </section>

      <section
        className="flex scroll-mt-20 flex-col gap-3"
        id="existing-project"
      >
        <h2 className={h2ClassName}>Existing app</h2>
        <p className={textClassName}>
          If it already uses shadcn/ui, add the pixel/cnlibs theme. It sets your
          colors and font and adds the pixel utilities and Button (
          <InlineCode>--overwrite</InlineCode> replaces a{" "}
          <InlineCode>button.tsx</InlineCode> you already have). The new Button
          is built on Base UI: where you passed it{" "}
          <InlineCode>asChild</InlineCode>, use the{" "}
          <InlineCode>render</InlineCode> prop instead. To keep your colors,
          skip the theme and add only the components you want: each brings the
          utilities it needs. For the docs' whole look instead (also their pixel
          style, the Cloude font and 120% size, which scales your app's spacing
          and text too), add{" "}
          <InlineCode>{setupItemUrl(DEFAULT_THEME_PRESET)}</InlineCode>.
        </p>
        <InstallTabs
          flags="--overwrite"
          url={`${SITE_URL}/r/themes/default.json`}
        />
        <p className={textClassName}>
          If it doesn't, set up Tailwind CSS v4 and an{" "}
          <InlineCode>@/</InlineCode> import alias first (
          <a
            className="px-underline"
            href="https://ui.shadcn.com/docs/installation"
            rel="noopener noreferrer"
            target="_blank"
          >
            shadcn's guide
          </a>{" "}
          has the steps for each framework), then run this in its folder:
        </p>
        <InstallTabs
          flags="-b base"
          subcommand="init"
          url={`${SITE_URL}/r/themes/default.json`}
        />
        <p className={textClassName}>
          Other themes are on the{" "}
          <Link className="px-underline" href="/theme">
            theme page
          </Link>
          .
        </p>
      </section>

      <section className="flex scroll-mt-20 flex-col gap-3" id="font">
        <h2 className={h2ClassName}>Fonts</h2>
        <p className={textClassName}>
          Every theme sets Geist Pixel, the font the components are sized for,
          as your sans and heading font. Without a theme, or to switch to
          another{" "}
          <Link className="px-underline" href="/docs/fonts">
            pixel font
          </Link>
          , add it on its own:
        </p>
        <InstallTabs url={`${SITE_URL}/r/fonts/geist-pixel.json`} />
      </section>

      <section className="flex scroll-mt-20 flex-col gap-3" id="installation">
        <h2 className={h2ClassName}>Add components</h2>
        <p className={textClassName}>
          Each{" "}
          <Link className="px-underline" href="/docs/components">
            component
          </Link>
          's page has its command. Add several at once by listing their URLs:
        </p>
        <InstallTabs
          url={`${SITE_URL}/r/button.json ${SITE_URL}/r/card.json`}
        />
        <p className={textClassName}>
          They land in <InlineCode>components/ui</InlineCode> (
          <InlineCode>src/components/ui</InlineCode> in an app with a{" "}
          <InlineCode>src</InlineCode> folder), ready to import. The Manual tab
          on each page has the code, if you'd rather copy it. Examples and that
          code import from <InlineCode>@/</InlineCode>; in a React Router app,
          whose alias is <InlineCode>~/</InlineCode>, change that when you copy
          them.
        </p>
      </section>

      <section className="flex scroll-mt-20 flex-col gap-3" id="short-names">
        <h2 className={h2ClassName}>Shorter commands</h2>
        <p className={textClassName}>
          Add the registry to your <InlineCode>components.json</InlineCode>:
        </p>
        <CodeBlock code={REGISTRIES} />
        <p className={textClassName}>Then use names instead of URLs:</p>
        <InstallTabs url="@pixel/button @pixel/card" />
      </section>

      <DocsPager next={next} prev={prev} />
    </DocsShell>
  );
}
