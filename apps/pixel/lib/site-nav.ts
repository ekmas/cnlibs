import { GitHubPixelIcon, XPixelIcon } from "@/components/pixel-icons";
import { docsNav } from "@/content/docs/manifest";

// The component index and every component page; every other /docs page is
// Getting Started.
const COMPONENT_PATHS = new Set([
  "/docs/components",
  ...docsNav.map((doc) => `/docs/${doc.slug}`),
]);

/** The site's sections, for the header and the mobile menu. */
export const NAV_LINKS = [
  {
    href: "/docs",
    isActive: (pathname: string) =>
      pathname.startsWith("/docs") && !COMPONENT_PATHS.has(pathname),
    label: "Docs",
  },
  {
    href: "/docs/components",
    isActive: (pathname: string) => COMPONENT_PATHS.has(pathname),
    label: "Components",
  },
  {
    href: "/theme",
    isActive: (pathname: string) => pathname === "/theme",
    label: "Theme",
  },
  {
    href: "/charts",
    isActive: (pathname: string) => pathname === "/charts",
    label: "Charts",
  },
];

/** The site's repository, `owner/name`. */
export const GITHUB_REPO = "ekmas/cnlibs";

/** The header shows these as icon buttons (GitHub's with its star count),
 * the mobile menu as text. */
export const EXTERNAL_LINKS = [
  {
    href: `https://github.com/${GITHUB_REPO}`,
    icon: GitHubPixelIcon,
    id: "github",
    label: "GitHub",
  },
  {
    href: "https://x.com/samuelbreznjak",
    icon: XPixelIcon,
    id: "x",
    label: "X",
  },
] as const;
