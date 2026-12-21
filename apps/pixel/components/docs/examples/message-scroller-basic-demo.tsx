"use client";

import { SendIcon } from "lucide-react";
import * as React from "react";
import { Bubble, BubbleContent } from "@/components/ui/bubble";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from "@/components/ui/input-group";
import {
  Message,
  MessageContent,
  MessageHeader,
} from "@/components/ui/message";
import {
  MessageScroller,
  MessageScrollerButton,
  MessageScrollerContent,
  MessageScrollerItem,
  MessageScrollerProvider,
  MessageScrollerViewport,
} from "@/components/ui/message-scroller";

const initialMessages = [
  { id: "1", from: "Rocky", text: "Hello, friend. You fix ship?" },
  { id: "2", from: "me", text: "Almost. One more part." },
  { id: "3", from: "Rocky", text: "Amaze. Rocky waits." },
];

export function MessageScrollerBasicDemo() {
  const [messages, setMessages] = React.useState(initialMessages);
  const [draft, setDraft] = React.useState("");

  function send(event: React.FormEvent) {
    event.preventDefault();
    if (!draft.trim()) {
      return;
    }
    setMessages((list) => [
      ...list,
      { id: crypto.randomUUID(), from: "me", text: draft },
    ]);
    setDraft("");
  }

  return (
    <MessageScrollerProvider>
      <div className="flex h-96 w-full max-w-sm flex-col gap-2">
        <MessageScroller className="min-h-0 flex-1">
          <MessageScrollerViewport>
            <MessageScrollerContent className="p-4">
              {messages.map((message) => {
                const mine = message.from === "me";
                return (
                  <MessageScrollerItem
                    key={message.id}
                    messageId={message.id}
                    scrollAnchor={mine}
                  >
                    <Message align={mine ? "end" : "start"}>
                      <MessageContent>
                        {mine ? null : (
                          <MessageHeader>{message.from}</MessageHeader>
                        )}
                        <Bubble variant={mine ? "muted" : "tinted"}>
                          <BubbleContent>{message.text}</BubbleContent>
                        </Bubble>
                      </MessageContent>
                    </Message>
                  </MessageScrollerItem>
                );
              })}
            </MessageScrollerContent>
          </MessageScrollerViewport>
          <MessageScrollerButton />
        </MessageScroller>
        <form onSubmit={send}>
          <InputGroup>
            <InputGroupInput
              aria-label="Message"
              onChange={(event) => setDraft(event.target.value)}
              placeholder="Say something..."
              value={draft}
            />
            <InputGroupAddon align="inline-end">
              <InputGroupButton
                aria-label="Send"
                size="icon-sm"
                type="submit"
                variant="default"
              >
                <SendIcon />
              </InputGroupButton>
            </InputGroupAddon>
          </InputGroup>
        </form>
      </div>
    </MessageScrollerProvider>
  );
}
