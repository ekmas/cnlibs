import template from "@/public/r/themes/default.json";
import {
  buildShadcnTheme,
  parseShadcnThemeSlug,
  shadcnThemeTitle,
} from "@/registry/shadcn-theme";

// A theme from the /theme picker's shadcn/ui tab, built on request:
// /r/themes/shadcn/{base}-{theme}-{chart}.json. The options
// combine into too many themes to pre-build, so this takes a built theme
// item (its schema, type, dependencies and pixel utilities) and swaps in the
// colors buildShadcnTheme() makes, the same way shadcn's create does.
const JSON_EXTENSION = /\.json$/;

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ config: string }> }
) {
  const { config: segment } = await params;
  const slug = segment.replace(JSON_EXTENSION, "");
  const config = parseShadcnThemeSlug(slug);
  if (!config) {
    return Response.json(
      {
        error: `Unknown shadcn/ui theme "${slug}": expected {base}-{theme}-{chart}, as the /theme picker makes.`,
      },
      { status: 404 }
    );
  }
  const title = shadcnThemeTitle(config);
  return Response.json({
    ...template,
    name: `shadcn-${slug}`,
    title: `shadcn/ui ${title}`,
    description: `The shadcn/ui ${title} theme, with ${config.chartColor} charts, for pixel/cnlibs.`,
    cssVars: buildShadcnTheme(config),
  });
}
