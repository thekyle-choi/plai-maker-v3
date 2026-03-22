"use client";

import React, { memo, useState, useEffect } from "react";

import { motion, AnimatePresence } from "motion/react";
import { Code2 } from "lucide-react";

// ─── Constants ─── //

const STATUS_MESSAGES = [
  "요청을 분석하고 있어요",
  "레이아웃을 구성하고 있어요",
  "HTML 구조를 작성하고 있어요",
  "스타일을 입히고 있어요",
  "컴포넌트를 조립하고 있어요",
  "마무리하고 있어요",
];

const CODE_LINES = [
  { width: "55%", indent: 0, accent: false },
  { width: "75%", indent: 1, accent: true },
  { width: "40%", indent: 2, accent: false },
  { width: "65%", indent: 2, accent: false },
  { width: "50%", indent: 1, accent: true },
  { width: "85%", indent: 0, accent: false },
  { width: "35%", indent: 1, accent: false },
  { width: "70%", indent: 2, accent: true },
];

// ─── Sub Components ─── //

const CodeLine = memo(
  ({ width, indent, accent, cycle }: {
    width: string;
    indent: number;
    accent: boolean;
    cycle: number;
  }) => (
    <motion.div
      key={cycle}
      initial={{ opacity: 0, width: 0 }}
      animate={{ opacity: 1, width }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
      style={{ marginLeft: `${indent * 16}px` }}
      className={`h-[7px] rounded-full ${accent ? "bg-primary/20" : "bg-muted-foreground/10"}`}
    />
  ),
);
CodeLine.displayName = "CodeLine";

// ─── Main Component ─── //

const GeneratingPreview = memo(() => {
  const [statusIndex, setStatusIndex] = useState(0);
  const [visibleLines, setVisibleLines] = useState(0);
  const [cycle, setCycle] = useState(0);

  // Rotate status messages
  useEffect(() => {
    const timer = setInterval(() => {
      setStatusIndex((prev) => (prev + 1) % STATUS_MESSAGES.length);
    }, 2200);
    return () => clearInterval(timer);
  }, []);

  // Reveal code lines progressively, then reset
  useEffect(() => {
    const timer = setInterval(() => {
      setVisibleLines((prev) => {
        if (prev >= CODE_LINES.length) {
          setCycle((c) => c + 1);
          return 0;
        }
        return prev + 1;
      });
    }, 500);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="flex h-full flex-col items-center justify-center">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="flex w-full max-w-[420px] flex-col items-center gap-10"
      >
        {/* ── Code Block ── */}
        <div className="w-full overflow-hidden rounded-xl border border-dashed border-border bg-background shadow-sm">
          {/* Header bar */}
          <div className="flex h-8 items-center gap-2 border-b border-dashed border-border px-3.5">
            <div className="flex gap-1.5">
              <div className="size-[7px] rounded-full bg-muted-foreground/15" />
              <div className="size-[7px] rounded-full bg-muted-foreground/15" />
              <div className="size-[7px] rounded-full bg-muted-foreground/15" />
            </div>
            <div className="flex-1" />
            <motion.div
              animate={{ opacity: [0.3, 0.7, 0.3] }}
              transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
            >
              <Code2 className="size-3 text-muted-foreground/40" />
            </motion.div>
          </div>

          {/* Code lines */}
          <div className="flex min-h-[200px] flex-col gap-[9px] px-5 py-4">
            <AnimatePresence mode="popLayout">
              {CODE_LINES.slice(0, visibleLines).map((line, i) => (
                <CodeLine
                  key={`${cycle}-${i}`}
                  width={line.width}
                  indent={line.indent}
                  accent={line.accent}
                  cycle={cycle}
                />
              ))}
            </AnimatePresence>

            {/* Blinking cursor */}
            <motion.div
              animate={{ opacity: [1, 0] }}
              transition={{ duration: 0.8, repeat: Infinity, repeatType: "reverse" }}
              style={{
                marginLeft: `${(CODE_LINES[visibleLines % CODE_LINES.length]?.indent ?? 0) * 16}px`,
              }}
              className="h-[13px] w-[1.5px] rounded-full bg-primary"
            />
          </div>
        </div>

        {/* ── Status ── */}
        <div className="flex flex-col items-center gap-3">
          <div className="relative h-5 w-56 overflow-hidden text-center">
            <AnimatePresence mode="wait">
              <motion.p
                key={statusIndex}
                initial={{ opacity: 0, y: 6, filter: "blur(4px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                exit={{ opacity: 0, y: -6, filter: "blur(4px)" }}
                transition={{ duration: 0.35, ease: "easeOut" }}
                className="absolute inset-x-0 text-[13px] font-medium text-muted-foreground"
              >
                {STATUS_MESSAGES[statusIndex]}
              </motion.p>
            </AnimatePresence>
          </div>

        </div>
      </motion.div>
    </div>
  );
});
GeneratingPreview.displayName = "GeneratingPreview";

export default GeneratingPreview;
