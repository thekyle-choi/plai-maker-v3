"use client";

import "@xyflow/react/dist/style.css";

import {
  ReactFlow,
  MiniMap,
  Controls,
  Background,
  BackgroundVariant,
  useNodesState,
  useEdgesState,
  Panel,
} from "@xyflow/react";
import type { Node, NodeMouseHandler } from "@xyflow/react";

import React, { memo, useCallback, useRef, useMemo, useState, useEffect } from "react";

import { ArrowLeftIcon, DownloadIcon } from "lucide-react";

import { toPng } from "@/lib/export-png";
import type { FlowData, StepType } from "@/types/flow";
import { flowDataToReactFlow } from "@/lib/layout";
import {
  deleteStep,
  addStepAfter,
  updateStep,
} from "@/lib/flow-actions";
import { Button } from "@/components/ui/button";
import GnbHeader from "@/components/layout/GnbHeader";
import { nodeTypes } from "@/components/flow/CustomNode";
import NodeDetailPanel from "@/components/flow/NodeDetailPanel";

interface FlowCanvasProps {
  flowData: FlowData;
  projectName: string;
  onBack: () => void;
  onFlowDataChange: (flowData: FlowData) => void;
}

const FlowCanvas = memo(
  ({ flowData, projectName, onBack, onFlowDataChange }: FlowCanvasProps) => {
    const reactFlowWrapper = useRef<HTMLDivElement>(null);
    const [selectedNodeId, setSelectedNodeId] = useState<string | null>(null);

    // flowData → React Flow 변환
    const { nodes: layoutNodes, edges: layoutEdges } = useMemo(
      () => flowDataToReactFlow(flowData),
      [flowData],
    );

    // 선택 상태를 단계 data에 주입 (섹션 라벨은 제외)
    const nodesWithSelection = useMemo(
      () =>
        layoutNodes.map((node) => {
          if (node.id.startsWith("section-label-")) return node;
          return {
            ...node,
            data: {
              ...node.data,
              selected: node.id === selectedNodeId,
            },
          };
        }),
      [layoutNodes, selectedNodeId],
    );

    const [nodes, setNodes, onNodesChange] = useNodesState(nodesWithSelection);
    const [edges, setEdges, onEdgesChange] = useEdgesState(layoutEdges);

    // flowData 또는 선택 변경 시 React Flow 상태 동기화
    useEffect(() => {
      setNodes(nodesWithSelection);
    }, [nodesWithSelection, setNodes]);

    useEffect(() => {
      setEdges(layoutEdges);
    }, [layoutEdges, setEdges]);

    // 단계 클릭 → 패널 열기 (섹션 라벨은 무시)
    const handleNodeClick: NodeMouseHandler = useCallback(
      (_event, node) => {
        if (node.id.startsWith("section-label-")) return;
        setSelectedNodeId(node.id);
      },
      [],
    );

    // 캔버스 빈 곳 클릭 → 패널 닫기
    const handlePaneClick = useCallback(() => {
      setSelectedNodeId(null);
    }, []);

    // PNG 내보내기
    const handleExport = useCallback(async () => {
      const wrapper = reactFlowWrapper.current;
      if (!wrapper) return;
      await toPng(wrapper, projectName);
    }, [projectName]);

    // ─── 수정 핸들러 ─── //

    const handleUpdateStep = useCallback(
      (
        stepId: string,
        updates: { label?: string; description?: string; type?: StepType },
      ) => {
        const updated = updateStep(flowData, stepId, updates);
        onFlowDataChange(updated);
      },
      [flowData, onFlowDataChange],
    );

    const handleDeleteStep = useCallback(
      (stepId: string) => {
        const updated = deleteStep(flowData, stepId);
        setSelectedNodeId(null);
        onFlowDataChange(updated);
      },
      [flowData, onFlowDataChange],
    );

    const handleAddStepAfter = useCallback(
      (afterStepId: string) => {
        const { flowData: updated, newStepId } = addStepAfter(
          flowData,
          afterStepId,
          {
            type: "action",
            label: "새 단계",
            description: "",
          },
        );
        onFlowDataChange(updated);
        // 새로 만든 단계 바로 선택
        setTimeout(() => setSelectedNodeId(newStepId), 50);
      },
      [flowData, onFlowDataChange],
    );

    const handleClosePanel = useCallback(() => {
      setSelectedNodeId(null);
    }, []);

    const totalSteps = flowData.sections.reduce(
      (acc, s) => acc + s.steps.length,
      0,
    );

    const panelOpen = selectedNodeId !== null;

    return (
      <div className="flex size-full flex-col overflow-hidden">
        {/* GNB — MISO 동일 구조 */}
        <GnbHeader
          rightContent={
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <span className="text-sm font-semibold text-foreground">
                  {projectName}
                </span>
                <span className="text-xs text-muted-foreground">
                  {totalSteps}개 단계 &middot; {flowData.connections.length}개 연결
                </span>
              </div>
              <Button onClick={handleExport}>
                <DownloadIcon className="size-4" />
                PNG 내보내기
              </Button>
            </div>
          }
        />

        {/* 캔버스 + 사이드 패널 */}
        <div className="flex flex-1 overflow-hidden">
          {/* React Flow 캔버스 */}
          <div
            ref={reactFlowWrapper}
            className={panelOpen ? "flex-1" : "w-full"}
          >
            <ReactFlow
              nodes={nodes}
              edges={edges}
              onNodesChange={onNodesChange}
              onEdgesChange={onEdgesChange}
              nodeTypes={nodeTypes}
              onNodeClick={handleNodeClick}
              onPaneClick={handlePaneClick}
              fitView
              fitViewOptions={{ padding: 0.3 }}
              nodesDraggable={false}
              nodesConnectable={false}
              elementsSelectable={true}
              proOptions={{ hideAttribution: true }}
              minZoom={0.1}
              maxZoom={2}
            >
              <Background
                variant={BackgroundVariant.Dots}
                gap={24}
                size={1.5}
                color="oklch(0.91 0 0)"
              />
              <Controls
                showInteractive={false}
                className="!rounded-lg !border !border-border !bg-background !shadow-md"
              />
              <MiniMap
                nodeStrokeWidth={3}
                nodeColor={(node) => {
                  if (node.type === "sectionLabelNode") return "transparent";
                  if (node.type === "terminalNode") return "oklch(0.58 0.18 276)";
                  if (node.type === "decisionNode") return "oklch(0.58 0.18 276 / 0.25)";
                  if (node.type === "systemNode") return "oklch(0.96 0 0)";
                  return "oklch(1 0 0)";
                }}
                maskColor="oklch(0 0 0 / 0.06)"
                className="!rounded-lg !border !border-border !bg-background !shadow-md"
              />
              {/* 돌아가기 버튼 — 캔버스 위 좌측 상단 */}
              <Panel position="top-left" className="!mt-4 !ml-4">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={onBack}
                  className="bg-background shadow-sm"
                >
                  <ArrowLeftIcon className="size-4" />
                  돌아가기
                </Button>
              </Panel>
              <Panel position="bottom-center" className="!mb-4">
                <div className="flex items-center gap-2 rounded-lg border border-border bg-background px-3 py-2 shadow-md">
                  <span className="text-xs text-muted-foreground">
                    {flowData.sections.length}개 섹션
                  </span>
                  <div className="h-3 w-px bg-border" />
                  <span className="text-xs text-muted-foreground">
                    {totalSteps}개 단계
                  </span>
                  <div className="h-3 w-px bg-border" />
                  <span className="text-xs text-muted-foreground">
                    {flowData.connections.length}개 연결
                  </span>
                </div>
              </Panel>
            </ReactFlow>
          </div>

          {/* 우측 상세 패널 */}
          {panelOpen && (
            <div className="w-[400px] shrink-0">
              <NodeDetailPanel
                flowData={flowData}
                stepId={selectedNodeId}
                onClose={handleClosePanel}
                onUpdateStep={handleUpdateStep}
                onDeleteStep={handleDeleteStep}
                onAddStepAfter={handleAddStepAfter}
              />
            </div>
          )}
        </div>
      </div>
    );
  },
);
FlowCanvas.displayName = "FlowCanvas";

export default FlowCanvas;
