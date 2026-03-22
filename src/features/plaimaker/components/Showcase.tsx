"use client";

import { useState, useEffect, useRef, useCallback, type CSSProperties } from "react";

import {
  ArrowRight,
  Sparkles,
  ChevronLeft,
  ChevronRight,
  MessageCircle,
  CheckSquare,
  Layout,
  GitBranch,
  Check,
} from "lucide-react";
import useEmblaCarousel from "embla-carousel-react";

import { useProjectStore } from "@/lib/store";
import type { Survey } from "../types/survey";
import { generateSurvey } from "../data/survey-template";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";
import ProjectListSidebar from "@/components/layout/ProjectListSidebar";
import { ShowcaseChatInput } from "./ShowcaseChatInput";
import NewProjectDialog from "@/components/home/NewProjectDialog";
import SurveyView from "./SurveyView";

// ─── Types ─── //

type Task = { icon: string; label: string };

type Dialogue = {
  type: "question" | "answer";
  text: string;
};

type AICharacter = {
  id: string;
  name: string;
  role: string;
  roleKo: string;
  roleDescription: string;
  greeting: string;
  color: string;
  profileImage: string;
  tasks: Task[];
  dialogues: Dialogue[];
};

// ─── Data ─── //

const aiCharacters: AICharacter[] = [
  {
    id: "ally",
    name: "Ally",
    role: "Ideation Coach",
    roleKo: "아이디어 코치",
    roleDescription:
      "여러분이 해결하고 싶은 문제가 무엇인지 함께 정리하고, 52g 프로젝트 데이터의 레슨런을 반영하여 어떤 방향으로 접근하면 좋을지 다양한 아이디어를 제안해드려요.",
    greeting: "문제를 정의하고 방향을 잡아봐요.",
    color: "#5542F6",
    profileImage: "/plaimaker/ally.png",
    tasks: [
      { icon: "💡", label: "아이디어 브레인스토밍" },
      { icon: "🎯", label: "문제 정의" },
      { icon: "🔍", label: "가능성 탐색" },
    ],
    dialogues: [
      { type: "question", text: "고객 불만을 해결하는 앱을 만들고 싶어요" },
      {
        type: "answer",
        text: "좋아요! 구체적으로 어떤 불만인지, 그리고 현재 고객들이 이 문제를 어떻게 해결하고 있는지 먼저 탐색해볼까요?",
      },
      { type: "question", text: "배송 지연 문의가 너무 많아요" },
      {
        type: "answer",
        text: "그렇다면 배송 조회를 자동화하는 챗봇이 해결책이 될 수 있겠네요. 고객이 주문번호만 입력하면 실시간 배송 현황을 알려주는 방식은 어떨까요?",
      },
    ],
  },
  {
    id: "kyle",
    name: "Kyle",
    role: "Product Manager",
    roleKo: "기획자",
    roleDescription:
      "문제를 해결하기 위해 필요한 핵심 기능과 도구를 제안해요. 기능 목록을 체계적으로 정리해서 개발자 Ian이 실제 앱으로 만들 수 있는 형태로 준비해드려요.",
    greeting: "아이디어를 제품으로 기획해요",
    color: "#F59E0B",
    profileImage: "/plaimaker/kyle.png",
    tasks: [
      { icon: "📝", label: "요구사항 정의" },
      { icon: "🧩", label: "기능 구성 설계" },
    ],
    dialogues: [
      { type: "question", text: "배송 조회 챗봇에 어떤 기능이 필요할까요?" },
      {
        type: "answer",
        text: "핵심 기능은 3가지예요. 1) 주문번호 입력 및 인식, 2) 배송 API 연동으로 실시간 조회, 3) 단계별 배송 상태 안내. 여기에 자주 묻는 질문 자동 응답 기능을 추가하면 좋겠어요.",
      },
      { type: "question", text: "사용자 시나리오는 어떻게 되나요?" },
      {
        type: "answer",
        text: "고객이 챗봇에 '배송 어디쯤 왔어?'라고 물으면 → 주문번호 요청 → 번호 입력 → 실시간 위치와 도착 예정 시간 안내. 이 플로우로 설계할게요.",
      },
    ],
  },
  {
    id: "ian",
    name: "Ian",
    role: "AI Engineer",
    roleKo: "개발자",
    roleDescription:
      "기획과 디자인이 완료되면 실제로 작동하는 앱을 만들어요. API 연동, 데이터 처리, AI 기능 구현까지 기술적인 부분을 모두 담당해서 완성된 제품을 만들어드려요.",
    greeting: "기술적으로 작동하는 앱을 만들어요",
    color: "#06B6D4",
    profileImage: "/plaimaker/ian.png",
    tasks: [
      { icon: "⚙️", label: "시스템 구현" },
      { icon: "🔗", label: "API 연동" },
      { icon: "🏗️", label: "기술 아키텍처 설계" },
    ],
    dialogues: [
      { type: "question", text: "배송 API는 어떻게 연동하나요?" },
      {
        type: "answer",
        text: "택배사 API를 RESTful 방식으로 연동하고, 웹훅으로 실시간 업데이트를 받아올게요. 데이터는 Redis로 캐싱해서 응답 속도를 최적화하겠습니다.",
      },
      { type: "question", text: "챗봇 로직은 어떻게 구현되나요?" },
      {
        type: "answer",
        text: "LLM 기반 자연어 처리로 사용자 의도를 파악하고, 주문번호 추출은 정규식으로 처리해요. 대화 흐름은 상태 머신 패턴으로 관리하고, 에러 핸들링도 견고하게 구현할게요.",
      },
    ],
  },
  {
    id: "heather",
    name: "Heather",
    role: "UX Designer",
    roleKo: "디자이너",
    roleDescription:
      "기획된 기능을 사용자가 쉽게 이해하고 사용할 수 있는 화면으로 설계해요. 버튼 위치, 색상, 흐름까지 고려한 프로토타입을 빠르게 보여드려요.",
    greeting: "사용자들을 고려한 디자인을 해요",
    color: "#EC4899",
    profileImage: "/plaimaker/heather.png",
    tasks: [
      { icon: "🎨", label: "화면 디자인" },
      { icon: "📱", label: "프로토타입 제작" },
      { icon: "🔄", label: "사용자 흐름 설계" },
    ],
    dialogues: [
      { type: "question", text: "챗봇 화면을 어떻게 디자인하면 좋을까요?" },
      {
        type: "answer",
        text: "모바일 중심으로 하단에 고정된 채팅 입력창과 상단에 배송 현황 카드를 배치할게요. 컬러는 브랜드 컬러를 활용하고, 배송 단계별로 아이콘과 프로그레스 바를 넣어 직관적으로 만들어볼게요.",
      },
      { type: "question", text: "프로토타입을 먼저 볼 수 있을까요?" },
      {
        type: "answer",
        text: "네! v0로 바로 만들어드릴게요. 실제 작동하는 프로토타입을 30초 안에 확인하실 수 있어요. 마음에 안 드는 부분은 바로 수정할게요!",
      },
    ],
  },
];

// ─── Work Log Components ─── //

function AllyWorkLog({ character }: { character: AICharacter }) {
  const dialogues = [
    {
      speaker: "user",
      text: "배송 지연 문의가 하루에 200건 이상 들어와서 상담원들이 지쳐가고 있어요.",
    },
    {
      speaker: "ally",
      text: "그렇군요, 하루 200건이면 상담원분들 정말 힘드시겠네요. 문의 중 가장 많은 유형은 무엇인가요?",
    },
    {
      speaker: "user",
      text: "대부분 단순 배송 현황 조회예요. 70% 정도 되는 것 같아요.",
    },
    {
      speaker: "ally",
      text: "AI 챗봇으로 자동화하면 상담원 업무를 크게 줄일 수 있어요. '배송 현황 자동 조회 챗봇'을 제안드려요!",
    },
  ];

  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <div className="mb-3 flex shrink-0 items-center gap-2">
        <MessageCircle size={16} style={{ color: character.color }} />
        <h4 className="text-sm font-bold text-foreground">문제 정의</h4>
      </div>
      <div className="flex-1 overflow-y-auto rounded-xl border border-border bg-muted/50 p-5">
        <div className="space-y-4">
          {dialogues.map((dialogue, idx) => (
            <div
              key={idx}
              className={`flex ${dialogue.speaker === "user" ? "justify-end" : "justify-start"}`}
            >
              <div
                className={`max-w-[80%] rounded-2xl px-3 py-2 text-sm ${
                  dialogue.speaker === "user"
                    ? "rounded-br-md bg-primary text-primary-foreground"
                    : "rounded-bl-md border border-border bg-background text-foreground"
                }`}
              >
                {dialogue.text}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function KyleWorkLog({ character }: { character: AICharacter }) {
  const [checkedItems, setCheckedItems] = useState<number[]>([0, 2]);

  const features = [
    { title: "주문번호 자동 인식", description: "텍스트에서 주문번호 추출 및 검증" },
    { title: "배송 API 연동", description: "실시간 배송 위치 및 상태 조회" },
    { title: "배송 현황 시각화", description: "프로그레스 바로 배송 단계 표시" },
    { title: "자주 묻는 질문 응답", description: "배송 FAQ 자동 응답 처리" },
    { title: "상담원 연결", description: "복잡한 문의 시 상담원 연결" },
    { title: "배송 완료 알림", description: "푸시 알림 또는 이메일 발송" },
  ];

  const toggleCheck = (index: number) => {
    setCheckedItems((prev) =>
      prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index],
    );
  };

  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <div className="mb-3 flex shrink-0 items-center gap-2">
        <CheckSquare size={16} style={{ color: character.color }} />
        <h4 className="text-sm font-bold text-foreground">기능 제안</h4>
      </div>
      <div className="grid flex-1 grid-cols-2 gap-3 overflow-y-auto">
        {features.map((feature, idx) => {
          const isChecked = checkedItems.includes(idx);
          return (
            <div
              key={idx}
              role="button"
              tabIndex={-1}
              onClick={() => toggleCheck(idx)}
              onMouseDown={(e) => e.preventDefault()}
              className="flex cursor-pointer select-none items-center rounded-xl bg-background px-3 py-2.5"
              style={{
                border: `2px solid ${isChecked ? character.color : "transparent"}`,
                WebkitTapHighlightColor: "transparent",
                userSelect: "none",
              }}
            >
              <div className="flex items-start gap-3">
                <div
                  className={`mt-0.5 flex size-5 shrink-0 items-center justify-center rounded border-2 transition-all ${
                    isChecked ? "border-transparent" : "border-border"
                  }`}
                  style={isChecked ? { backgroundColor: character.color } : {}}
                >
                  {isChecked && <Check size={12} className="text-white" />}
                </div>
                <div className="min-w-0 flex-1">
                  <p
                    className={`mb-1 text-sm font-semibold ${isChecked ? "text-foreground" : "text-muted-foreground"}`}
                  >
                    {feature.title}
                  </p>
                  <p
                    className={`line-clamp-1 text-xs ${isChecked ? "text-muted-foreground" : "text-muted-foreground/60"}`}
                  >
                    {feature.description}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function HeatherWorkLog({ character }: { character: AICharacter }) {
  return (
    <div className="flex flex-1 flex-col space-y-3">
      <div className="absolute inset-0 flex items-center justify-center backdrop-blur">
        <span className="text-lg text-muted-foreground">
          &quot;Heather 에이전트는 준비중이에요.&quot;
        </span>
      </div>
      <div className="mb-3 flex items-center gap-2">
        <Layout size={16} style={{ color: character.color }} />
        <h4 className="text-sm font-bold text-foreground">화면 설계</h4>
      </div>
      <div className="flex flex-1 items-center justify-center">
        <div className="h-[220px] w-full max-w-[420px] overflow-hidden rounded-lg border-2 border-border bg-background shadow-lg">
          <div className="flex h-6 items-center gap-1.5 border-b border-border bg-muted px-2">
            <div className="flex gap-1">
              <div className="size-2 rounded-full bg-red-400" />
              <div className="size-2 rounded-full bg-yellow-400" />
              <div className="size-2 rounded-full bg-green-400" />
            </div>
            <div className="flex flex-1 justify-center">
              <div className="flex h-3 w-32 items-center justify-center rounded-sm bg-background px-2">
                <div className="h-1.5 w-20 rounded bg-muted-foreground/20" />
              </div>
            </div>
          </div>
          <div className="flex h-[calc(100%-24px)]">
            <div className="flex w-12 flex-col gap-1.5 border-r border-border bg-muted/50 p-1.5">
              <div
                className="flex w-full items-center justify-center rounded"
                style={{ backgroundColor: `${character.color}20`, height: 24 }}
              >
                <div className="size-3 rounded" style={{ backgroundColor: character.color }} />
              </div>
              {[1, 2, 3].map((i) => (
                <div key={i} className="flex w-full items-center justify-center rounded bg-muted" style={{ height: 24 }}>
                  <div className="size-3 rounded bg-muted-foreground/30" />
                </div>
              ))}
            </div>
            <div className="flex-1 overflow-hidden p-2.5">
              <div className="mb-2.5 flex items-center justify-between">
                <div className="h-2.5 w-20 rounded bg-muted-foreground/30" />
                <div className="flex gap-1.5">
                  <div className="h-5 w-12 rounded bg-muted" />
                  <div className="size-5 rounded-full" style={{ backgroundColor: character.color }} />
                </div>
              </div>
              <div className="mb-2.5 grid grid-cols-4 gap-2">
                {[true, false, false, false].map((highlight, idx) => (
                  <div
                    key={idx}
                    className="rounded border p-1.5"
                    style={{
                      borderColor: highlight ? character.color : "var(--border)",
                      backgroundColor: highlight ? `${character.color}08` : "var(--background)",
                    }}
                  >
                    <div className="mb-1 h-1.5 w-6 rounded bg-muted-foreground/20" />
                    <div
                      className="h-3 w-8 rounded"
                      style={{ backgroundColor: highlight ? character.color : "#D1D5DB" }}
                    />
                  </div>
                ))}
              </div>
              <div className="flex gap-2">
                <div className="flex-1 rounded border border-border bg-background p-2">
                  <div className="mb-2 h-1.5 w-10 rounded bg-muted-foreground/30" />
                  <div className="flex h-[50px] items-end gap-1">
                    {[40, 65, 45, 80, 55, 70, 50].map((height, idx) => (
                      <div
                        key={idx}
                        className="flex-1 rounded-t"
                        style={{
                          height: `${height}%`,
                          backgroundColor: idx === 3 ? character.color : `${character.color}40`,
                        }}
                      />
                    ))}
                  </div>
                </div>
                <div className="flex-1 rounded border border-border bg-background p-2">
                  <div className="mb-2 h-1.5 w-12 rounded bg-muted-foreground/30" />
                  <div className="space-y-1.5">
                    {[1, 2, 3].map((row) => (
                      <div key={row} className="flex items-center gap-1.5">
                        <div
                          className="size-1.5 rounded-full"
                          style={{ backgroundColor: row === 1 ? character.color : "#D1D5DB" }}
                        />
                        <div className="h-1.5 flex-1 rounded bg-muted-foreground/15" />
                        <div className="h-1.5 w-6 rounded bg-muted-foreground/25" />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function IanWorkLog({ character }: { character: AICharacter }) {
  const nodeWidth = 90;
  const nodeHeight = 40;
  const nodes = [
    { id: "start", label: "시작", x: 15, y: 65, type: "start" },
    { id: "input", label: "주문번호 입력", x: 70, y: 60, type: "process" },
    { id: "api", label: "배송 API 조회", x: 185, y: 60, type: "process" },
    { id: "condition", label: "조회 성공?", x: 300, y: 60, type: "condition" },
    { id: "success", label: "결과 표시", x: 420, y: 15, type: "process" },
    { id: "fail", label: "오류 안내", x: 420, y: 105, type: "process" },
  ];

  const connections = [
    { from: "start", to: "input" },
    { from: "input", to: "api" },
    { from: "api", to: "condition" },
    { from: "condition", to: "success", label: "Y" },
    { from: "condition", to: "fail", label: "N" },
  ];

  return (
    <div className="flex flex-1 flex-col space-y-3">
      <div className="mb-3 flex items-center gap-2">
        <GitBranch size={16} style={{ color: character.color }} />
        <h4 className="text-sm font-bold text-foreground">워크플로우</h4>
      </div>
      <div className="flex flex-1 items-center justify-center">
        <svg viewBox="0 0 530 165" className="h-auto max-h-[160px] w-full">
          {connections.map((conn, idx) => {
            const fromNode = nodes.find((n) => n.id === conn.from);
            const toNode = nodes.find((n) => n.id === conn.to);
            if (!fromNode || !toNode) return null;

            const fromX =
              fromNode.type === "start"
                ? fromNode.x + 20
                : fromNode.type === "condition"
                  ? fromNode.x + 105
                  : fromNode.x + nodeWidth;
            const fromY =
              fromNode.type === "start"
                ? fromNode.y + 15
                : fromNode.y + nodeHeight / 2;
            const toX = toNode.x;
            const toY = toNode.y + nodeHeight / 2;

            return (
              <g key={idx}>
                <line
                  x1={fromX}
                  y1={fromY}
                  x2={toX}
                  y2={toY}
                  stroke="var(--border)"
                  strokeWidth="2"
                />
                {conn.label && (
                  <text
                    x={(fromX + toX) / 2}
                    y={(fromY + toY) / 2 - 6}
                    fontSize="11"
                    fill="var(--muted-foreground)"
                    textAnchor="middle"
                  >
                    {conn.label}
                  </text>
                )}
              </g>
            );
          })}
          {nodes.map((node) => (
            <g key={node.id}>
              {node.type === "start" ? (
                <circle cx={node.x + 20} cy={node.y + 15} r="18" fill={character.color} />
              ) : node.type === "condition" ? (
                <polygon
                  points={`${node.x + 52.5},${node.y} ${node.x + 105},${node.y + 20} ${node.x + 52.5},${node.y + 40} ${node.x},${node.y + 20}`}
                  fill="var(--background)"
                  stroke={character.color}
                  strokeWidth="2"
                />
              ) : (
                <rect
                  x={node.x}
                  y={node.y}
                  width={nodeWidth}
                  height={nodeHeight}
                  rx="6"
                  fill="var(--background)"
                  stroke={character.color}
                  strokeWidth="2"
                />
              )}
              <text
                x={
                  node.type === "start"
                    ? node.x + 20
                    : node.type === "condition"
                      ? node.x + 52.5
                      : node.x + nodeWidth / 2
                }
                y={node.type === "start" ? node.y + 20 : node.y + nodeHeight / 2 + 5}
                fontSize="12"
                fill={node.type === "start" ? "white" : "var(--foreground)"}
                textAnchor="middle"
                fontWeight="500"
              >
                {node.type === "start" ? "▶" : node.label}
              </text>
            </g>
          ))}
        </svg>
      </div>
    </div>
  );
}

function CharacterWorkLog({ character }: { character: AICharacter }) {
  switch (character.id) {
    case "ally":
      return <AllyWorkLog character={character} />;
    case "kyle":
      return <KyleWorkLog character={character} />;
    case "heather":
      return <HeatherWorkLog character={character} />;
    case "ian":
      return <IanWorkLog character={character} />;
    default:
      return null;
  }
}

// ─── Character Modal ─── //

function CharacterModal({
  character,
  characters,
  open,
  onClose,
}: {
  character: AICharacter;
  characters: AICharacter[];
  open: boolean;
  onClose: () => void;
}) {
  const [selectedChar, setSelectedChar] = useState<AICharacter>(character);

  useEffect(() => {
    setSelectedChar(character);
  }, [character]);

  const handleBackdropClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  const handleNext = () => {
    const currentIdx = characters.findIndex((c) => c.id === selectedChar.id);
    const nextIdx = (currentIdx + 1) % characters.length;
    setSelectedChar(characters[nextIdx]);
  };

  const handlePrev = () => {
    const currentIdx = characters.findIndex((c) => c.id === selectedChar.id);
    const prevIdx = (currentIdx - 1 + characters.length) % characters.length;
    setSelectedChar(characters[prevIdx]);
  };

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[1001] flex items-center justify-center bg-black/50 px-4 py-8"
      onClick={handleBackdropClick}
    >
      <div className="relative flex w-full max-w-[800px] items-center gap-4">
        <Button
          variant="outline"
          size="icon"
          onClick={handlePrev}
          className="hidden size-12 shrink-0 rounded-full bg-background shadow-lg hover:bg-muted sm:flex"
        >
          <ChevronLeft className="size-6" />
        </Button>

        <div className="relative flex h-[600px] flex-1 flex-col overflow-hidden rounded-2xl bg-background shadow-[0px_4px_24px_0px_rgba(0,0,0,0.15)]">
          <button
            type="button"
            onClick={onClose}
            className="absolute right-4 top-4 z-10 flex size-8 items-center justify-center rounded-full bg-muted/80 shadow-sm transition-colors hover:bg-muted"
            aria-label="닫기"
          >
            <span className="text-lg text-muted-foreground">×</span>
          </button>

          <Button
            variant="outline"
            size="icon"
            onClick={handlePrev}
            className="absolute left-2 top-1/2 z-10 size-8 -translate-y-1/2 rounded-full bg-background/90 shadow-md sm:hidden"
          >
            <ChevronLeft className="size-4" />
          </Button>
          <Button
            variant="outline"
            size="icon"
            onClick={handleNext}
            className="absolute right-2 top-1/2 z-10 size-8 -translate-y-1/2 rounded-full bg-background/90 shadow-md sm:hidden"
          >
            <ChevronRight className="size-4" />
          </Button>

          <div className="flex flex-1 flex-col overflow-y-auto p-5">
            <div className="mb-5 rounded-xl p-4">
              <div className="mb-4 flex items-center gap-4">
                <Avatar className="size-14 border-2" style={{ borderColor: selectedChar.color }}>
                  <AvatarImage src={selectedChar.profileImage} alt={selectedChar.name} />
                  <AvatarFallback>{selectedChar.name[0]}</AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <h3 className="text-lg font-bold text-foreground">{selectedChar.name}</h3>
                  <p className="text-xs text-muted-foreground">
                    {selectedChar.role} · {selectedChar.roleKo}
                  </p>
                </div>
              </div>
              <p className="mb-4 text-sm leading-relaxed text-muted-foreground">
                {selectedChar.roleDescription}
              </p>
              <div className="flex flex-wrap gap-2">
                {selectedChar.tasks.map((task, idx) => (
                  <Badge
                    key={idx}
                    variant="outline"
                    className="px-3 py-1.5 text-xs font-medium"
                    style={{
                      backgroundColor: `${selectedChar.color}10`,
                      borderColor: `${selectedChar.color}30`,
                      color: selectedChar.color,
                    }}
                  >
                    <span className="mr-1">{task.icon}</span>
                    {task.label}
                  </Badge>
                ))}
              </div>
            </div>

            <div
              className="flex min-h-0 flex-1 flex-col rounded-xl p-4"
              style={{ backgroundColor: `${selectedChar.color}08` }}
            >
              <CharacterWorkLog character={selectedChar} />
            </div>
          </div>
        </div>

        <Button
          variant="outline"
          size="icon"
          onClick={handleNext}
          className="hidden size-12 shrink-0 rounded-full bg-background shadow-lg hover:bg-muted sm:flex"
        >
          <ChevronRight className="size-6" />
        </Button>
      </div>
    </div>
  );
}

// ─── AI Character Card ─── //

function AICharacterCard({
  character,
  onClick,
}: {
  character: AICharacter;
  onClick: () => void;
}) {
  return (
    <Card
      className="group relative flex cursor-pointer flex-col overflow-hidden py-5 transition-all duration-300 hover:shadow-lg"
      onClick={onClick}
    >
      {character.name === "Heather" && (
        <div className="pointer-events-none absolute inset-0 z-50 flex items-center justify-center bg-muted/50 backdrop-blur-sm">
          <span className="mt-20 text-lg font-semibold text-muted-foreground">준비중</span>
        </div>
      )}
      <CardContent className="flex flex-1 flex-col items-center gap-1 p-0 px-5">
        <Avatar className="mb-3 size-20 border-2" style={{ borderColor: character.color }}>
          <AvatarImage src={character.profileImage} alt={character.name} className="object-cover" />
          <AvatarFallback>{character.name[0]}</AvatarFallback>
        </Avatar>
        <h3 className="text-base font-bold">{character.name}</h3>
        <p className="text-xs text-muted-foreground">
          {character.role} · {character.roleKo}
        </p>
        <p className="my-2 line-clamp-2 text-center text-sm">
          &ldquo;{character.greeting}&rdquo;
        </p>
        <div className="mb-3 flex w-full flex-wrap justify-center gap-1.5">
          {character.tasks.slice(0, 2).map((task) => (
            <Badge
              key={task.label}
              variant="outline"
              className="text-xs"
              style={{
                backgroundColor: `${character.color}10`,
                borderColor: `${character.color}30`,
                color: character.color,
              }}
            >
              <span className="mr-1">{task.icon}</span>
              {task.label}
            </Badge>
          ))}
        </div>
        <Button
          variant="outline"
          size="sm"
          className="mt-auto w-full group-hover:border-primary group-hover:text-primary"
        >
          더 알아보기
        </Button>
      </CardContent>
    </Card>
  );
}

// ─── AI Character Carousel ─── //

function AICharacterCarousel({
  characters,
  onCharacterClick,
}: {
  characters: AICharacter[];
  onCharacterClick: (character: AICharacter) => void;
}) {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    align: "start",
    containScroll: "trimSnaps",
    dragFree: true,
  });
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(false);

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setCanScrollPrev(emblaApi.canScrollPrev());
    setCanScrollNext(emblaApi.canScrollNext());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    onSelect();
    emblaApi.on("select", onSelect);
    emblaApi.on("reInit", onSelect);
    return () => {
      emblaApi.off("select", onSelect);
      emblaApi.off("reInit", onSelect);
    };
  }, [emblaApi, onSelect]);

  return (
    <div className="relative lg:hidden">
      {canScrollPrev && (
        <Button
          variant="outline"
          size="icon"
          onClick={scrollPrev}
          className="absolute left-0 top-1/2 z-10 size-10 -translate-y-1/2 rounded-full bg-background/90 shadow-md hover:bg-background"
        >
          <ChevronLeft className="size-5" />
        </Button>
      )}
      {canScrollNext && (
        <Button
          variant="outline"
          size="icon"
          onClick={scrollNext}
          className="absolute right-0 top-1/2 z-10 size-10 -translate-y-1/2 rounded-full bg-background/90 shadow-md hover:bg-background"
        >
          <ChevronRight className="size-5" />
        </Button>
      )}
      <div className="-mx-4 overflow-hidden px-4" ref={emblaRef}>
        <div className="flex gap-5">
          {characters.map((character) => (
            <div key={character.id} className="w-[280px] shrink-0">
              <AICharacterCard character={character} onClick={() => onCharacterClick(character)} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── Main Showcase ─── //

type ViewMode = "showcase" | "survey";

export default function Showcase() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [videoOpacity, setVideoOpacity] = useState(1);
  const [isSidebarExpanded, setIsSidebarExpanded] = useState(true);

  const { projects, hydrated, hydrate, deleteProject } = useProjectStore();
  const [dialogOpen, setDialogOpen] = useState(false);

  const [viewMode, setViewMode] = useState<ViewMode>("showcase");
  const [surveyData, setSurveyData] = useState<Survey | null>(null);

  useEffect(() => {
    hydrate();
  }, [hydrate]);

  // Video playback speed and fade effect
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    video.playbackRate = 0.95;

    const handleTimeUpdate = () => {
      const duration = video.duration;
      const currentTime = video.currentTime;
      const fadeDuration = 1;

      if (currentTime > duration - fadeDuration) {
        const fadeProgress = (duration - currentTime) / fadeDuration;
        setVideoOpacity(fadeProgress);
      } else if (currentTime < fadeDuration) {
        const fadeProgress = currentTime / fadeDuration;
        setVideoOpacity(fadeProgress);
      } else {
        setVideoOpacity(1);
      }
    };

    video.addEventListener("timeupdate", handleTimeUpdate);
    return () => video.removeEventListener("timeupdate", handleTimeUpdate);
  }, []);

  const [idea, setIdea] = useState("");
  const [selectedCharacter, setSelectedCharacter] = useState<AICharacter | null>(null);

  const handleCharacterClick = useCallback((character: AICharacter) => {
    setSelectedCharacter(character);
  }, []);

  const handleIdeaSubmit = useCallback((text: string) => {
    if (!text.trim()) return;
    const survey = generateSurvey(text.trim());
    setSurveyData(survey);
    setViewMode("survey");
    setIdea("");
  }, []);

  const handleSurveyBack = useCallback(() => {
    setViewMode("showcase");
    setSurveyData(null);
  }, []);

  const handleNavigate = useCallback((id: string) => {
    window.location.href = `/project/${id}`;
  }, []);

  const handleDelete = useCallback(
    (id: string) => {
      deleteProject(id);
    },
    [deleteProject],
  );

  const handleCreated = useCallback((id: string) => {
    window.location.href = `/project/${id}`;
  }, []);

  const handleNewProject = useCallback(() => {
    setDialogOpen(true);
  }, []);

  if (!hydrated) {
    return (
      <div className="flex h-full items-center justify-center">
        <span className="animate-pulse text-sm text-muted-foreground">불러오는 중...</span>
      </div>
    );
  }

  return (
    <>
      <SidebarProvider
        open={isSidebarExpanded}
        onOpenChange={setIsSidebarExpanded}
        className="h-full w-full"
      >
        <ProjectListSidebar
          projects={projects}
          onNavigate={handleNavigate}
          onDelete={handleDelete}
          onNewProject={handleNewProject}
        />

        <SidebarInset className="flex w-full flex-1 flex-col overflow-y-auto bg-background">
          {viewMode === "survey" && surveyData ? (
            <SurveyView survey={surveyData} onBack={handleSurveyBack} />
          ) : (
          <>
          {/* Hero Section */}
          <section className="relative flex w-full min-h-[750px] items-center pb-60 sm:min-h-[850px]">
            {/* Background Video */}
            <div className="absolute inset-0 h-[calc(100%+200px)]">
              <video
                ref={videoRef}
                autoPlay
                loop
                muted
                playsInline
                className="absolute inset-0 size-full object-cover transition-opacity duration-300"
                style={{ opacity: videoOpacity }}
              >
                <source src="/plaimaker/plaimaker_background.mp4" type="video/mp4" />
              </video>
              <div className="pointer-events-none absolute inset-0 bg-background/30" />
              <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-48 bg-gradient-to-t from-background to-transparent" />
            </div>

            {/* Content */}
            <div className="relative z-10 mx-auto w-full max-w-[1440px] px-4 py-8 sm:px-6 sm:py-12">
              <div className="mb-6 text-center sm:mb-8">
                <Badge variant="purple-border" className="mb-4">
                  <Sparkles className="mr-1 size-3.5" />
                  PLAI MAKER
                </Badge>
                <h3 className="px-4 text-[28px] font-semibold leading-[1.4] tracking-[-0.5px] text-foreground sm:px-0 sm:text-[36px]">
                  플레이메이커와 함께
                  <br />
                  나만의 AI앱을 만들어보세요
                </h3>
              </div>
              <div className="mx-auto w-full max-w-2xl">
                <ShowcaseChatInput value={idea} onChange={setIdea} onSubmit={handleIdeaSubmit} />
              </div>
            </div>
          </section>

          {/* Content Section */}
          <section className="relative z-10 -mt-60 w-full bg-transparent pb-16">
            <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-[40px]">
              <div className="rounded-3xl bg-muted/50 p-12 shadow-sm">
                {/* AI Team Section */}
                <div id="service-intro" className="mb-20">
                  <div className="mb-8 flex flex-col items-start">
                    <h2 className="text-[20px] font-semibold leading-[28px] tracking-[-0.3px] text-foreground md:text-[22px]">
                      나만의 AI팀, PLAI MAKER
                    </h2>
                    <p className="mt-2 max-w-[600px] text-sm leading-[22px] text-foreground/70">
                      당신의 아이디어가 실현되도록 기획·디자인·개발까지 플레이메이커가 함께해요.
                    </p>
                  </div>

                  {/* Desktop: 4 cards in a row */}
                  <div className="hidden gap-5 lg:grid lg:grid-cols-4">
                    {aiCharacters.map((character) => (
                      <AICharacterCard
                        key={character.id}
                        character={character}
                        onClick={() => handleCharacterClick(character)}
                      />
                    ))}
                  </div>

                  {/* Mobile/Tablet Carousel */}
                  <AICharacterCarousel
                    characters={aiCharacters}
                    onCharacterClick={handleCharacterClick}
                  />
                </div>

                {/* Get Inspired Section */}
                <div>
                  <div className="mb-8 flex flex-col items-start">
                    <h2 className="text-[20px] font-semibold leading-[28px] tracking-[-0.3px] text-foreground md:text-[22px]">
                      어떤 앱을 만들까 고민 중이신가요?
                    </h2>
                    <p className="mt-2 text-sm leading-[22px] text-foreground/70">
                      실제 성공 사례와 활용 가이드를 통해 영감을 얻고, 당신만의 AI 앱 아이디어를 구체화해보세요.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                    <Card className="flex flex-col py-6 transition-all duration-300 hover:shadow-lg">
                      <CardContent className="flex flex-1 flex-col items-center gap-3 text-center">
                        <div className="flex size-12 items-center justify-center rounded-full bg-primary">
                          <Sparkles className="size-6 text-primary-foreground" />
                        </div>
                        <div className="flex flex-1 flex-col gap-2">
                          <h4 className="text-lg font-bold">쇼케이스</h4>
                          <p className="text-sm leading-relaxed text-muted-foreground">
                            실제 동료들이 플레이메이커로 만든 다양한 앱을 둘러보고 영감을 얻어보세요
                          </p>
                        </div>
                        <Button className="group mt-auto w-full">
                          둘러보기
                          <ArrowRight className="ml-2 size-4 transition-transform group-hover:translate-x-1" />
                        </Button>
                      </CardContent>
                    </Card>

                    <Card className="flex flex-col py-6 transition-all duration-300 hover:shadow-lg">
                      <CardContent className="flex flex-1 flex-col items-center gap-3 text-center">
                        <div className="flex size-12 items-center justify-center rounded-full bg-amber-500">
                          <ArrowRight className="size-6 text-white" />
                        </div>
                        <div className="flex flex-1 flex-col gap-2">
                          <h4 className="text-lg font-bold">미소 블로그</h4>
                          <p className="text-sm leading-relaxed text-muted-foreground">
                            AI 협업 성공 사례와 실무 활용 팁을 블로그에서 확인하세요
                          </p>
                        </div>
                        <Button className="group mt-auto w-full bg-amber-500 hover:bg-amber-600">
                          블로그 보기
                          <ArrowRight className="ml-2 size-4 transition-transform group-hover:translate-x-1" />
                        </Button>
                      </CardContent>
                    </Card>

                    <Card className="flex flex-col py-6 transition-all duration-300 hover:shadow-lg">
                      <CardContent className="flex flex-1 flex-col items-center gap-3 text-center">
                        <div className="flex size-12 items-center justify-center rounded-full bg-cyan-500">
                          <ArrowRight className="size-6 text-white" />
                        </div>
                        <div className="flex flex-1 flex-col gap-2">
                          <h4 className="text-lg font-bold">학습하기</h4>
                          <p className="text-sm leading-relaxed text-muted-foreground">
                            플레이메이커 기능과 AI 팀 활용법을 상세 가이드로 배워보세요
                          </p>
                        </div>
                        <Button className="group mt-auto w-full bg-cyan-500 hover:bg-cyan-600">
                          가이드 보기
                          <ArrowRight className="ml-2 size-4 transition-transform group-hover:translate-x-1" />
                        </Button>
                      </CardContent>
                    </Card>
                  </div>
                </div>
              </div>
            </div>
          </section>
          </>
          )}
        </SidebarInset>

        {/* Character Modal */}
        {selectedCharacter && (
          <CharacterModal
            character={selectedCharacter}
            characters={aiCharacters}
            open={!!selectedCharacter}
            onClose={() => setSelectedCharacter(null)}
          />
        )}
      </SidebarProvider>

      <NewProjectDialog open={dialogOpen} onOpenChange={setDialogOpen} onCreated={handleCreated} />
    </>
  );
}
