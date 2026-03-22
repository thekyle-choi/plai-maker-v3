import dagre from "dagre";
import type { Node, Edge } from "@xyflow/react";

import type { FlowData, StepType } from "@/types/flow";

const NODE_WIDTH = 220;
const NODE_HEIGHT = 56;
const LANE_GAP = 60;
const LANE_PADDING = 28;
const SECTION_LABEL_WIDTH = 100;
const LABEL_GAP = 40;

function getNodeType(stepType: StepType): string {
  switch (stepType) {
    case "start":
    case "end":
      return "terminalNode";
    case "decision":
      return "decisionNode";
    case "system":
      return "systemNode";
    default:
      return "defaultNode";
  }
}

/**
 * FlowData → React Flow 변환
 *
 * 레이아웃 전략: 섹션별 수평 레인 (Swimlane)
 * - 각 섹션 내부: 좌→우 (LR) 방향으로 dagre 레이아웃
 * - 섹션 간: 위→아래 (TB) 방향으로 레인 배치
 * - 섹션 라벨 노드를 각 레인 왼쪽에 배치
 */
export function flowDataToReactFlow(flowData: FlowData): {
  nodes: Node[];
  edges: Edge[];
} {
  const allNodes: Node[] = [];
  const globalStartX = SECTION_LABEL_WIDTH + LABEL_GAP;
  let currentY = 0;

  for (let sIdx = 0; sIdx < flowData.sections.length; sIdx++) {
    const section = flowData.sections[sIdx];
    if (section.steps.length === 0) continue;

    // 섹션 내부 dagre 레이아웃 (LR)
    const g = new dagre.graphlib.Graph();
    g.setDefaultEdgeLabel(() => ({}));
    g.setGraph({ rankdir: "LR", nodesep: 24, ranksep: 80 });

    const stepIds = new Set(section.steps.map((s) => s.id));

    for (const step of section.steps) {
      g.setNode(step.id, { width: NODE_WIDTH, height: NODE_HEIGHT });
    }

    // 섹션 내부 연결만 dagre에 전달
    for (const conn of flowData.connections) {
      if (stepIds.has(conn.from) && stepIds.has(conn.to)) {
        g.setEdge(conn.from, conn.to);
      }
    }

    dagre.layout(g);

    // 섹션 내 노드 위치 범위 계산
    let minX = Infinity;
    let minY = Infinity;
    let maxY = -Infinity;

    const positions = new Map<string, { x: number; y: number }>();

    for (const step of section.steps) {
      const pos = g.node(step.id);
      positions.set(step.id, { x: pos.x, y: pos.y });

      const leftEdge = pos.x - NODE_WIDTH / 2;
      const topEdge = pos.y - NODE_HEIGHT / 2;
      const bottomEdge = pos.y + NODE_HEIGHT / 2;

      if (leftEdge < minX) minX = leftEdge;
      if (topEdge < minY) minY = topEdge;
      if (bottomEdge > maxY) maxY = bottomEdge;
    }

    const sectionHeight = maxY - minY;

    // 섹션 라벨 노드 (레인 왼쪽에 배치)
    const laneCenterY = currentY + LANE_PADDING + sectionHeight / 2;

    allNodes.push({
      id: `section-label-${section.id}`,
      type: "sectionLabelNode",
      position: {
        x: 0,
        y: laneCenterY - 14,
      },
      data: { label: section.name, sectionIndex: sIdx },
      selectable: false,
      draggable: false,
    });

    // 단계 노드 배치
    for (const step of section.steps) {
      const pos = positions.get(step.id)!;

      allNodes.push({
        id: step.id,
        type: getNodeType(step.type),
        position: {
          x: globalStartX + (pos.x - NODE_WIDTH / 2 - minX),
          y: currentY + LANE_PADDING + (pos.y - NODE_HEIGHT / 2 - minY),
        },
        data: {
          label: step.label,
          description: step.description ?? "",
          stepType: step.type,
          section: section.name,
        },
      });
    }

    currentY += sectionHeight + LANE_PADDING * 2 + LANE_GAP;
  }

  // 엣지 (모든 연결 — 섹션 내부 + 섹션 간)
  const edges: Edge[] = flowData.connections.map((conn, i) => ({
    id: `e-${conn.from}-${conn.to}-${i}`,
    source: conn.from,
    target: conn.to,
    label: conn.label,
    type: "smoothstep",
    style: { stroke: "oklch(0.87 0 0)", strokeWidth: 1.5 },
    labelStyle: {
      fontSize: 11,
      fontWeight: 500,
      fill: "oklch(0.55 0 0)",
    },
    labelBgStyle: {
      fill: "oklch(1 0 0)",
      fillOpacity: 0.9,
    },
    labelBgPadding: [8, 4] as [number, number],
    labelBgBorderRadius: 4,
    markerEnd: {
      type: "arrowclosed" as const,
      color: "oklch(0.87 0 0)",
      width: 16,
      height: 16,
    },
  }));

  return { nodes: allNodes, edges };
}
