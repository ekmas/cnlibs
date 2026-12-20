import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    // Route changes run through React's <ViewTransition> (the pixel dissolve
    // between pages, the docs sidebar's gliding dot).
    viewTransition: true,
  },
  headers() {
    return Promise.resolve([
      {
        // The pixel fonts' files: a font item (/r/fonts) points an app's
        // @font-face at them, and a browser loads a font from another site
        // only when the response allows it. Cached for a week, then reused
        // while it's checked in the background: a font that had to be
        // fetched again on every page load swapped in after the first paint.
        source: "/fonts/:path*",
        headers: [
          { key: "Access-Control-Allow-Origin", value: "*" },
          {
            key: "Cache-Control",
            value: "public, max-age=604800, stale-while-revalidate=31536000",
          },
        ],
      },
    ]);
  },
  redirects() {
    return Promise.resolve([
      {
        // The library's old name and domain: every page and registry file
        // (/r/*.json, which the shadcn CLI follows) moves to pixel.cnlibs.com.
        source: "/:path*",
        has: [{ type: "host", value: "8bit.cnlibs.com" }],
        destination: "https://pixel.cnlibs.com/:path*",
        permanent: true,
      },
    ]);
  },
};

export default nextConfig;
