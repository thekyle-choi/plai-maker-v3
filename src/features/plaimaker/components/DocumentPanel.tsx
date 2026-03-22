"use client";

import React, { memo } from "react";

import { FileText, Loader2 } from "lucide-react";

import type { FlowData } from "@/types/flow";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";

type DocumentStatus = "idle" | "generating" | "complete" | "error";

interface DocumentPanelProps {
  status: DocumentStatus;
  flowData?: FlowData | null;
  onSave: () => void;
  onRetry?: () => void;
}

const IdleState = memo(() => {
  return (
    <div className="flex h-full flex-col items-center justify-center px-8">
      <div className="flex size-16 items-center justify-center rounded-2xl bg-muted">
        <FileText className="size-8 text-muted-foreground/40" />
      </div>
      <h3 className="mt-5 text-base font-semibold text-foreground">
        기획서가 준비되고 있어요
      </h3>
      <p className="mt-2 text-center text-sm leading-relaxed text-muted-foreground">
        설문을 작성하면
        <br />
        AI가 맞춤 기획서를 자동으로 생성해요
      </p>

      {/* Skeleton Preview */}
      <div className="mt-8 w-full max-w-xs space-y-4 rounded-xl border border-border bg-background p-6">
        <Skeleton className="h-4 w-3/4" />
        <Skeleton className="h-3 w-full" />
        <Skeleton className="h-3 w-5/6" />
        <div className="pt-2" />
        <Skeleton className="h-4 w-1/2" />
        <Skeleton className="h-3 w-full" />
        <Skeleton className="h-3 w-2/3" />
      </div>
    </div>
  );
});
IdleState.displayName = "IdleState";

const GeneratingState = memo(() => {
  return (
    <div className="flex h-full flex-col items-center justify-center px-8">
      <Loader2 className="size-10 animate-spin text-primary" />
      <h3 className="mt-5 text-base font-semibold text-foreground">
        기획서를 생성하고 있어요
      </h3>
      <p className="mt-2 text-center text-sm text-muted-foreground">
        설문 답변을 분석하고 있어요...
      </p>
    </div>
  );
});
GeneratingState.displayName = "GeneratingState";

const CompleteState = memo(
  ({ flowData, onSave }: { flowData: FlowData; onSave: () => void }) => {
    return (
      <div className="flex h-full flex-col">
        {/* Scrollable Preview */}
        <div className="flex-1 overflow-y-auto px-8 py-8">
          <h3 className="text-lg font-semibold text-foreground">
            기획서 미리보기
          </h3>
          <p className="mt-1 text-sm text-muted-foreground">
            {flowData.description}
          </p>

          <div className="mt-6 space-y-5">
            {flowData.sections.map((section) => (
              <div
                key={section.id}
                className="rounded-xl border border-border bg-background p-4"
              >
                <h4 className="mb-3 text-sm font-semibold text-foreground">
                  {section.name}
                </h4>
                <div className="flex flex-wrap gap-2">
                  {section.steps.map((step) => (
                    <Badge
                      key={step.id}
                      variant={
                        step.type === "start" || step.type === "end"
                          ? "default"
                          : step.type === "decision"
                            ? "outline"
                            : "secondary"
                      }
                      className="text-xs"
                    >
                      {step.label}
                    </Badge>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Sticky Save Button */}
        <div className="shrink-0 border-t border-border bg-background px-8 py-4">
          <Button onClick={onSave} className="w-full"  >
            프로젝트로 저장하기
          </Button>
        </div>
      </div>
    );
  },
);
CompleteState.displayName = "CompleteState";

const ErrorState = memo(({ onRetry }: { onRetry?: () => void }) => {
  return (
    <div className="flex h-full flex-col items-center justify-center px-8">
      <div className="flex size-16 items-center justify-center rounded-2xl bg-destructive/10">
        <FileText className="size-8 text-destructive" />
      </div>
      <h3 className="mt-5 text-base font-semibold text-foreground">
        기획서 생성에 실패했어요
      </h3>
      <p className="mt-2 text-center text-sm text-muted-foreground">
        다시 시도해주세요.
      </p>
      {onRetry && (
        <Button onClick={onRetry} variant="outline" className="mt-4">
          다시 시도
        </Button>
      )}
    </div>
  );
});
ErrorState.displayName = "ErrorState";

const DocumentPanel = memo(
  ({ status, flowData, onSave, onRetry }: DocumentPanelProps) => {
    return (
      <div className="h-full bg-muted/20">
        {status === "idle" && <IdleState />}
        {status === "generating" && <GeneratingState />}
        {status === "complete" && flowData && (
          <CompleteState flowData={flowData} onSave={onSave} />
        )}
        {status === "error" && <ErrorState onRetry={onRetry} />}
      </div>
    );
  },
);
DocumentPanel.displayName = "DocumentPanel";

export default DocumentPanel;
