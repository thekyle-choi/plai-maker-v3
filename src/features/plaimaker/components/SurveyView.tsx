"use client";

import React, { memo, useState, useCallback } from "react";

import {
  ChevronRight,
  FileText,
  Loader2,
  GitBranch,
  ClipboardList,
  Check,
  X,
  Plus,
} from "lucide-react";

import type { Survey, SurveyAnswers, PlanDocument, PlanFeature } from "../types/survey";
import type { FlowData } from "@/types/flow";
import { useProjectStore } from "@/lib/store";
import {
  generatePlanDocument,
  generateFlowDataFromPlan,
} from "../lib/generate-flowdata";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import SurveyForm from "./SurveyForm";

// ─── Steps ─── //

const STEPS = [
  { id: "survey", label: "맞춤 설문", icon: ClipboardList },
  { id: "document", label: "기획서", icon: FileText },
  { id: "flowchart", label: "유저 시나리오", icon: GitBranch },
] as const;

// ─── Breadcrumb ─── //

const StepBreadcrumb = memo(
  ({
    currentStep,
    completedSteps,
  }: {
    currentStep: number;
    completedSteps: number[];
  }) => {
    return (
      <div className="flex items-center gap-1.5">
        {STEPS.map((step, idx) => {
          const isCurrent = idx === currentStep;
          const isCompleted = completedSteps.includes(idx);
          const isPast = idx < currentStep;

          return (
            <React.Fragment key={step.id}>
              {idx > 0 && (
                <ChevronRight
                  className={cn(
                    "size-3.5 shrink-0",
                    isPast || isCurrent
                      ? "text-muted-foreground"
                      : "text-muted-foreground/30",
                  )}
                />
              )}
              <div
                className={cn(
                  "flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium transition-colors",
                  isCurrent && "bg-primary/10 text-primary",
                  isCompleted && !isCurrent && "text-muted-foreground",
                  !isCurrent && !isCompleted && "text-muted-foreground/40",
                )}
              >
                {isCompleted && !isCurrent ? (
                  <Check className="size-3" />
                ) : (
                  <step.icon className="size-3" />
                )}
                <span className="hidden sm:inline">{step.label}</span>
              </div>
            </React.Fragment>
          );
        })}
      </div>
    );
  },
);
StepBreadcrumb.displayName = "StepBreadcrumb";

// ─── Step 2: Editable Plan Document ─── //

function generateFeatureId(): string {
  return `feat_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
}

const DocumentStep = memo(
  ({
    plan,
    generating,
    onPlanChange,
    onNext,
  }: {
    plan: PlanDocument | null;
    generating: boolean;
    onPlanChange: (plan: PlanDocument) => void;
    onNext: () => void;
  }) => {
    const [newFeatureName, setNewFeatureName] = useState("");

    const updateField = useCallback(
      <K extends keyof PlanDocument>(key: K, value: PlanDocument[K]) => {
        if (!plan) return;
        onPlanChange({ ...plan, [key]: value });
      },
      [plan, onPlanChange],
    );

    const updateFeature = useCallback(
      (id: string, field: keyof PlanFeature, value: string) => {
        if (!plan) return;
        onPlanChange({
          ...plan,
          features: plan.features.map((f) =>
            f.id === id ? { ...f, [field]: value } : f,
          ),
        });
      },
      [plan, onPlanChange],
    );

    const deleteFeature = useCallback(
      (id: string) => {
        if (!plan) return;
        onPlanChange({
          ...plan,
          features: plan.features.filter((f) => f.id !== id),
        });
      },
      [plan, onPlanChange],
    );

    const addFeature = useCallback(() => {
      if (!plan || !newFeatureName.trim()) return;
      onPlanChange({
        ...plan,
        features: [
          ...plan.features,
          { id: generateFeatureId(), name: newFeatureName.trim(), description: "" },
        ],
      });
      setNewFeatureName("");
    }, [plan, newFeatureName, onPlanChange]);

    const handleAddFeatureKeyDown = useCallback(
      (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === "Enter") {
          e.preventDefault();
          addFeature();
        }
      },
      [addFeature],
    );

    if (generating) {
      return (
        <div className="flex h-full flex-col items-center justify-center">
          <Loader2 className="size-10 animate-spin text-primary" />
          <h3 className="mt-5 text-base font-semibold text-foreground">
            기획서를 생성하고 있어요
          </h3>
          <p className="mt-2 text-sm text-muted-foreground">
            설문 답변을 분석하고 있어요...
          </p>
        </div>
      );
    }

    if (!plan) return null;

    return (
      <div className="h-full overflow-y-auto bg-muted/30">
        <div className="mx-auto max-w-3xl px-6 py-10">
          {/* Paper */}
          <div className="rounded-xl border border-border bg-background shadow-sm">
            {/* Header */}
            <div className="border-b border-border px-10 pb-6 pt-10">
              <div className="mb-4 flex items-center gap-2">
                <FileText className="size-4 text-primary" />
                <span className="text-xs font-medium text-primary">
                  기획서
                </span>
              </div>
              <Input
                value={plan.title}
                onChange={(e) => updateField("title", e.target.value)}
                className="h-auto border-none bg-transparent p-0 text-2xl font-bold text-foreground shadow-none focus-visible:ring-0"
                placeholder="프로젝트 제목"
              />
              <Textarea
                value={plan.overview}
                onChange={(e) => updateField("overview", e.target.value)}
                className="mt-3 min-h-[48px] resize-none border-none bg-transparent p-0 text-sm leading-relaxed text-muted-foreground shadow-none focus-visible:ring-0"
                placeholder="프로젝트에 대한 전반적인 설명을 작성해주세요."
              />
            </div>

            {/* Body */}
            <div className="px-10 py-8">
              {/* Info Table */}
              <div className="mb-8 overflow-hidden rounded-lg border border-border">
                <table className="w-full text-sm">
                  <tbody>
                    <tr className="border-b border-border">
                      <td className="w-[140px] bg-muted/40 px-4 py-3 font-medium text-muted-foreground">
                        대상 사용자
                      </td>
                      <td className="px-4 py-3">
                        <Input
                          value={plan.targetUser}
                          onChange={(e) =>
                            updateField("targetUser", e.target.value)
                          }
                          className="h-auto border-none bg-transparent p-0 text-sm shadow-none focus-visible:ring-0"
                          placeholder="서비스의 주요 대상 사용자"
                        />
                      </td>
                    </tr>
                    {plan.dataSources.length > 0 && (
                      <tr>
                        <td className="w-[140px] bg-muted/40 px-4 py-3 font-medium text-muted-foreground">
                          데이터 소스
                        </td>
                        <td className="px-4 py-3">
                          <div className="flex flex-wrap gap-1.5">
                            {plan.dataSources.map((source) => (
                              <span
                                key={source}
                                className="rounded-md bg-muted px-2 py-0.5 text-xs text-foreground"
                              >
                                {source}
                              </span>
                            ))}
                          </div>
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>

              {/* 문제 정의 */}
              <section className="mb-8">
                <h3 className="mb-3 text-[13px] font-semibold text-foreground">
                  문제 정의
                </h3>
                <Textarea
                  value={plan.problemDefinition}
                  onChange={(e) =>
                    updateField("problemDefinition", e.target.value)
                  }
                  className="min-h-[80px] resize-none rounded-lg border-border bg-muted/20 px-4 py-3 text-sm leading-relaxed text-foreground shadow-none focus-visible:ring-1 focus-visible:ring-ring/30"
                  placeholder="이 서비스가 해결하고자 하는 핵심 문제를 정의해주세요."
                />
              </section>

              {/* 핵심 기능 */}
              <section className="mb-8">
                <div className="mb-3 flex items-center justify-between">
                  <h3 className="text-[13px] font-semibold text-foreground">
                    핵심 기능
                  </h3>
                  <span className="text-xs text-muted-foreground">
                    {plan.features.length}개
                  </span>
                </div>

                <div className="overflow-hidden rounded-lg border border-border">
                  {plan.features.map((feature, idx) => (
                    <div
                      key={feature.id}
                      className={cn(
                        "group flex items-start gap-3 px-4 py-3",
                        idx > 0 && "border-t border-border",
                      )}
                    >
                      <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded text-xs font-medium text-muted-foreground">
                        {idx + 1}.
                      </span>
                      <div className="min-w-0 flex-1">
                        <Input
                          value={feature.name}
                          onChange={(e) =>
                            updateFeature(feature.id, "name", e.target.value)
                          }
                          className="h-auto border-none bg-transparent p-0 text-sm font-medium text-foreground shadow-none focus-visible:ring-0"
                          placeholder="기능명"
                        />
                        <Input
                          value={feature.description}
                          onChange={(e) =>
                            updateFeature(
                              feature.id,
                              "description",
                              e.target.value,
                            )
                          }
                          className="mt-0.5 h-auto border-none bg-transparent p-0 text-xs text-muted-foreground shadow-none focus-visible:ring-0"
                          placeholder="설명 추가"
                        />
                      </div>
                      <button
                        type="button"
                        onClick={() => deleteFeature(feature.id)}
                        className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded text-muted-foreground/30 opacity-0 transition-all hover:text-destructive group-hover:opacity-100"
                        aria-label="기능 삭제"
                      >
                        <X className="size-3.5" />
                      </button>
                    </div>
                  ))}

                  {/* Add row */}
                  <div className="flex items-center gap-3 border-t border-dashed border-border px-4 py-2.5">
                    <Plus className="size-4 shrink-0 text-muted-foreground/40" />
                    <Input
                      value={newFeatureName}
                      onChange={(e) => setNewFeatureName(e.target.value)}
                      onKeyDown={handleAddFeatureKeyDown}
                      className="h-auto border-none bg-transparent p-0 text-sm text-muted-foreground shadow-none placeholder:text-muted-foreground/40 focus-visible:ring-0"
                      placeholder="새 기능을 입력하고 Enter"
                    />
                  </div>
                </div>
              </section>

              {/* 추가 사항 */}
              <section>
                <h3 className="mb-3 text-[13px] font-semibold text-foreground">
                  추가 사항
                </h3>
                <Textarea
                  value={plan.additionalNotes}
                  onChange={(e) =>
                    updateField("additionalNotes", e.target.value)
                  }
                  className="min-h-[60px] resize-none rounded-lg border-border bg-muted/20 px-4 py-3 text-sm leading-relaxed text-foreground shadow-none focus-visible:ring-1 focus-visible:ring-ring/30"
                  placeholder="보안, 성능, 연동 등 특별히 고려해야 할 사항"
                />
              </section>
            </div>
          </div>

          {/* Submit (outside paper) */}
          <div className="mt-6">
            <Button
              onClick={onNext}
              disabled={!plan.title.trim() || plan.features.length === 0}
              className="w-full"
            >
              다음 단계로
            </Button>
          </div>
        </div>
      </div>
    );
  },
);
DocumentStep.displayName = "DocumentStep";

// ─── Step 3: Flowchart ─── //

const FlowchartStep = memo(
  ({
    flowData,
    onSave,
  }: {
    flowData: FlowData;
    onSave: () => void;
  }) => {
    const [saving, setSaving] = useState(false);

    const handleSave = useCallback(() => {
      setSaving(true);
      setTimeout(() => onSave(), 500);
    }, [onSave]);

    return (
      <div className="h-full overflow-y-auto">
        <div className="mx-auto max-w-2xl px-8 py-10">
          <div className="mb-2">
            <h2 className="text-lg font-semibold text-foreground">
              유저 시나리오가 준비되었어요
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              모든 단계가 완료되었어요. 프로젝트로 저장하면 흐름도를 바로 확인할
              수 있어요.
            </p>
          </div>

          <div className="mt-6 rounded-xl border border-border bg-muted/30 p-6">
            <div className="mb-4 flex items-center gap-3">
              <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-primary/10">
                <GitBranch className="size-5 text-primary" />
              </div>
              <div>
                <h3 className="text-base font-semibold text-foreground">
                  {flowData.title}
                </h3>
                <p className="text-xs text-muted-foreground">
                  {flowData.sections.length}개 섹션 ·{" "}
                  {flowData.sections.reduce(
                    (acc, s) => acc + s.steps.length,
                    0,
                  )}
                  개 단계 · {flowData.connections.length}개 연결
                </p>
              </div>
            </div>

            <div className="space-y-3">
              {flowData.sections.map((section) => (
                <div key={section.id} className="flex items-start gap-2">
                  <span className="mt-0.5 shrink-0 text-xs font-medium text-muted-foreground">
                    {section.name}
                  </span>
                  <div className="flex flex-wrap items-center gap-1">
                    {section.steps.map((step, idx) => (
                      <React.Fragment key={step.id}>
                        {idx > 0 && (
                          <ChevronRight className="size-3 text-muted-foreground/40" />
                        )}
                        <span className="rounded bg-background px-2 py-0.5 text-xs text-foreground">
                          {step.label}
                        </span>
                      </React.Fragment>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-10">
            <Button
              onClick={handleSave}
              disabled={saving}
              className="w-full"
            >
              {saving ? "저장하는 중..." : "프로젝트로 저장하기"}
            </Button>
          </div>
        </div>
      </div>
    );
  },
);
FlowchartStep.displayName = "FlowchartStep";

// ─── Main SurveyView ─── //

interface SurveyViewProps {
  survey: Survey;
  onBack: () => void;
}

const SurveyView = memo(({ survey, onBack }: SurveyViewProps) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [completedSteps, setCompletedSteps] = useState<number[]>([]);
  const [answers, setAnswers] = useState<SurveyAnswers>({});
  const [generating, setGenerating] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [planDoc, setPlanDoc] = useState<PlanDocument | null>(null);
  const [generatedFlowData, setGeneratedFlowData] = useState<FlowData | null>(
    null,
  );

  const { createProject } = useProjectStore();

  const handleAnswerChange = useCallback(
    (questionId: string, value: string | string[]) => {
      setAnswers((prev) => ({ ...prev, [questionId]: value }));
    },
    [],
  );

  // Step 1 → Step 2
  const handleSurveySubmit = useCallback(() => {
    setSubmitting(true);
    setCompletedSteps((prev) => [...prev, 0]);
    setCurrentStep(1);
    setGenerating(true);

    setTimeout(() => {
      const doc = generatePlanDocument(survey, answers);
      setPlanDoc(doc);
      setGenerating(false);
      setSubmitting(false);
    }, 1500);
  }, [survey, answers]);

  // Step 2 → Step 3
  const handleDocumentNext = useCallback(() => {
    if (!planDoc) return;
    setCompletedSteps((prev) => [...prev, 1]);
    const flowData = generateFlowDataFromPlan(planDoc);
    setGeneratedFlowData(flowData);
    setCurrentStep(2);
  }, [planDoc]);

  // Step 3: Save
  const handleSave = useCallback(() => {
    if (!generatedFlowData || !planDoc) return;
    const title = planDoc.title || survey.idea;
    const id = createProject(title, generatedFlowData);
    window.location.href = `/project/${id}`;
  }, [generatedFlowData, planDoc, survey.idea, createProject]);

  return (
    <div className="flex h-full flex-col">
      <div className="shrink-0 border-b border-border bg-background px-6 py-3">
        <StepBreadcrumb
          currentStep={currentStep}
          completedSteps={completedSteps}
        />
      </div>

      <div className="min-h-0 flex-1">
        {currentStep === 0 && (
          <SurveyForm
            survey={survey}
            answers={answers}
            onAnswerChange={handleAnswerChange}
            onSubmit={handleSurveySubmit}
            submitting={submitting}
          />
        )}

        {currentStep === 1 && (
          <DocumentStep
            plan={planDoc}
            generating={generating}
            onPlanChange={setPlanDoc}
            onNext={handleDocumentNext}
          />
        )}

        {currentStep === 2 && generatedFlowData && (
          <FlowchartStep flowData={generatedFlowData} onSave={handleSave} />
        )}
      </div>
    </div>
  );
});
SurveyView.displayName = "SurveyView";

export default SurveyView;
