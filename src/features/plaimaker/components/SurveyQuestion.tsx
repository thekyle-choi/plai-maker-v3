"use client";

import React, { memo, useState, useCallback } from "react";

import { Check } from "lucide-react";

import type { SurveyQuestion as SurveyQuestionType } from "../types/survey";
import { cn } from "@/lib/utils";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";

interface SurveyQuestionProps {
  question: SurveyQuestionType;
  value: string | string[];
  onChange: (value: string | string[]) => void;
}

const SingleSelectQuestion = memo(
  ({
    question,
    value,
    onChange,
  }: {
    question: SurveyQuestionType;
    value: string;
    onChange: (value: string) => void;
  }) => {
    return (
      <div className="space-y-2">
        {question.options?.map((option) => {
          const selected = value === option;
          return (
            <button
              key={option}
              type="button"
              onClick={() => onChange(option)}
              className={cn(
                "flex w-full items-center gap-3 rounded-lg border px-4 py-3 text-left text-sm transition-colors",
                selected
                  ? "border-primary bg-primary/5 text-foreground"
                  : "border-border bg-background text-foreground hover:border-primary/40 hover:bg-muted/50",
              )}
            >
              <span
                className={cn(
                  "flex size-4 shrink-0 items-center justify-center rounded-full border-2 transition-colors",
                  selected ? "border-primary" : "border-muted-foreground/30",
                )}
              >
                {selected && (
                  <span className="size-2 rounded-full bg-primary" />
                )}
              </span>
              {option}
            </button>
          );
        })}
      </div>
    );
  },
);
SingleSelectQuestion.displayName = "SingleSelectQuestion";

const MultiselectQuestion = memo(
  ({
    question,
    value,
    onChange,
  }: {
    question: SurveyQuestionType;
    value: string[];
    onChange: (value: string[]) => void;
  }) => {
    const [customEnabled, setCustomEnabled] = useState(false);
    const [customText, setCustomText] = useState("");

    const handleToggle = useCallback(
      (option: string) => {
        const next = value.includes(option)
          ? value.filter((v) => v !== option)
          : [...value, option];
        onChange(next);
      },
      [value, onChange],
    );

    const handleCustomToggle = useCallback(() => {
      const next = !customEnabled;
      setCustomEnabled(next);
      if (!next) {
        const filtered = value.filter((v) => !v.startsWith("__custom:"));
        onChange(filtered);
        setCustomText("");
      }
    }, [customEnabled, value, onChange]);

    const handleCustomTextChange = useCallback(
      (text: string) => {
        setCustomText(text);
        const filtered = value.filter((v) => !v.startsWith("__custom:"));
        if (text.trim()) {
          onChange([...filtered, `__custom:${text.trim()}`]);
        } else {
          onChange(filtered);
        }
      },
      [value, onChange],
    );

    return (
      <div className="space-y-2">
        {question.options?.map((option) => {
          const checked = value.includes(option);
          return (
            <button
              key={option}
              type="button"
              onClick={() => handleToggle(option)}
              className={cn(
                "flex w-full items-center gap-3 rounded-lg border px-4 py-3 text-left text-sm transition-colors",
                checked
                  ? "border-primary bg-primary/5 text-foreground"
                  : "border-border bg-background text-foreground hover:border-primary/40 hover:bg-muted/50",
              )}
            >
              <span
                className={cn(
                  "flex size-4 shrink-0 items-center justify-center rounded transition-colors",
                  checked
                    ? "bg-primary text-primary-foreground"
                    : "border-2 border-muted-foreground/30",
                )}
              >
                {checked && <Check className="size-3" />}
              </span>
              {option}
            </button>
          );
        })}
        {question.allowCustom && (
          <div className="space-y-2">
            <button
              type="button"
              onClick={handleCustomToggle}
              className={cn(
                "flex w-full items-center gap-3 rounded-lg border px-4 py-3 text-left text-sm transition-colors",
                customEnabled
                  ? "border-primary bg-primary/5 text-foreground"
                  : "border-border bg-background text-foreground hover:border-primary/40 hover:bg-muted/50",
              )}
            >
              <span
                className={cn(
                  "flex size-4 shrink-0 items-center justify-center rounded transition-colors",
                  customEnabled
                    ? "bg-primary text-primary-foreground"
                    : "border-2 border-muted-foreground/30",
                )}
              >
                {customEnabled && <Check className="size-3" />}
              </span>
              직접 입력
            </button>
            {customEnabled && (
              <Input
                value={customText}
                onChange={(e) => handleCustomTextChange(e.target.value)}
                placeholder="내용을 입력해주세요"
                className="ml-7 h-9 w-[calc(100%-1.75rem)] text-sm"
                autoFocus
              />
            )}
          </div>
        )}
      </div>
    );
  },
);
MultiselectQuestion.displayName = "MultiselectQuestion";

const TextQuestion = memo(
  ({
    value,
    onChange,
  }: {
    value: string;
    onChange: (value: string) => void;
  }) => {
    return (
      <Textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="자유롭게 작성해주세요..."
        rows={3}
        className="resize-none"
      />
    );
  },
);
TextQuestion.displayName = "TextQuestion";

const SurveyQuestion = memo(
  ({ question, value, onChange }: SurveyQuestionProps) => {
    return (
      <div className="space-y-4">
        <div>
          <h3 className="text-base font-semibold text-foreground">
            {question.order}. {question.title}
            {question.required && (
              <span className="ml-1 text-primary">*</span>
            )}
          </h3>
          <p className="mt-1 text-sm text-muted-foreground">
            {question.description}
          </p>
        </div>

        {question.type === "select" && (
          <SingleSelectQuestion
            question={question}
            value={value as string}
            onChange={(v) => onChange(v)}
          />
        )}

        {question.type === "multiselect" && (
          <MultiselectQuestion
            question={question}
            value={Array.isArray(value) ? value : []}
            onChange={onChange}
          />
        )}

        {question.type === "text" && (
          <TextQuestion
            value={typeof value === "string" ? value : ""}
            onChange={(v) => onChange(v)}
          />
        )}
      </div>
    );
  },
);
SurveyQuestion.displayName = "SurveyQuestion";

export default SurveyQuestion;
