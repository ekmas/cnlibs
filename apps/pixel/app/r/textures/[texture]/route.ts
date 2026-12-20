import { parseTextureSlug, textureItem } from "@/lib/pixel-style";

// A texture from the Customize menu in a pixel type's marks, built on
// request: /r/textures/{texture}-{type}.json (lib/pixel-style.ts).
const JSON_EXTENSION = /\.json$/;

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ texture: string }> }
) {
  const { texture: segment } = await params;
  const slug = segment.replace(JSON_EXTENSION, "");
  const parsed = parseTextureSlug(slug);
  if (!parsed) {
    return Response.json(
      {
        error: `Unknown texture "${slug}": expected {texture}-{type}, as the Customize menu makes.`,
      },
      { status: 404 }
    );
  }
  return Response.json(textureItem(parsed.texture, parsed.type));
}
