"use client";

import React, { memo } from "react";

import { Code2 } from "lucide-react";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  Conversation,
  ConversationContent,
  ConversationScrollButton,
} from "@/components/ai-elements/conversation";
import {
  Message,
  MessageContent,
} from "@/components/ai-elements/message";
import type { ChatMessage } from "../types/coding-agent.type";
import ChatInput from "./ChatInput";

interface ChatPanelProps {
  messages: ChatMessage[];
  inputValue: string;
  onInputChange: (value: string) => void;
  onSubmit: (text: string) => void;
  isGenerating: boolean;
}

const TypingIndicator = memo(() => (
  <Message from="assistant">
    <div className="flex items-start gap-2.5">
      <Avatar className="size-7 border border-primary/20">
        <AvatarFallback className="bg-primary/10">
          <Code2 className="size-3.5 text-primary" />
        </AvatarFallback>
      </Avatar>
      <div className="rounded-xl rounded-bl-none border border-border bg-muted/30 px-4 py-3">
        <div className="flex items-center gap-1.5">
          <span className="size-1.5 animate-bounce rounded-full bg-muted-foreground/40 [animation-delay:0ms]" />
          <span className="size-1.5 animate-bounce rounded-full bg-muted-foreground/40 [animation-delay:150ms]" />
          <span className="size-1.5 animate-bounce rounded-full bg-muted-foreground/40 [animation-delay:300ms]" />
        </div>
      </div>
    </div>
  </Message>
));
TypingIndicator.displayName = "TypingIndicator";

const AssistantMessage = memo(({ content }: { content: string }) => (
  <Message from="assistant">
    <div className="flex items-start gap-2.5">
      <Avatar className="size-7 border border-primary/20">
        <AvatarFallback className="bg-primary/10">
          <Code2 className="size-3.5 text-primary" />
        </AvatarFallback>
      </Avatar>
      <MessageContent>{content}</MessageContent>
    </div>
  </Message>
));
AssistantMessage.displayName = "AssistantMessage";

const ChatPanel = memo(
  ({
    messages,
    inputValue,
    onInputChange,
    onSubmit,
    isGenerating,
  }: ChatPanelProps) => {
    const hasMessages = messages.length > 0;

    return (
      <div className="flex h-full flex-col">
        {hasMessages ? (
          <Conversation>
            <ConversationContent className="gap-6 px-6 py-6">
              {messages.map((message) =>
                message.role === "user" ? (
                  <Message key={message.id} from="user">
                    <MessageContent>{message.content}</MessageContent>
                  </Message>
                ) : (
                  <AssistantMessage
                    key={message.id}
                    content={message.content}
                  />
                ),
              )}
              {isGenerating && <TypingIndicator />}
            </ConversationContent>
            <ConversationScrollButton />
          </Conversation>
        ) : (
          <div className="flex flex-1 items-end px-6 pb-4">
            <p className="text-sm leading-relaxed text-foreground">
              만들고 싶은 화면을 설명해주세요.
              <br />
              코드를 생성하고 미리보기를 보여드릴게요.
            </p>
          </div>
        )}

        <ChatInput
          value={inputValue}
          onChange={onInputChange}
          onSubmit={onSubmit}
          disabled={isGenerating}
        />
      </div>
    );
  },
);
ChatPanel.displayName = "ChatPanel";

export default ChatPanel;
