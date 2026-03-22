"use client";

import React, { memo, useState, useEffect, useRef } from "react";

import { Loader2, Pencil, RotateCcw } from "lucide-react";

import { Button } from "@/components/ui/button";
import type { WritingFile } from "../types/coding-agent.type";

// ─── Streaming Text ─── //

const StreamingCode = memo(({ text }: { text: string }) => {
  const [displayed, setDisplayed] = useState("");
  const indexRef = useRef(0);
  const prevTextRef = useRef("");

  useEffect(() => {
    // Reset on new text
    if (text !== prevTextRef.current) {
      prevTextRef.current = text;
      indexRef.current = 0;
      setDisplayed("");
    }

    const interval = setInterval(() => {
      indexRef.current += 1;
      if (indexRef.current >= text.length) {
        setDisplayed(text);
        clearInterval(interval);
      } else {
        setDisplayed(text.slice(0, indexRef.current));
      }
    }, 25);

    return () => clearInterval(interval);
  }, [text]);

  return (
    <pre className="text-[12px] leading-relaxed text-muted-foreground">
      <code>
        {displayed}
        <span className="inline-block h-3.5 w-px animate-pulse bg-muted-foreground/40" />
      </code>
    </pre>
  );
});
StreamingCode.displayName = "StreamingCode";

// ─── CodeWritingCard ─── //

interface CodeWritingCardProps {
  writingFiles: WritingFile[];
  fileCount?: number;
  title?: string;
  version?: number;
}

const CARD_WIDTH = "max-w-[360px]";

const CodeWritingCard = memo(
  ({ writingFiles, fileCount, title = "화면 만들기 완료", version = 1 }: CodeWritingCardProps) => {
    const total = fileCount ?? writingFiles.length;
    const doneCount = writingFiles.filter((f) => f.done).length;
    const allDone = doneCount >= total && total > 0;

    const currentFile =
      writingFiles.findLast((f) => !f.done) ??
      writingFiles[writingFiles.length - 1];

    if (!currentFile) return null;

    return (
      <div className={`${CARD_WIDTH} overflow-hidden rounded-xl border border-border/60 bg-background`}>
        {allDone ? (
          /* ─── Completed ─── */
          <div className="flex items-center gap-3 px-4 py-3">
            <div className="h-8 w-0.5 shrink-0 rounded-full bg-primary" />
            <div className="flex min-w-0 flex-1 flex-col">
              <span className="text-[13px] font-medium text-foreground">
                {title}
              </span>
              <span className="text-[12px] text-muted-foreground">
                Version {version}
              </span>
            </div>
            <Button
              type="button"
              variant="ghost"
              size="icon-sm"
              aria-label="되돌리기"
              className="size-7 shrink-0"
            >
              <RotateCcw className="size-3.5" />
            </Button>
          </div>
        ) : (
          /* ─── In progress ─── */
          <>
            <div className="flex items-center gap-1.5 px-3.5 py-2.5 text-xs text-muted-foreground">
              <Loader2 className="size-3.5 shrink-0 animate-spin" />
              <Pencil className="size-3 shrink-0" />
              <span className="font-medium">작성 중</span>
              <span
                key={currentFile.path}
                className="animate-fade-in truncate text-foreground"
              >
                {currentFile.path}
              </span>
            </div>
            <div className="h-[72px] border-t border-border/40 px-3.5 py-2.5">
              <StreamingCode text={currentFile.preview} />
            </div>
          </>
        )}
      </div>
    );
  },
);
CodeWritingCard.displayName = "CodeWritingCard";

export default CodeWritingCard;
