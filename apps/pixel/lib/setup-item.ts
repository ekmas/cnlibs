import { SITE_URL } from "@/lib/site";

// A theme set up like the docs, for a new app (`shadcn init`): the theme
// with the look the docs start with (the pixel style Customize starts with,
// the Cloude font, 120% size, the Argyle texture's utility) and Button. Built
// on request by app/r/setup, for every theme: /r/setup/<slug>.json, and
// /r/setup/shadcn/<config>.json for the shadcn/ui tab. /r/themes/<slug>.json
// stays the theme alone, for switching themes in an app that's set up.
export const setupItemUrl = (installSlug: string) =>
  `${SITE_URL}/r/setup/${installSlug}.json`;
