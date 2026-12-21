import { parsePixelStyleSlug, pixelStyleItem } from "@/lib/pixel-style";

// A pixel style from the Customize menu, built on request:
// /r/pixel-styles/{type}-{corner}-{size}-{shadow}.json (lib/pixel-style.ts).
const JSON_EXTENSION = /\.json$/;

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ style: string }> }
) {
  const { style: segment } = await params;
  const slug = segment.replace(JSON_EXTENSION, "");
  const style = parsePixelStyleSlug(slug);
  if (!style) {
    return Response.json(
      {
        error: `Unknown pixel style "${slug}": expected {type}-{corner}-{size}-{shadow}, as the Customize menu makes.`,
      },
      { status: 404 }
    );
  }
  return Response.json(pixelStyleItem(style));
}
