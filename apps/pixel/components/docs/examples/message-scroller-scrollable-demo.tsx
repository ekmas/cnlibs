"use client";

import { MessageAnimated } from "@/components/docs/message-animated";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  MessageScroller,
  MessageScrollerButton,
  MessageScrollerContent,
  MessageScrollerProvider,
  MessageScrollerViewport,
  useMessageScrollerScrollable,
} from "@/components/ui/message-scroller";

const messages = Array.from({ length: 12 }, (_, index) => ({
  id: `scrollable-${index + 1}`,
  role: index % 2 === 0 ? "user" : "assistant",
  text:
    index % 2 === 0
      ? `Review scroll checkpoint ${index + 1}.`
      : `Checkpoint ${index + 1} is synced. The scrollable hook updates as the viewport moves.\n\nWhen the reader is at the first message, the footer should only point them down. Once they move into the middle of the transcript, it should explain that both directions are available.\n\nAt the latest message, the footer should switch again and only point them back up.`,
})) satisfies Array<{
  id: string;
  role: "user" | "assistant";
  text: string;
}>;

export function MessageScrollerScrollableDemo() {
  return (
    <div className="mx-auto flex w-full max-w-sm flex-col gap-4">
      <Card className="h-140 w-full gap-0 overflow-hidden">
        <CardHeader className="gap-1 border-b">
          <CardTitle>Scroll Status</CardTitle>
          <CardDescription>
            Where the reader can go scroll to based on current scroll position.
          </CardDescription>
        </CardHeader>
        <MessageScrollerProvider defaultScrollPosition="start">
          <CardContent className="flex-1 overflow-hidden p-0">
            <MessageScroller>
              <MessageScrollerViewport>
                <MessageScrollerContent className="gap-4 p-(--card-spacing)">
                  <Transcript />
                </MessageScrollerContent>
              </MessageScrollerViewport>
              <MessageScrollerButton />
            </MessageScroller>
          </CardContent>
          <ScrollStateFooter />
        </MessageScrollerProvider>
      </Card>
      <div className="px-0.5 text-center text-muted-foreground text-xs">
        Scroll the transcript to see the footer update.
      </div>
    </div>
  );
}

function Transcript() {
  return messages.map((message) => (
    <MessageAnimated
      key={message.id}
      message={message}
      scrollAnchor={message.role === "user"}
      userVariant="muted"
      assistantVariant="ghost"
    />
  ));
}

const SCROLL_STATUS = {
  both: "You can scroll both ways.",
  bottom: "You are at the bottom. You can only scroll up.",
  fits: "All messages fit in the viewport.",
  top: "You are at the top. You can only scroll down.",
} as const;

// Every status sits in the same grid cell and only the current one shows, so
// the footer is always as tall as the longest. A status that wraps to a second
// line would otherwise shrink the transcript, which changes where it can
// scroll, which changes the status back: the footer flickered between two.
function ScrollStateFooter() {
  const { start, end } = useMessageScrollerScrollable();

  const status = getScrollStatus({ start, end });

  return (
    <CardFooter className="grid justify-items-center border-t text-center text-muted-foreground text-sm">
      {Object.values(SCROLL_STATUS).map((text) => (
        <span
          className={
            text === status ? "[grid-area:1/1]" : "invisible [grid-area:1/1]"
          }
          key={text}
        >
          {text}
        </span>
      ))}
    </CardFooter>
  );
}

function getScrollStatus({ start, end }: { start: boolean; end: boolean }) {
  if (start && end) {
    return SCROLL_STATUS.both;
  }

  if (end) {
    return SCROLL_STATUS.top;
  }

  if (start) {
    return SCROLL_STATUS.bottom;
  }

  return SCROLL_STATUS.fits;
}
