import type { Metadata } from "next";
import Link from "next/link";
import { CodeBlock } from "@/components/docs/code-block";
import { DocsPager } from "@/components/docs/docs-pager";
import { DocsShell } from "@/components/docs/docs-shell";
import { agentsMd } from "@/content/docs/agents-md";
import { getDocsPager } from "@/lib/docs";
import { SITE_URL } from "@/lib/site";

const TITLE = "AGENTS.md";
const DESCRIPTION =
  "Teach the coding agents in your project how pixel/cnlibs components work.";

export const metadata: Metadata = {
  description: DESCRIPTION,
  title: TITLE,
};

const FETCH_COMMAND = `curl -o AGENTS.md ${SITE_URL}/agents.md`;

const CLAUDE_MD = "@AGENTS.md";

const COVERS = [
  "How to set up pixel/cnlibs in a new or existing app, and add components, themes, fonts, charts and the optional items.",
  "A workflow for building with the components, and a checklist to finish with.",
  "How the pixel corners are drawn: px-rounded-*, px-border-* and px-ring, and the variables that size and color them.",
  "The rules that keep them working, above all: fill px-ring elements with --px-bg, never bg-*.",
  "Base UI conventions: the render prop instead of asChild, data-slot attributes, cva variants and cn(), and where components differ from shadcn/ui's.",
  "The gotchas that are easy to hit: ring flicker with transition-all, focusable disabled triggers, pixel sizes on small controls, scrolling dialogs.",
];

export default function DocsAgentsPage() {
  const { next, prev } = getDocsPager("/docs/agents");
  const file = agentsMd(SITE_URL);

  return (
    <DocsShell>
      <header className="flex flex-col gap-2">
        <h1 className="font-medium text-3xl tracking-tight">{TITLE}</h1>
        <p className="text-base text-muted-foreground leading-relaxed">
          {DESCRIPTION}
        </p>
      </header>
      <section className="flex flex-col gap-3">
        <h2 className="font-medium text-xl tracking-tight">Why</h2>
        <p className="text-base text-muted-foreground leading-relaxed">
          pixel/cnlibs draws its corners in a way agents don't expect: clip-path
          silhouettes with borders and focus rings as pseudo-elements, not
          border-radius. An agent that doesn't know this reaches for rounded-*,
          border or bg-* and breaks the look. AGENTS.md is a plain Markdown file
          that coding agents (Claude Code, Codex, Cursor, Copilot and others)
          read before working in a project, so put the rules there once.
        </p>
      </section>
      <section className="flex flex-col gap-3">
        <h2 className="font-medium text-xl tracking-tight">
          Add it to your project
        </h2>
        <p className="text-base text-muted-foreground leading-relaxed">
          Save it at the root of your project:
        </p>
        <CodeBlock code={FETCH_COMMAND} />
        <p className="text-base text-muted-foreground leading-relaxed">
          Or copy the file below. If you already have an AGENTS.md, paste it in
          as a section. Claude Code reads CLAUDE.md, so add a CLAUDE.md that
          points to it:
        </p>
        <CodeBlock code={CLAUDE_MD} />
      </section>
      <section className="flex flex-col gap-3">
        <h2 className="font-medium text-xl tracking-tight">What it covers</h2>
        <ul className="flex list-disc flex-col gap-1.5 pl-5 text-base text-muted-foreground leading-relaxed">
          {COVERS.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <p className="text-base text-muted-foreground leading-relaxed">
          For the reasoning behind the layers, see{" "}
          <Link className="px-underline" href="/docs/styling">
            Styling
          </Link>{" "}
          and{" "}
          <Link className="px-underline" href="/docs/pixel-utilities">
            Pixel Utilities
          </Link>
          .
        </p>
      </section>
      <section className="flex flex-col gap-3">
        <h2 className="font-medium text-xl tracking-tight">The file</h2>
        <CodeBlock code={file} />
      </section>
      <DocsPager next={next} prev={prev} />
    </DocsShell>
  );
}
