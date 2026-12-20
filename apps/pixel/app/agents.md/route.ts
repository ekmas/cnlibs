import { agentsMd } from "@/content/docs/agents-md";
import { SITE_URL } from "@/lib/site";

// The AGENTS.md from /docs/agents as plain text, so it can be fetched
// straight into a project: `curl -o AGENTS.md <site>/agents.md`.
export function GET() {
  return new Response(agentsMd(SITE_URL), {
    headers: { "Content-Type": "text/markdown; charset=utf-8" },
  });
}
