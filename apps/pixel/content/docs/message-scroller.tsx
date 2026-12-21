import { MessageScrollerAnchoringDemo } from "@/components/docs/examples/message-scroller-anchoring-demo";
import { MessageScrollerAnimationDemo } from "@/components/docs/examples/message-scroller-animation-demo";
import { MessageScrollerBasicDemo } from "@/components/docs/examples/message-scroller-basic-demo";
import { MessageScrollerCommandsDemo } from "@/components/docs/examples/message-scroller-commands-demo";
import { MessageScrollerDemo } from "@/components/docs/examples/message-scroller-demo";
import { MessageScrollerGroupChatDemo } from "@/components/docs/examples/message-scroller-group-chat-demo";
import { MessageScrollerLoadHistoryDemo } from "@/components/docs/examples/message-scroller-load-history-demo";
import { MessageScrollerOpeningPositionDemo } from "@/components/docs/examples/message-scroller-opening-position-demo";
import { MessageScrollerPreviousContextDemo } from "@/components/docs/examples/message-scroller-previous-context-demo";
import { MessageScrollerScrollableDemo } from "@/components/docs/examples/message-scroller-scrollable-demo";
import { MessageScrollerStreamingDemo } from "@/components/docs/examples/message-scroller-streaming-demo";
import { MessageScrollerVisibilityDemo } from "@/components/docs/examples/message-scroller-visibility-demo";
import type { DocVariant } from "@/content/docs/registry";

export const title = "Message Scroller";
export const description =
  "A scroll container that keeps chat messages pinned to the bottom.";

export const variants: DocVariant[] = [
  {
    description:
      "Wrap the messages in a Provider and give each one a MessageScrollerItem. scrollAnchor on your own messages keeps the view on the latest one you sent.",
    id: "basic",
    preview: <MessageScrollerBasicDemo />,
    source: "message-scroller-basic-demo",
    title: "Basic",
  },
  {
    description:
      "An AI chat: the reply streams in under your message, which stays pinned at the top while it does.",
    id: "default",
    preview: <MessageScrollerDemo />,
    source: "message-scroller-demo",
    title: "AI Chat",
  },
  {
    description:
      "A turn is the part of the conversation that starts a new exchange. In a simple AI chat, that is usually the user's message and the assistant reply that follows.",
    id: "anchoring",
    preview: <MessageScrollerAnchoringDemo />,
    source: "message-scroller-anchoring-demo",
    title: "Anchoring Turns",
  },
  {
    description:
      'In a group chat, the turn boundary is more specific than "the user message". It is often the message that asks the model to respond, or a marker like "Marcus joined the chat". Typing indicators and history controls usually should not anchor.',
    id: "group-chat",
    preview: <MessageScrollerGroupChatDemo />,
    source: "message-scroller-group-chat-demo",
    title: "Group Chat",
  },
  {
    description:
      "When a new turn starts, it should still feel like part of the same continuous thread. scrollPreviousItemPeek keeps a slice of the previous item visible above the anchor, so the reader keeps their context instead of feeling like the conversation restarted on a blank page.",
    id: "previous-context",
    preview: <MessageScrollerPreviousContextDemo />,
    source: "message-scroller-previous-context-demo",
    title: "Keeping Context Visible",
  },
  {
    description:
      "When the reader is at the live edge, either because they stayed there or returned there, autoScroll keeps streamed replies in view as they grow. Scrolling away from the live edge releases the view, whether by wheel, touch, keyboard scroll keys, or dragging the scrollbar. An explicit message jump releases it too. New chunks can then arrive without moving the reader.",
    id: "streaming",
    preview: <MessageScrollerStreamingDemo />,
    source: "message-scroller-streaming-demo",
    title: "Following the Live Edge",
  },
  {
    description:
      'It can seem reasonable to reopen a saved thread at the absolute end of the transcript, but that often drops the reader into the conversation without enough context. A better default is "last-anchor": show the last meaningful turn, like the user\'s latest message, with the reply below it.',
    id: "opening-position",
    preview: <MessageScrollerOpeningPositionDemo />,
    source: "message-scroller-opening-position-demo",
    title: "Opening Saved Threads",
  },
  {
    description:
      "Loading earlier messages should not move the conversation the reader is already looking at. When older rows are prepended above the current transcript, MessageScrollerViewport preserves the visible row so the reader stays in the same place while history loads above them.",
    id: "load-history",
    preview: <MessageScrollerLoadHistoryDemo />,
    source: "message-scroller-load-history-demo",
    title: "Loading Earlier Messages",
  },
  {
    description:
      "MessageScrollerItem can be animated directly. Create a motion version of the item, keep messageId and scrollAnchor on it, and use transform and opacity for the entrance.",
    id: "animation",
    preview: <MessageScrollerAnimationDemo />,
    source: "message-scroller-animation-demo",
    title: "Animating New Messages",
  },
  {
    description:
      "Search results, permalinks, outline items, and toolbar buttons often need to drive the transcript from outside the message list. Use useMessageScroller for those controls. Because the hooks read from MessageScrollerProvider, they work in any component inside the provider, including controls rendered outside the MessageScroller frame.",
    id: "commands",
    preview: <MessageScrollerCommandsDemo />,
    source: "message-scroller-commands-demo",
    title: "Jumping to Messages",
  },
  {
    description:
      "Use useMessageScrollerVisibility to track the reader's position in the conversation. A common example is a table-of-contents or a jump menu that highlights the current anchored turn.",
    id: "visibility",
    preview: <MessageScrollerVisibilityDemo />,
    source: "message-scroller-visibility-demo",
    title: "Tracking the Reader's Position",
  },
  {
    description:
      'Use useMessageScrollerScrollable when you need scroll state in JavaScript, such as a status indicator or a custom "jump to latest" control. It reports which edges the viewport can still scroll toward; "at the start/end" is the negation (!start / !end), and "scrollable at all" is start || end. For styling the scroller itself, prefer the data-scrollable attribute.',
    id: "scrollable",
    preview: <MessageScrollerScrollableDemo />,
    source: "message-scroller-scrollable-demo",
    title: "Reading Scroll State",
  },
];
