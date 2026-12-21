import { MessageActionsDemo } from "@/components/docs/examples/message-actions-demo";
import { MessageAttachmentDemo } from "@/components/docs/examples/message-attachment-demo";
import { MessageAvatarDemo } from "@/components/docs/examples/message-avatar-demo";
import { MessageGroupDemo } from "@/components/docs/examples/message-group-demo";
import { MessageHeaderFooterDemo } from "@/components/docs/examples/message-header-footer-demo";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Bubble, BubbleContent } from "@/components/ui/bubble";
import {
  Message,
  MessageAvatar,
  MessageContent,
  MessageHeader,
} from "@/components/ui/message";
import type { DocVariant } from "@/content/docs/registry";

export const title = "Message";
export const description = "Displays a chat message with avatar and content.";

export const variants: DocVariant[] = [
  {
    code: `import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Bubble, BubbleContent } from "@/components/ui/bubble";
import {
  Message,
  MessageAvatar,
  MessageContent,
  MessageHeader,
} from "@/components/ui/message";

export function MessageDemo() {
  return (
    <div className="flex w-full max-w-md flex-col gap-6">
      <Message>
        <MessageAvatar>
          <Avatar size="sm">
            <AvatarFallback>AI</AvatarFallback>
          </Avatar>
        </MessageAvatar>
        <MessageContent>
          <MessageHeader>Assistant</MessageHeader>
          <Bubble variant="secondary">
            <BubbleContent>
              Here's a summary of the pull request you asked for.
            </BubbleContent>
          </Bubble>
        </MessageContent>
      </Message>
      <Message align="end">
        <MessageAvatar>
          <Avatar size="sm">
            <AvatarFallback>CN</AvatarFallback>
          </Avatar>
        </MessageAvatar>
        <MessageContent>
          <MessageHeader>You</MessageHeader>
          <Bubble>
            <BubbleContent>Thanks, that looks great!</BubbleContent>
          </Bubble>
        </MessageContent>
      </Message>
    </div>
  );
}`,
    description:
      "Set align to end to flip a message to the opposite side of the conversation.",
    id: "default",
    preview: (
      <div className="flex w-full max-w-md flex-col gap-6">
        <Message>
          <MessageAvatar>
            <Avatar size="sm">
              <AvatarFallback>AI</AvatarFallback>
            </Avatar>
          </MessageAvatar>
          <MessageContent>
            <MessageHeader>Assistant</MessageHeader>
            <Bubble variant="secondary">
              <BubbleContent>
                Here's a summary of the pull request you asked for.
              </BubbleContent>
            </Bubble>
          </MessageContent>
        </Message>
        <Message align="end">
          <MessageAvatar>
            <Avatar size="sm">
              <AvatarFallback>CN</AvatarFallback>
            </Avatar>
          </MessageAvatar>
          <MessageContent>
            <MessageHeader>You</MessageHeader>
            <Bubble>
              <BubbleContent>Thanks, that looks great!</BubbleContent>
            </Bubble>
          </MessageContent>
        </Message>
      </div>
    ),
    title: "Default",
  },
  {
    description:
      'Use MessageAvatar to render an avatar next to the message. Set align="end" on the message to align the avatar to the end of the message.',
    id: "avatar",
    preview: <MessageAvatarDemo />,
    source: "message-avatar-demo",
    title: "Avatar",
  },
  {
    description:
      "Use MessageGroup to stack consecutive messages from the same sender. Render an empty MessageAvatar on the earlier messages to keep them aligned with the avatar on the last one.",
    id: "group",
    preview: <MessageGroupDemo />,
    source: "message-group-demo",
    title: "Group",
  },
  {
    description:
      "Use MessageHeader for a sender name and MessageFooter for metadata such as a delivery or read status.",
    id: "header-footer",
    preview: <MessageHeaderFooterDemo />,
    source: "message-header-footer-demo",
    title: "Header and Footer",
  },
  {
    description:
      "Place message-level actions in MessageFooter, such as copy, retry, or feedback buttons.",
    id: "actions",
    preview: <MessageActionsDemo />,
    source: "message-actions-demo",
    title: "Actions",
  },
  {
    description: 'styleName="base-rhea"',
    id: "attachment",
    preview: <MessageAttachmentDemo />,
    source: "message-attachment-demo",
    title: "Attachment",
  },
];
