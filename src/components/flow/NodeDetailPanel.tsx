"use client";

import React, { memo, useState, useCallback, useEffect, useRef } from "react";

import {
  XIcon,
  Trash2Icon,
  PlusIcon,
  ArrowRightIcon,
  ArrowLeftIcon,
  AlertTriangleIcon,
} from "lucide-react";

import type { FlowData, Step, StepType, Connection } from "@/types/flow";
import { findStep, getStepConnections } from "@/lib/flow-actions";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

/* ─── 타입 옵션 ─── */
const STEP_TYPE_OPTIONS: { value: StepType; label: string }[] = [
  { value: "start", label: "시작" },
  { value: "end", label: "종료" },
  { value: "screen", label: "화면" },
  { value: "action", label: "액션" },
  { value: "decision", label: "분기" },
  { value: "system", label: "시스템" },
];

function getTypeChipStyle(type: StepType, isActive: boolean): string {
  if (!isActive) return "bg-muted text-muted-foreground hover:bg-muted/80";

  switch (type) {
    case "start":
    case "end":
      return "bg-primary text-primary-foreground";
    case "decision":
      return "bg-primary/15 text-primary";
    case "system":
      return "bg-muted-foreground/15 text-muted-foreground";
    default:
      return "bg-foreground/10 text-foreground";
  }
}

/* ─── 연결 단계 이름 찾기 ─── */
function getStepLabel(flowData: FlowData, stepId: string): string {
  const found = findStep(flowData, stepId);
  return found?.step.label ?? stepId;
}

/* ─── Props ─── */
interface NodeDetailPanelProps {
  flowData: FlowData;
  stepId: string;
  onClose: () => void;
  onUpdateStep: (stepId: string, updates: { label?: string; description?: string; type?: StepType }) => void;
  onDeleteStep: (stepId: string) => void;
  onAddStepAfter: (afterStepId: string) => void;
}

const NodeDetailPanel = memo(
  ({
    flowData,
    stepId,
    onClose,
    onUpdateStep,
    onDeleteStep,
    onAddStepAfter,
  }: NodeDetailPanelProps) => {
    const found = findStep(flowData, stepId);
    const connections = getStepConnections(flowData, stepId);

    const [label, setLabel] = useState("");
    const [description, setDescription] = useState("");
    const [type, setType] = useState<StepType>("action");
    const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

    const labelRef = useRef<HTMLInputElement>(null);

    // stepId 변경 시 폼 상태 동기화
    useEffect(() => {
      if (found) {
        setLabel(found.step.label);
        setDescription(found.step.description ?? "");
        setType(found.step.type);
        setShowDeleteConfirm(false);
      }
    }, [stepId, found]);

    const handleLabelBlur = useCallback(() => {
      const trimmed = label.trim();
      if (trimmed && trimmed !== found?.step.label) {
        onUpdateStep(stepId, { label: trimmed });
      }
    }, [label, found, stepId, onUpdateStep]);

    const handleDescriptionBlur = useCallback(() => {
      if (description !== (found?.step.description ?? "")) {
        onUpdateStep(stepId, { description });
      }
    }, [description, found, stepId, onUpdateStep]);

    const handleTypeChange = useCallback(
      (newType: StepType) => {
        setType(newType);
        onUpdateStep(stepId, { type: newType });
      },
      [stepId, onUpdateStep],
    );

    const handleDelete = useCallback(() => {
      onDeleteStep(stepId);
      onClose();
    }, [stepId, onDeleteStep, onClose]);

    const handleKeyDown = useCallback(
      (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === "Enter") {
          e.currentTarget.blur();
        }
      },
      [],
    );

    if (!found) return null;

    const { step, sectionName } = found;
    const currentTypeOption = STEP_TYPE_OPTIONS.find(
      (opt) => opt.value === type,
    );
    const totalSteps = flowData.sections.reduce(
      (acc, s) => acc + s.steps.length,
      0,
    );
    const isLastStep = totalSteps <= 1;

    return (
      <div className="flex h-full w-full flex-col border-l border-border bg-background">
        {/* 헤더 */}
        <div className="flex shrink-0 items-center justify-between border-b border-border px-6 h-14">
          <span className="text-sm font-semibold text-foreground">
            단계 상세
          </span>
          <button
            type="button"
            onClick={onClose}
            className="flex size-8 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            aria-label="닫기"
          >
            <XIcon className="size-4" />
          </button>
        </div>

        {/* 본문 */}
        <div className="flex-1 overflow-auto p-6">
          <div className="flex flex-col gap-6">
            {/* 섹션 + 타입 배지 */}
            <div className="flex items-center gap-2">
              <span className="text-xs text-muted-foreground">
                {sectionName}
              </span>
              <span
                className={cn(
                  "rounded-full px-2.5 py-0.5 text-xs font-medium",
                  getTypeChipStyle(step.type, true),
                )}
              >
                {currentTypeOption?.label}
              </span>
            </div>

            {/* 이름 편집 */}
            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-medium leading-none select-none">
                이름
              </label>
              <input
                ref={labelRef}
                value={label}
                onChange={(e) => setLabel(e.target.value)}
                onBlur={handleLabelBlur}
                onKeyDown={handleKeyDown}
                className="h-9 rounded-md border border-input bg-input/30 px-3 py-1 text-sm shadow-xs transition-[color,box-shadow] placeholder:text-muted-foreground focus:border-ring focus:ring-[3px] focus:ring-ring/50 focus:outline-none"
                placeholder="단계 이름을 입력하세요"
              />
            </div>

            {/* 설명 편집 */}
            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-medium leading-none select-none">
                설명
              </label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                onBlur={handleDescriptionBlur}
                rows={3}
                className="min-h-16 rounded-md border border-input bg-input/30 px-3 py-2 text-sm shadow-xs transition-[color,box-shadow] placeholder:text-muted-foreground focus:border-ring focus:ring-[3px] focus:ring-ring/50 focus:outline-none"
                style={{ fieldSizing: "content" } as React.CSSProperties}
                placeholder="이 단계에서 어떤 일이 일어나는지 설명해주세요"
              />
            </div>

            {/* 타입 — 칩 셀렉터 */}
            <div className="flex flex-col gap-2">
              <label className="text-sm font-medium leading-none select-none">
                타입
              </label>
              <div className="flex flex-wrap gap-1.5">
                {STEP_TYPE_OPTIONS.map((opt) => (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => handleTypeChange(opt.value)}
                    className={cn(
                      "rounded-full px-3 py-1 text-xs font-medium transition-colors",
                      getTypeChipStyle(opt.value, opt.value === type),
                    )}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            {/* 연결 정보 */}
            <div className="flex flex-col gap-3">
              <span className="text-sm font-medium leading-none">
                연결
              </span>

              {connections.incoming.length > 0 && (
                <div className="flex flex-col gap-1.5">
                  <span className="text-xs text-muted-foreground">
                    이전 단계
                  </span>
                  {connections.incoming.map((conn: Connection, i: number) => (
                    <div
                      key={`in-${i}`}
                      className="flex items-center gap-2 rounded-md bg-muted px-3 py-2 text-sm"
                    >
                      <ArrowLeftIcon className="size-3.5 shrink-0 text-muted-foreground" />
                      <span>{getStepLabel(flowData, conn.from)}</span>
                      {conn.label && (
                        <span className="ml-auto rounded-full bg-background px-2 py-0.5 text-xs text-muted-foreground">
                          {conn.label}
                        </span>
                      )}
                    </div>
                  ))}
                </div>
              )}

              {connections.outgoing.length > 0 && (
                <div className="flex flex-col gap-1.5">
                  <span className="text-xs text-muted-foreground">
                    다음 단계
                  </span>
                  {connections.outgoing.map((conn: Connection, i: number) => (
                    <div
                      key={`out-${i}`}
                      className="flex items-center gap-2 rounded-md bg-muted px-3 py-2 text-sm"
                    >
                      <ArrowRightIcon className="size-3.5 shrink-0 text-muted-foreground" />
                      <span>{getStepLabel(flowData, conn.to)}</span>
                      {conn.label && (
                        <span className="ml-auto rounded-full bg-background px-2 py-0.5 text-xs text-muted-foreground">
                          {conn.label}
                        </span>
                      )}
                    </div>
                  ))}
                </div>
              )}

              {connections.incoming.length === 0 &&
                connections.outgoing.length === 0 && (
                  <span className="text-sm text-muted-foreground">
                    연결된 단계가 없어요
                  </span>
                )}
            </div>
          </div>
        </div>

        {/* 하단 액션 바 */}
        <div className="flex shrink-0 flex-col gap-2 border-t border-border p-4">
          <Button
            variant="outline"
            className="w-full justify-center"
            onClick={() => onAddStepAfter(stepId)}
          >
            <PlusIcon className="size-4" />
            다음 단계 추가
          </Button>

          {!showDeleteConfirm ? (
            <Button
              variant="destructive"
              className="w-full justify-center"
              onClick={() => setShowDeleteConfirm(true)}
              disabled={isLastStep}
            >
              <Trash2Icon className="size-4" />
              {isLastStep ? "마지막 단계는 삭제할 수 없어요" : "이 단계 삭제"}
            </Button>
          ) : (
            <div className="flex flex-col gap-2 rounded-lg border border-destructive/30 bg-destructive/5 p-3">
              <div className="flex items-start gap-2">
                <AlertTriangleIcon className="mt-0.5 size-4 shrink-0 text-destructive" />
                <div className="flex flex-col gap-0.5">
                  <span className="text-sm font-medium text-destructive">
                    정말 삭제할까요?
                  </span>
                  <span className="text-xs text-muted-foreground">
                    {connections.incoming.length > 0 && connections.outgoing.length > 0
                      ? "이전 단계와 다음 단계가 자동으로 연결돼요."
                      : "이 단계와 관련된 연결이 함께 삭제돼요."}
                  </span>
                </div>
              </div>
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  className="flex-1"
                  onClick={() => setShowDeleteConfirm(false)}
                >
                  취소
                </Button>
                <Button
                  variant="destructive"
                  size="sm"
                  className="flex-1"
                  onClick={handleDelete}
                >
                  삭제
                </Button>
              </div>
            </div>
          )}
        </div>
      </div>
    );
  },
);
NodeDetailPanel.displayName = "NodeDetailPanel";

export default NodeDetailPanel;
