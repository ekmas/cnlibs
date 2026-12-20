import type { Metadata } from "next";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { docsNav } from "@/content/docs/manifest";
import { PixelLab } from "./pixel-lab";

export const metadata: Metadata = {
  robots: { index: false },
  title: "Pixel lab",
};

// Dev-only: every example of one component (/dev/pixels/<slug>), with keys
// that flip the pixel settings and the theme (see PixelLab). The layout
// keeps the key panel and its state while [ and ] move between components.
export default function PixelLabLayout({ children }: { children: ReactNode }) {
  if (process.env.NODE_ENV === "production") {
    notFound();
  }
  return (
    <PixelLab components={docsNav.map(({ slug, title }) => ({ slug, title }))}>
      {children}
    </PixelLab>
  );
}
