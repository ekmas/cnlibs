// Docs-only: the scripted chat the message-scroller examples stream from
// (no network). Same module path and API as shadcn/ui's docs.
import type { UIMessage } from "ai";

// biome-ignore lint/performance/noBarrelFile: the examples import it from here, like upstream.
export { createChat } from "@shadcn/helpers/ai-sdk";

export function getMessageText(message: Pick<UIMessage, "parts">) {
  return message.parts.reduce(
    (text, part) => (part.type === "text" ? text + part.text : text),
    ""
  );
}
