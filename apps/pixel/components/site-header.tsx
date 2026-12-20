import type { ComponentProps } from "react";
import { GitHubStars } from "@/components/github-stars";
import { SiteHeaderBar } from "@/components/site-header-bar";

/**
 * The site header (a server component): the client header, SiteHeaderBar,
 * with the repository's star count beside the GitHub icon, fetched here
 * (GitHubStars, cached for a day) so it's in the page's HTML.
 */
export function SiteHeader(
  props: Omit<ComponentProps<typeof SiteHeaderBar>, "githubStars">
) {
  return <SiteHeaderBar {...props} githubStars={<GitHubStars />} />;
}
