"use client";

import React, { memo, useCallback, useMemo } from "react";

import { FileText } from "lucide-react";

import type { Survey, SurveyAnswers } from "../types/survey";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import SurveyQuestion from "./SurveyQuestion";

interface SurveyFormProps {
  survey: Survey;
  answers: SurveyAnswers;
  onAnswerChange: (questionId: string, value: string | string[]) => void;
  onSubmit: () => void;
  submitting: boolean;
}

const SurveyForm = memo(
  ({
    survey,
    answers,
    onAnswerChange,
    onSubmit,
    submitting,
  }: SurveyFormProps) => {
    const isValid = useMemo(() => {
      return survey.questions.every((q) => {
        if (!q.required) return true;
        const answer = answers[q.id];
        if (!answer) return false;
        if (Array.isArray(answer)) return answer.length > 0;
        return answer.trim().length > 0;
      });
    }, [survey.questions, answers]);

    const handleSubmit = useCallback(
      (e: React.FormEvent) => {
        e.preventDefault();
        if (isValid && !submitting) {
          onSubmit();
        }
      },
      [isValid, submitting, onSubmit],
    );

    return (
      <form onSubmit={handleSubmit} className="h-full overflow-y-auto">
        <div className="mx-auto max-w-2xl px-8 py-10">
          {/* Header */}
          <div className="mb-8">
            <div className="flex items-start gap-3">
              <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-primary/10">
                <FileText className="size-5 text-primary" />
              </div>
              <div>
                <h2 className="text-lg font-semibold text-foreground">
                  맞춤 설문
                </h2>
                <p className="mt-1 text-sm text-muted-foreground">
                  아이디어에 맞는 기획서를 생성하기 위해 몇 가지 질문에
                  답변해주세요.
                </p>
                <Badge variant="secondary" className="mt-2">
                  {survey.idea}
                </Badge>
              </div>
            </div>
          </div>

          {/* Questions */}
          {survey.questions.map((question, idx) => (
            <div key={question.id}>
              {idx > 0 && <Separator className="my-8" />}
              <SurveyQuestion
                question={question}
                value={answers[question.id] ?? (question.type === "multiselect" ? [] : "")}
                onChange={(value) => onAnswerChange(question.id, value)}
              />
            </div>
          ))}

          {/* Submit Button - inline at end of form */}
          <div className="mt-10">
            <Button
              type="submit"
              disabled={!isValid || submitting}
              className="w-full"
            >
              {submitting ? "기획서 생성 중..." : "다음 단계로"}
            </Button>
          </div>
        </div>
      </form>
    );
  },
);
SurveyForm.displayName = "SurveyForm";

export default SurveyForm;
