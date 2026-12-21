import type { Metadata } from "next";
import { Geist, Geist_Mono, Inter } from "next/font/google";
import "./globals.css";
import { preload } from "react-dom";
import { PixelSettingsStyle } from "@/components/pixel-settings";
import { ThemePresetSync } from "@/components/theme-preset-sync";
import { ThemeProvider } from "@/components/theme-provider";
import { Toaster } from "@/components/ui/toast";
import { TooltipProvider } from "@/components/ui/tooltip";
import { EARLY_HEADER_SCRIPT } from "@/lib/header-snap";
import { findFont, fontFileUrl, SITE_FONT_FACES } from "@/lib/pixel-font";
import { DEFAULT_PIXEL_SETTINGS } from "@/lib/pixel-type";
import { EARLY_PIXEL_SCRIPT, EARLY_THEME_SCRIPT } from "@/lib/saved-look";
import { cn } from "@/lib/utils";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });

import localFont from "next/font/local";

// Geist Pixel, the base pixel font (--font-pixel, app/globals.css) and the
// stand-in while another loads. The Font setting's fonts are @font-face
// rules from lib/pixel-font.ts, rendered below, so the site draws them as
// their font items do in an app; a font's file loads only once something
// uses it, except the default font's, preloaded in RootLayout.
const geistPixel = localFont({
  src: "../public/GeistPixel.ttf",
  variable: "--font-geist-pixel",
});

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "pixel/cnlibs",
    template: "%s - pixel/cnlibs",
  },
  description: "Pixelated components based on shadcn/ui.",
  keywords: [
    "pixel ui",
    "pixel art ui",
    "shadcn ui library",
    "pixel ui react",
    "shadcn components",
    "shadcn pixel",
  ],
  authors: [{ name: "Samuel Breznjak", url: "https://github.com/ekmas" }],
  openGraph: {
    type: "website",
    description: "Pixelated components based on shadcn/ui.",
    images: [
      {
        url: "https://pixel.cnlibs.com/og.png",
        width: 1200,
        height: 630,
        alt: "pixel/cnlibs: a sign-up form and a calendar drawn in pixel-cornered components",
      },
    ],
    url: "https://pixel.cnlibs.com/",
    title: "pixel/cnlibs",
  },
  metadataBase: new URL("https://pixel.cnlibs.com/"),
  twitter: {
    card: "summary_large_image",
    title: "pixel/cnlibs",
    description: "Pixelated components based on shadcn/ui.",
    images: [
      {
        url: "https://pixel.cnlibs.com/twitter.png",
        width: 1200,
        height: 600,
        alt: "pixel/cnlibs: a sign-up form and a calendar drawn in pixel-cornered components",
      },
    ],
    creator: "@samuelbreznjak",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // The default font (Cloude) draws every first visit, so its file loads
  // with the page instead of once the CSS asks for it.
  const defaultFont = findFont(DEFAULT_PIXEL_SETTINGS.font);
  for (const { file } of defaultFont.files ?? []) {
    preload(fontFileUrl(defaultFont, file), {
      as: "font",
      crossOrigin: "anonymous",
      type: file.endsWith(".woff2") ? "font/woff2" : "font/ttf",
    });
  }

  return (
    <html
      className={cn(
        "h-full",
        "antialiased",
        geistSans.variable,
        geistMono.variable,
        "font-sans",
        inter.variable,
        geistPixel.variable
      )}
      lang="en"
      suppressHydrationWarning
    >
      <body className="flex min-h-full flex-col">
        <style>{SITE_FONT_FACES}</style>
        {/* Snaps the header's divider as soon as it's parsed, before the
            first paint (lib/header-snap.ts). */}
        <script
          // biome-ignore lint/security/noDangerouslySetInnerHtml: a fixed script of ours, like next-themes' own.
          dangerouslySetInnerHTML={{ __html: EARLY_HEADER_SCRIPT }}
        />
        <ThemeProvider attribute="class" disableTransitionOnChange enableSystem>
          <ThemePresetSync />
          {/* The saved look before the first paint (lib/saved-look.ts): the
              theme's colors after next-themes' script has set the mode, the
              Pixel settings' CSS right after the defaults' <style>. */}
          <script
            // biome-ignore lint/security/noDangerouslySetInnerHtml: a fixed script of ours, like next-themes' own.
            dangerouslySetInnerHTML={{ __html: EARLY_THEME_SCRIPT }}
          />
          <PixelSettingsStyle />
          <script
            // biome-ignore lint/security/noDangerouslySetInnerHtml: a fixed script of ours, like next-themes' own.
            dangerouslySetInnerHTML={{ __html: EARLY_PIXEL_SCRIPT }}
          />
          <TooltipProvider>
            <div className="flex flex-1">
              <div className="flex min-w-0 flex-1 flex-col">{children}</div>
            </div>
          </TooltipProvider>
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  );
}
