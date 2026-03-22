"use client";

import React, { memo, useState, useCallback } from "react";

import { SAMPLE_FLOWS, SAMPLE_KEYS, SAMPLE_LABELS } from "@/data/samples";
import { useProjectStore } from "@/lib/store";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";

interface NewProjectDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onCreated: (id: string) => void;
}

const NewProjectDialog = memo(
  ({ open, onOpenChange, onCreated }: NewProjectDialogProps) => {
    const [selected, setSelected] = useState<string>(SAMPLE_KEYS[0]);
    const createProject = useProjectStore((s) => s.createProject);

    const handleCreate = useCallback(() => {
      const flowData = SAMPLE_FLOWS[selected];
      if (!flowData) return;
      const id = createProject(flowData.title, flowData);
      onOpenChange(false);
      onCreated(id);
    }, [selected, createProject, onOpenChange, onCreated]);

    return (
      <Dialog open={open} onOpenChange={onOpenChange}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>새 프로젝트</DialogTitle>
            <DialogDescription>
              템플릿을 골라 바로 시작하세요
            </DialogDescription>
          </DialogHeader>

          <div className="flex flex-col gap-2 mt-4">
            {SAMPLE_KEYS.map((key) => {
              const flow = SAMPLE_FLOWS[key];
              const isSelected = selected === key;
              const stepCount = flow.sections.reduce(
                (acc, s) => acc + s.steps.length,
                0,
              );

              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => setSelected(key)}
                  className={cn(
                    "flex flex-col gap-1.5 rounded-lg border p-4 text-left transition-all",
                    isSelected
                      ? "border-primary bg-primary/5 shadow-sm"
                      : "border-border hover:border-primary/30 hover:bg-accent",
                  )}
                >
                  <span className="text-sm font-semibold text-foreground">
                    {SAMPLE_LABELS[key]}
                  </span>
                  <span className="text-xs text-muted-foreground">
                    {flow.description}
                  </span>
                  <span className="text-xs text-muted-foreground">
                    {stepCount}개 단계 &middot; {flow.connections.length}개 연결
                  </span>
                </button>
              );
            })}
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => onOpenChange(false)}>
              취소
            </Button>
            <Button onClick={handleCreate}>생성</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    );
  },
);
NewProjectDialog.displayName = "NewProjectDialog";

export default NewProjectDialog;
