"use client";

import { Handle, Position } from "@xyflow/react";

import React, { memo } from "react";

import { cn } from "@/lib/utils";

interface NodeData {
  label: string;
  description: string;
  stepType: string;
  section: string;
  selected?: boolean;
  [key: string]: unknown;
}

function getTypeLabel(stepType: string): string {
  switch (stepType) {
    case "start":
      return "시작";
    case "end":
      return "종료";
    case "screen":
      return "화면";
    case "action":
      return "액션";
    case "decision":
      return "분기";
    case "system":
      return "시스템";
    default:
      return "단계";
  }
}

/* ─── Terminal (start/end) ─── */
const TerminalNode = memo(({ data }: { data: NodeData }) => {
  const isSelected = data.selected === true;

  return (
    <div
      className={cn(
        "group relative min-w-[180px] cursor-pointer rounded-lg bg-primary px-4 py-3 shadow-sm transition-all hover:shadow-md",
        isSelected && "ring-[3px] ring-ring/50 shadow-md",
      )}
    >
      <Handle
        type="target"
        position={Position.Left}
        className="!size-2 !rounded-full !border-2 !border-primary !bg-primary-foreground"
      />
      <Handle
        type="source"
        position={Position.Right}
        className="!size-2 !rounded-full !border-2 !border-primary !bg-primary-foreground"
      />
      <span className="block text-xs text-primary-foreground/70 mb-0.5">
        {getTypeLabel(data.stepType)}
      </span>
      <span className="block text-sm font-semibold text-primary-foreground">
        {data.label}
      </span>
    </div>
  );
});
TerminalNode.displayName = "TerminalNode";

/* ─── Default (screen/action) ─── */
const DefaultNode = memo(({ data }: { data: NodeData }) => {
  const isSelected = data.selected === true;

  return (
    <div
      className={cn(
        "group relative min-w-[180px] cursor-pointer rounded-lg border border-border bg-card px-4 py-3 shadow-sm transition-all hover:shadow-md",
        isSelected && "border-primary ring-[3px] ring-ring/50 shadow-md",
      )}
    >
      <Handle
        type="target"
        position={Position.Left}
        className="!size-2 !rounded-full !border-2 !border-border !bg-card"
      />
      <Handle
        type="source"
        position={Position.Right}
        className="!size-2 !rounded-full !border-2 !border-border !bg-card"
      />
      <span className="block text-xs text-muted-foreground mb-0.5">
        {getTypeLabel(data.stepType)}
      </span>
      <span className="block text-sm font-semibold text-card-foreground">
        {data.label}
      </span>
    </div>
  );
});
DefaultNode.displayName = "DefaultNode";

/* ─── Decision (분기) ─── */
const DecisionNode = memo(({ data }: { data: NodeData }) => {
  const isSelected = data.selected === true;

  return (
    <div
      className={cn(
        "group relative min-w-[180px] cursor-pointer rounded-lg border border-primary/30 bg-primary-light px-4 py-3 shadow-sm transition-all hover:shadow-md",
        isSelected && "ring-[3px] ring-ring/50 shadow-md",
      )}
    >
      <Handle
        type="target"
        position={Position.Left}
        className="!size-2 !rounded-full !border-2 !border-primary/30 !bg-primary-light"
      />
      <Handle
        type="source"
        position={Position.Right}
        className="!size-2 !rounded-full !border-2 !border-primary/30 !bg-primary-light"
      />
      <span className="block text-xs text-primary/60 mb-0.5">
        {getTypeLabel(data.stepType)}
      </span>
      <span className="block text-sm font-semibold text-primary">
        {data.label}
      </span>
    </div>
  );
});
DecisionNode.displayName = "DecisionNode";

/* ─── System (시스템 자동 처리) ─── */
const SystemNode = memo(({ data }: { data: NodeData }) => {
  const isSelected = data.selected === true;

  return (
    <div
      className={cn(
        "group relative min-w-[180px] cursor-pointer rounded-lg border border-border bg-muted px-4 py-3 shadow-sm transition-all hover:shadow-md",
        isSelected && "border-primary ring-[3px] ring-ring/50 shadow-md",
      )}
    >
      <Handle
        type="target"
        position={Position.Left}
        className="!size-2 !rounded-full !border-2 !border-border !bg-muted"
      />
      <Handle
        type="source"
        position={Position.Right}
        className="!size-2 !rounded-full !border-2 !border-border !bg-muted"
      />
      <span className="block text-xs text-muted-foreground/70 mb-0.5">
        {getTypeLabel(data.stepType)}
      </span>
      <span className="block text-sm font-semibold text-muted-foreground">
        {data.label}
      </span>
    </div>
  );
});
SystemNode.displayName = "SystemNode";

/* ─── Section Label (섹션 라벨 — 비대화형) ─── */
const SectionLabelNode = memo(({ data }: { data: { label: string } }) => {
  return (
    <div className="flex items-center rounded-md bg-muted/60 px-3 py-1.5">
      <span className="text-xs font-medium text-muted-foreground whitespace-nowrap">
        {data.label}
      </span>
    </div>
  );
});
SectionLabelNode.displayName = "SectionLabelNode";

export const nodeTypes = {
  terminalNode: TerminalNode,
  defaultNode: DefaultNode,
  decisionNode: DecisionNode,
  systemNode: SystemNode,
  sectionLabelNode: SectionLabelNode,
};
