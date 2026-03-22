import type { FlowData, Step, StepType, Connection } from "@/types/flow";

import { generateId } from "./utils";

/**
 * 노드 삭제 — 연결선 자동 재연결
 *
 * 직선(1→1): 이전→다음 연결
 * 합류(N→1): 모든 이전→다음 연결
 * 분기(1→N): 이전→모든 다음 연결
 * 복합(N→N): 모든 이전 × 모든 다음 연결
 * 시작/끝(한쪽만): 해당 연결만 제거
 */
export function deleteStep(flowData: FlowData, stepId: string): FlowData {
  const incomingConns = flowData.connections.filter((c) => c.to === stepId);
  const outgoingConns = flowData.connections.filter((c) => c.from === stepId);

  // 이전 노드 → 다음 노드 자동 연결 (기존 라벨 보존)
  const bridgeConnections: Connection[] = [];
  for (const inc of incomingConns) {
    for (const out of outgoingConns) {
      // 이미 동일한 연결이 없는 경우에만 추가
      const alreadyExists = flowData.connections.some(
        (c) => c.from === inc.from && c.to === out.to,
      );
      if (!alreadyExists) {
        bridgeConnections.push({
          from: inc.from,
          to: out.to,
          label: inc.label || out.label,
        });
      }
    }
  }

  // 삭제 대상 노드와 관련된 연결 제거 후 브릿지 연결 추가
  const remainingConnections = flowData.connections.filter(
    (c) => c.from !== stepId && c.to !== stepId,
  );

  // 섹션에서 스텝 제거 (빈 섹션도 제거)
  const sections = flowData.sections
    .map((section) => ({
      ...section,
      steps: section.steps.filter((s) => s.id !== stepId),
    }))
    .filter((section) => section.steps.length > 0);

  return {
    ...flowData,
    sections,
    connections: [...remainingConnections, ...bridgeConnections],
  };
}

/**
 * 특정 노드 뒤에 새 노드 삽입
 *
 * 기존 연결: afterStepId → 기존다음노드들
 * 변경 후: afterStepId → 새노드 → 기존다음노드들
 */
export function addStepAfter(
  flowData: FlowData,
  afterStepId: string,
  newStep: Omit<Step, "id">,
): { flowData: FlowData; newStepId: string } {
  const newStepId = `step-${generateId()}`;
  const stepWithId: Step = { ...newStep, id: newStepId };

  // afterStepId가 속한 섹션 찾기
  const sectionIndex = flowData.sections.findIndex((s) =>
    s.steps.some((step) => step.id === afterStepId),
  );

  if (sectionIndex === -1) {
    return { flowData, newStepId };
  }

  const section = flowData.sections[sectionIndex];
  const stepIndex = section.steps.findIndex((s) => s.id === afterStepId);

  // 같은 섹션의 afterStep 바로 다음에 삽입
  const updatedSteps = [...section.steps];
  updatedSteps.splice(stepIndex + 1, 0, stepWithId);

  const updatedSections = flowData.sections.map((s, i) =>
    i === sectionIndex ? { ...s, steps: updatedSteps } : s,
  );

  // 연결 재구성: afterStepId→X 를 afterStepId→new, new→X 로 변경
  const outgoingFromAfter = flowData.connections.filter(
    (c) => c.from === afterStepId,
  );
  const otherConnections = flowData.connections.filter(
    (c) => c.from !== afterStepId,
  );

  const newConnections: Connection[] = [
    ...otherConnections,
    // afterStep → 새 노드
    { from: afterStepId, to: newStepId },
    // 새 노드 → 기존 다음 노드들 (기존 라벨 보존)
    ...outgoingFromAfter.map((c) => ({
      from: newStepId,
      to: c.to,
      label: c.label,
    })),
  ];

  return {
    flowData: {
      ...flowData,
      sections: updatedSections,
      connections: newConnections,
    },
    newStepId,
  };
}

/**
 * 노드 정보 수정 (라벨, 설명, 타입)
 */
export function updateStep(
  flowData: FlowData,
  stepId: string,
  updates: { label?: string; description?: string; type?: StepType },
): FlowData {
  const sections = flowData.sections.map((section) => ({
    ...section,
    steps: section.steps.map((step) =>
      step.id === stepId ? { ...step, ...updates } : step,
    ),
  }));

  return { ...flowData, sections };
}

/**
 * stepId로 Step 객체를 찾아 반환
 */
export function findStep(
  flowData: FlowData,
  stepId: string,
): { step: Step; sectionName: string } | undefined {
  for (const section of flowData.sections) {
    const step = section.steps.find((s) => s.id === stepId);
    if (step) {
      return { step, sectionName: section.name };
    }
  }
  return undefined;
}

/**
 * 해당 노드의 연결 정보 요약
 */
export function getStepConnections(
  flowData: FlowData,
  stepId: string,
): { incoming: Connection[]; outgoing: Connection[] } {
  return {
    incoming: flowData.connections.filter((c) => c.to === stepId),
    outgoing: flowData.connections.filter((c) => c.from === stepId),
  };
}
