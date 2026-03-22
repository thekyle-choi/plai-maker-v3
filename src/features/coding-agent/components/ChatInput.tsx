"use client";

import React, { memo, useCallback, useEffect, useRef } from "react";

import { ArrowUp } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";

interface ChatInputProps {
  value: string;
  onChange: (value: string) => void;
  onSubmit: (text: string) => void;
  disabled?: boolean;
}

const ChatInput = memo(
  ({ value, onChange, onSubmit, disabled = false }: ChatInputProps) => {
    const textareaRef = useRef<HTMLTextAreaElement>(null);

    useEffect(() => {
      const textarea = textareaRef.current;
      if (textarea) {
        textarea.style.height = "auto";
        const maxHeight = 120;
        const newHeight = Math.min(textarea.scrollHeight, maxHeight);
        textarea.style.height = `${newHeight}px`;
      }
    }, [value]);

    const handleSubmit = useCallback(() => {
      const trimmed = value.trim();
      if (!trimmed || disabled) return;
      onChange("");
      onSubmit(trimmed);
    }, [value, disabled, onChange, onSubmit]);

    const handleKeyDown = useCallback(
      (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
        if (
          e.key === "Enter" &&
          !e.shiftKey &&
          !e.nativeEvent.isComposing
        ) {
          e.preventDefault();
          handleSubmit();
        }
      },
      [handleSubmit],
    );

    return (
      <div className="shrink-0 bg-background px-4 py-3">
        <div className="relative flex flex-col rounded-2xl border bg-background px-4 py-3 shadow-sm">
          <Textarea
            ref={textareaRef}
            value={value}
            onChange={(e) => onChange(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="만들고 싶은 화면을 설명해주세요..."
            className="min-h-6 max-h-30 w-full resize-none border-0 border-none bg-transparent p-0 text-[15px] leading-6 shadow-none focus-visible:border-none focus-visible:ring-0 placeholder:text-muted-foreground/40"
            disabled={disabled}
            rows={1}
          />

          <div className="mt-2 flex items-center justify-between">
            <div />
            <Button
              type="button"
              size="icon"
              disabled={!value.trim() || disabled}
              onClick={handleSubmit}
              aria-label="전송"
              className="size-8 rounded-full bg-foreground text-background hover:bg-foreground/90"
            >
              <ArrowUp className="size-[18px]" />
            </Button>
          </div>
        </div>
      </div>
    );
  },
);
ChatInput.displayName = "ChatInput";

export default ChatInput;
