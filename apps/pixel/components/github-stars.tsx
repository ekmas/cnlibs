import { Suspense } from "react";
import { GITHUB_REPO } from "@/lib/site-nav";

// Fetched on the server when the page is built, then cached: once the cache
// is an hour old, the next visit still gets the cached page and refetches in
// the background (stale-while-revalidate), so the site asks GitHub at most
// once an hour. That's well inside the 60 requests an hour GitHub allows
// without a token; set GITHUB_TOKEN for its 5,000 if a host's shared IP
// runs into that limit.
const REVALIDATE_SECONDS = 3600;

// 1234 → "1.2k", like GitHub's own counters.
const COMPACT = new Intl.NumberFormat("en", {
  maximumFractionDigits: 1,
  notation: "compact",
});

async function fetchStarCount(): Promise<number | null> {
  try {
    const response = await fetch(
      `https://api.github.com/repos/${GITHUB_REPO}`,
      {
        headers: {
          Accept: "application/vnd.github+json",
          ...(process.env.GITHUB_TOKEN
            ? { Authorization: `Bearer ${process.env.GITHUB_TOKEN}` }
            : {}),
        },
        next: { revalidate: REVALIDATE_SECONDS },
      }
    );
    if (!response.ok) {
      return null;
    }
    const repo: unknown = await response.json();
    if (
      typeof repo === "object" &&
      repo !== null &&
      "stargazers_count" in repo &&
      typeof repo.stargazers_count === "number"
    ) {
      return repo.stargazers_count;
    }
    return null;
  } catch {
    // Offline or rate-limited: the GitHub button shows just its icon.
    return null;
  }
}

async function StarCount() {
  const stars = await fetchStarCount();
  if (stars === null) {
    return null;
  }
  return (
    <span className="text-muted-foreground text-sm tabular-nums">
      {COMPACT.format(stars).toLowerCase()}
      <span className="sr-only"> stars</span>
    </span>
  );
}

/** The repository's star count, for the header's GitHub button (server). */
export function GitHubStars() {
  return (
    <Suspense fallback={null}>
      <StarCount />
    </Suspense>
  );
}
