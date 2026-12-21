import { findFont, fontItem, isFont } from "@/lib/pixel-font";

// A font from the Customize menu as a registry item: /r/fonts/{id}.json
// (lib/pixel-font.ts), for the fonts whose terms let them be passed on.
const JSON_EXTENSION = /\.json$/;

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ font: string }> }
) {
  const { font: segment } = await params;
  const id = segment.replace(JSON_EXTENSION, "");
  const font = isFont(id) ? findFont(id) : null;
  if (!font?.install) {
    return Response.json(
      {
        error: `No installable font "${id}": see /docs/fonts for the fonts you can install.`,
      },
      { status: 404 }
    );
  }
  return Response.json(fontItem(font));
}
