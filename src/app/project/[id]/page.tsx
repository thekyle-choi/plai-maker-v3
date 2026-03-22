"use client";

import React, { memo, useEffect, useState, useCallback } from "react";
import { useParams } from "next/navigation";

import { useProjectStore } from "@/lib/store";
import type { FlowData } from "@/types/flow";
import FlowCanvas from "@/components/flow/FlowCanvas";

const CanvasPage = memo(() => {
  const params = useParams();
  const id = params.id as string;
  const { hydrated, hydrate, getProject, updateProject } = useProjectStore();

  const [projectName, setProjectName] = useState("");
  const [flowData, setFlowData] = useState<FlowData | null>(null);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    hydrate();
  }, [hydrate]);

  useEffect(() => {
    if (!hydrated || !id) return;
    const project = getProject(id);
    if (project) {
      setProjectName(project.name);
      setFlowData(project.flowData);
    } else {
      setNotFound(true);
    }
  }, [hydrated, id, getProject]);

  const handleFlowDataChange = useCallback(
    (updated: FlowData) => {
      setFlowData(updated);
      updateProject(id, updated);
    },
    [id, updateProject],
  );

  const handleBack = useCallback(() => {
    window.location.href = "/plaimaker";
  }, []);

  if (!hydrated) {
    return (
      <div className="flex h-screen items-center justify-center">
        <span className="text-sm text-muted-foreground animate-pulse">
          불러오는 중...
        </span>
      </div>
    );
  }

  if (notFound || !flowData) {
    return (
      <div className="flex h-screen flex-col items-center justify-center gap-3">
        <span className="text-sm font-semibold text-foreground">
          프로젝트를 찾을 수 없습니다
        </span>
        <button
          type="button"
          onClick={handleBack}
          className="text-sm text-primary hover:underline transition-colors"
        >
          홈으로 돌아가기
        </button>
      </div>
    );
  }

  return (
    <div className="h-screen w-screen overflow-hidden">
      <FlowCanvas
        flowData={flowData}
        projectName={projectName}
        onBack={handleBack}
        onFlowDataChange={handleFlowDataChange}
      />
    </div>
  );
});
CanvasPage.displayName = "CanvasPage";

export default CanvasPage;
