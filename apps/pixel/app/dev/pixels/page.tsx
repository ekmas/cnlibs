import { redirect } from "next/navigation";
import { docsNav } from "@/content/docs/manifest";

export default function PixelLabIndex() {
  redirect(`/dev/pixels/${docsNav[0].slug}`);
}
