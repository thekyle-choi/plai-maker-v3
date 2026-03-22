# MISO Design System — Frontend Development Guide

이 프로젝트는 MISO 디자인 시스템을 기반으로 프론트엔드를 개발한다.
코드 품질은 시니어 프론트엔드 개발자(Eugene) 수준을 목표로 한다.

## 핵심 참조 파일

모든 디자인 시스템 파일은 `design-system/` 폴더에 위치한다.

| 파일 | 용도 |
|------|------|
| `design-system/STYLE_GUIDE.md` | 색상, 타이포, 간격, 컴포넌트 시각 규칙 전체 |
| `design-system/globals.css` | OKLCH 색상 변수 (라이트/다크 모드) |
| `design-system/tailwind.config.ts` | Tailwind 확장 (색상, 간격, 키프레임) |
| `design-system/components/*.tsx` | shadcn/ui 컴포넌트 레퍼런스 (58개) |
| `design-system/utils.ts` | `cn()` 유틸리티 |

코드 작성 전 반드시 `design-system/STYLE_GUIDE.md`를 읽고, 관련 컴포넌트 파일을 확인한다.

npm build를 하지말 것

---

## 기술 스택

| 기술 | 용도 |
|------|------|
| Next.js (App Router) | 프레임워크 |
| React 19 | UI — `use()` hook 지원 |
| TypeScript | 타입 안전성 |
| Tailwind CSS v4 | 스타일링 |
| shadcn/ui (New York) | UI 컴포넌트 |
| Radix UI | Headless UI 프리미티브 |
| CVA | 컴포넌트 변형 관리 |
| Zustand | 전역 상태 |
| React Query (TanStack) | 서버 상태 |
| motion/react | 애니메이션 |
| Lucide React | 아이콘 |
| Pretendard | 폰트 |

---

## 1. 파일 구조 & Import 규칙

### Import 순서 (CRITICAL)

```typescript
// 1. CSS (외부 라이브러리)
import "@library/style.css";

// 2. 외부 라이브러리 (그룹화, 한 패키지에서 여러 개 가져올 때 destructure)
import { motion, AnimatePresence } from "motion/react";
import { produce } from "immer";

// 3. React (훅 그룹화)
import React, { memo, useCallback, useEffect, useMemo, useRef, useState } from "react";

// 4. 아이콘 (알파벳 순, 그룹화)
import {
  ArrowUpIcon,
  CheckCircleIcon,
  XIcon,
} from "lucide-react";

// 5. UI 컴포넌트 (같은 경로끼리 그룹)
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

// 6. 상수 & 타입
import type { WorkflowResult } from "../types/workflow.type";
import { NODE_ICON } from "@/constants/workflow.constants";

// 7. 유틸리티
import { cn } from "@/lib/utils";

// 8. 커스텀 훅 (상대경로)
import { useWorkflow } from "../hook/useWorkflow";

// 9. 로컬 컴포넌트 (상대경로)
import LeftPanel from "./panel/LeftPanel";
```

### 네이밍 컨벤션

| 파일 유형 | 패턴 | 예시 |
|----------|------|------|
| 컴포넌트 | PascalCase | `BuildCompleteCard.tsx` |
| 훅 | `use-{feature}.ts` | `use-mobile.ts` |
| React Query | `{feature}-queries.ts` | `app-queries.ts` |
| API 서비스 | `{feature}.service.ts` | `workflow.service.ts` |
| 타입 | `{feature}.type.ts` | `workflow.type.ts` |
| 페이지 | `page.tsx` | Next.js App Router |

---

## 2. 컴포넌트 패턴

### 2.1 기본 구조

```typescript
// 헬퍼 함수는 컴포넌트 위에 선언 (순수 함수)
function formatDuration(ms: number): string {
  if (ms < 60_000) return `${Math.round(ms / 1000)}초`;
  const min = Math.floor(ms / 60_000);
  const sec = Math.round((ms % 60_000) / 1000);
  return sec > 0 ? `${min}분 ${sec}초` : `${min}분`;
}

// 내부 서브컴포넌트는 memo + displayName
const SummaryCard = memo(({ prd, result }: SummaryCardProps) => {
  return (/* JSX */);
});
SummaryCard.displayName = "SummaryCard";

// 메인 컴포넌트 — 로직 분기 담당
export const BuildCompleteCard = memo(({
  variant = "flow",
  ...props
}: BuildCompleteCardProps) => {
  if (variant === "flow") return <FlowCard {...props} />;
  return <SummaryCard {...props} />;
});
BuildCompleteCard.displayName = "BuildCompleteCard";
```

### 2.2 핵심 규칙

- **모든 컴포넌트는 `memo()`로 감싼다**
- **`displayName`을 항상 설정한다**
- 메인 export는 **로직 컴포넌트** (분기, 데이터 정규화), variant는 별도 컴포넌트
- **default export는 파일 맨 아래**

```typescript
// 파일 끝
export default React.memo(MyComponent);
```

### 2.3 Props 패턴

```typescript
// Props는 signature에서 바로 destructure + 기본값
const WorkflowChatInput = ({
  onSend,
  disabled,
  contextNodes = [],  // 기본값은 signature에서
  contextAddMode,
}: WorkflowChatInputProps) => {
  // 본문에서 재할당하지 않음
};

// Pass-through는 spread
export const Card = ({
  variant = "default",
  ...props  // 나머지를 자식에게 전달
}: CardProps) => {
  return <InternalCard variant={variant} {...props} />;
};
```

### 2.4 타입 정의

```typescript
// Props는 interface 또는 type 사용 — 프로젝트 내 혼용 허용
// JSDoc 코멘트로 복잡한 props 설명
interface BuildCompleteCardProps {
  /** PRD 문서 (요구사항 원본) */
  prd: PRDDocument;
  /** 워크플로우 생성 결과 */
  workflowResult?: WorkflowResult | null;
  /** 생성 소요 시간 (ms) */
  durationMs?: number | null;
  variant?: "summary" | "flow";
}

// 내부 타입은 컴포넌트 위에 정의
interface FlowStep {
  id: string;
  title: string;
  type: string;
}

// any 금지 — 명시적 타입 또는 Record<string, unknown> 사용
```

---

## 3. 상태 관리 패턴

### 3.1 useState — 단순 로컬 상태

```typescript
const [value, setValue] = useState("");
const [menuPosition, setMenuPosition] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
```

### 3.2 useRef — 명령형 추적 (애니메이션, 타이머, RAF, 이전 값)

```typescript
const started = useRef(false);
const prevIsStreamingRef = useRef(isStreaming);
const mouseRafRef = useRef<number | null>(null);
```

### 3.3 Derived Values — 단순 계산은 const, 새 객체 생성은 useMemo

```typescript
// const로 충분한 경우 (useMemo 불필요)
const hasFocusedNode = Boolean(focusedNode?.id);
const agentName = prd.agent_name || prd.title || "워크플로우";

// 새 객체/배열을 생성하는 경우 useMemo
const contextBadges = useMemo(
  () => contextNodes.map((node) => ({ id: node.id, label: node.name })),
  [contextNodes],
);
```

### 3.4 useCallback — 자식에게 전달하는 핸들러

```typescript
const handleSend = useCallback((sendType: "enter" | "click") => {
  const trimmed = value.trim();
  if (!trimmed) return;
  onSend(trimmed, sendType);
  setValue("");
}, [value, onSend]);
```

### 3.5 Zustand — 전역 상태 접근

```typescript
// 셀렉터 패턴
const appData = useStore((s) => s.appData);
const controlMode = useStore((s) => s.controlMode);

// 액션은 .getState()로 접근
const { setConfigActive } = workflowStore.getState();
```

### 3.6 Functional setState — 불필요한 리렌더 방지

```typescript
setEditorContentHeight((prev: number) =>
  prev === contentHeight ? prev : contentHeight,
);
```

---

## 4. useEffect 패턴

### 4.1 기본: cleanup 반환

```typescript
useEffect(() => {
  const timer = setTimeout(() => { /* ... */ }, delay);
  return () => clearTimeout(timer);
}, [delay]);
```

### 4.2 Ref guard — 루프 방지

```typescript
const syncingRef = useRef(false);

useEffect(() => {
  if (!editingNode || syncingRef.current) return;
  syncingRef.current = true;

  setNodes((currentNodes) =>
    currentNodes.map((node) =>
      node.id === editingNode.id ? { ...node, data: editingNode.data } : node
    )
  );

  requestAnimationFrame(() => { syncingRef.current = false; });
}, [editingNode]);
```

### 4.3 Cancelled flag — 비동기 정리

```typescript
useEffect(() => {
  let cancelled = false;

  void fetchData(id).then((data) => {
    if (cancelled) return;
    setResult(data);
  });

  return () => { cancelled = true; };
}, [id]);
```

### 4.4 이전 값 추적 — 상태 전환 감지

```typescript
const prevIsStreamingRef = useRef(isStreaming);

useEffect(() => {
  const wasStreaming = prevIsStreamingRef.current;
  prevIsStreamingRef.current = isStreaming;

  if (!wasStreaming || isStreaming) return;
  // 스트리밍이 끝난 시점에만 실행
}, [isStreaming]);
```

### 4.5 ResizeObserver

```typescript
useEffect(() => {
  if (!containerRef.current) return;

  const observer = new ResizeObserver((entries) => {
    for (const entry of entries) {
      const { inlineSize, blockSize } = entry.borderBoxSize[0];
      setWidth(inlineSize);
      setHeight(blockSize);
    }
  });
  observer.observe(containerRef.current);

  return () => observer.disconnect();
}, []);
```

### 4.6 Double RAF — 레이아웃 안정성

```typescript
useEffect(() => {
  let rafId = requestAnimationFrame(() => {
    resizeEditor();
    rafId = requestAnimationFrame(() => resizeEditor());
  });
  return () => cancelAnimationFrame(rafId);
}, [isMounted, value, resizeEditor]);
```

---

## 5. 이벤트 핸들러 패턴

### 5.1 키보드 — 타입 명시 + guard clause

```typescript
const handleKeyDown = (event: React.KeyboardEvent<HTMLTextAreaElement>) => {
  if (event.key === "Enter" && !event.shiftKey) {
    if (compositionInput.isComposing() || event.nativeEvent.isComposing) return;
    event.preventDefault();
    if (!disabled) handleSend("enter");
  }
};
```

### 5.2 복잡한 핸들러 — 상태 초기화 → guard → 로직

```typescript
const handlePaneClick = () => {
  // 1. 상태 초기화
  setMenuPosition({ x: 0, y: 0 });
  setContextShow(false);

  // 2. Guard clause
  if (wasConnectingRef.current) return;

  // 3. 로직 (setTimeout으로 비동기 flush)
  setTimeout(() => {
    saveStateWorkflow(false);
    setEditingNode(undefined);
    setConfigActive(false);
  }, 0);
};
```

### 5.3 Wrapping pattern — 기존 핸들러 확장

```typescript
const wrappedConnectStart: typeof handleNodeConnectStart = useCallback((...args) => {
  wasConnectingRef.current = true;
  handleNodeConnectStart(...args);
}, [handleNodeConnectStart]);
```

---

## 6. 조건부 렌더링 패턴

### 6.1 Early return

```typescript
if (!completionReport) return null;
```

### 6.2 복잡한 조건은 변수로 추출

```typescript
const circleColor = step.type === "start"
  ? "bg-primary/10 border-primary/30"
  : step.type === "end"
    ? "bg-[var(--success)]/10 border-[var(--success)]/30"
    : "bg-muted border-border/60";
```

### 6.3 다중 조건 && 체이닝

```typescript
{!isAgentBuildCompleted && !isWorkflowBuildCompleted && (
  <div className="flex w-full bg-background p-4">
    {/* 콘텐츠 */}
  </div>
)}
```

### 6.4 파생 Boolean + 조건부 렌더링

```typescript
const hasRenderableContent = selectableCount > 0;

{suggestion && hasRenderableContent && (
  <ReviewPanel suggestion={suggestion} />
)}
```

---

## 7. Tailwind 스타일링 규칙

### 7.1 OKLCH 색상 시스템 (CRITICAL)

```
1순위: 시맨틱 토큰  →  bg-primary, text-foreground, border-border
2순위: CSS 변수    →  bg-[var(--success)], text-[var(--app-workflow)]
3순위: OKLCH 직접  →  bg-[oklch(0.65_0.2_145)] (커스텀만)
```

**절대 금지:**
- `#FFFFFF`, `rgb()` 등 하드코딩 색상
- `dark:` prefix (CSS 변수가 자동 전환)
- 인라인 스타일 (`style={{}}`) — 동적 수치값 제외
- 새 CSS Module 파일

### 7.2 cn() 사용

```typescript
// 동적 클래스가 있을 때만 cn() 사용
<div className={cn(
  "inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg",
  bgClassName,
)} />

// 정적 클래스만이면 그냥 string
<span className="inline-flex items-center rounded-full border px-2 py-0.5 text-xs">
```

### 7.3 클래스 순서

```
layout → size → spacing → colors → typography → state → animation
```

```typescript
// 예시
"flex items-center gap-2 rounded-md border border-amber-200 bg-amber-50/80 px-3 py-2 text-xs text-amber-700"
//  ↑ layout          ↑ size    ↑ spacing  ↑ border/bg 색상            ↑ padding ↑ 텍스트
```

### 7.4 멀티라인 — 80자 초과 시

```typescript
<div
  className={cn(
    "flex size-7 shrink-0 items-center justify-center rounded-full border",
    circleColor,
  )}
>
```

### 7.5 Status/Warning 배너 — 명시적 다크 모드 허용

상태 표시 배너에서 amber, emerald 등 Tailwind 기본 색상 사용 시 `dark:` 허용:

```typescript
<div className="flex items-start gap-2 rounded-md border border-amber-200 bg-amber-50/80 px-3 py-2 text-xs text-amber-700 dark:border-amber-900/80 dark:bg-amber-950/40 dark:text-amber-300">
```

---

## 8. 애니메이션 패턴 (motion/react)

### 8.1 기본 — initial/animate

```typescript
<motion.div
  initial={{ opacity: 0, y: 10, scale: 0.98 }}
  animate={{ opacity: 1, y: 0, scale: 1 }}
  transition={{ duration: 0.35, ease: "easeOut" }}
  className="overflow-hidden rounded-xl border border-border/60 bg-gradient-to-b from-background to-muted/20 shadow-sm"
>
```

### 8.2 Staggered children

```typescript
{stats.map((stat, i) => (
  <motion.div
    key={stat.label}
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    transition={{ delay: 0.2 + i * 0.08 }}
    className="flex flex-col items-center gap-1 py-3"
  >
    {/* ... */}
  </motion.div>
))}
```

### 8.3 Spring — 아이콘/뱃지

```typescript
<motion.div
  initial={{ scale: 0 }}
  animate={{ scale: 1 }}
  transition={{ delay: 0.15, type: "spring", stiffness: 280, damping: 18 }}
/>
```

### 8.4 transformOrigin은 style prop

```typescript
<motion.div
  initial={{ scaleX: 0 }}
  animate={{ scaleX: 1 }}
  transition={{ delay: 0.05, duration: 0.3 }}
  style={{ transformOrigin: "left center" }}
  className="h-px flex-1 bg-border/60"
/>
```

### 8.5 AnimatePresence — 전환

```typescript
<AnimatePresence mode="wait">
  {variant === "flow" && <FlowCard key="flow" {...props} />}
  {variant === "summary" && <SummaryCard key="summary" {...props} />}
</AnimatePresence>
```

---

## 9. 데이터 정규화 패턴

### 9.1 Immer produce() — 복잡한 뮤테이션

```typescript
const normalizeData = (data: RawResponse): RawResponse =>
  produce(data, (draft) => {
    // 기본값 보장
    if (!Array.isArray(draft.items)) {
      draft.items = [];
    }

    // 타입별 정규화
    draft.nodes?.forEach((node) => {
      if (node?.data?.type !== "template") return;
      const tplData = node.data as Record<string, unknown>;

      if (typeof tplData.template !== "string") {
        tplData.template = "";
      }
    });
  });
```

### 9.2 Signature 기반 변경 감지

```typescript
const buildSignature = (graph: GraphData) =>
  JSON.stringify({
    nodes: (graph.nodes || []).map((node) => ({
      id: node.id,
      x: node.position?.x ?? null,
      y: node.position?.y ?? null,
    })),
    edges: (graph.edges || []).map((edge) => ({
      id: edge.id,
      source: edge.source,
      target: edge.target,
    })),
  });

// 비교
if (fetchedSignature === pendingSignature) {
  // 동일 — 서버 데이터 사용
} else {
  // 충돌 — 해결 로직
}
```

### 9.3 Identity 보존 패싱

```typescript
const createKeyValuePair = (key = "", value = ""): KeyValuePair => ({
  id: uniqueId("pair-"),
  key,
  value,
});

const getPairSignature = ({ key, value }: Pick<KeyValuePair, "key" | "value">) =>
  `${key}\u0000${value}`;

// Re-parse with identity preservation
setItems((prev) => {
  const parsed = parseData(rawData, prev);
  return parsed.length === 0 ? [createKeyValuePair()] : parsed;
});
```

---

## 10. 헬퍼 함수 규칙

### 10.1 순수 함수 — 컴포넌트 외부, 파일 상단

```typescript
// 명시적 반환 타입
function extractNodeCount(result: WorkflowResult | null | undefined): number {
  const graph = result?.graph;
  return graph?.nodes?.length ?? 0;
}

// 타입 안전한 변환
function toDisplayText(value: unknown, fallback = ""): string {
  if (typeof value === "string") return value.trim() || fallback;
  if (typeof value === "number" || typeof value === "boolean") return String(value);
  return fallback;
}
```

### 10.2 로직 추출 → 재사용

```typescript
// Inline useMemo에서 추출하여 export 가능한 함수로
const buildSectionStats = (
  effectiveSelection: Selection,
  selection: Selection,
) => { /* ... */ };

// 외부 사용
export const getSelectableCount = (suggestion: Suggestion | null) => {
  const effective = getEffectiveSelection(suggestion);
  return buildSectionStats(effective, createEmpty()).filter(s => s.selectable).length;
};

// 컴포넌트 내부
const sectionStats = useMemo(
  () => buildSectionStats(effectiveSelection, selection),
  [effectiveSelection, selection],
);
```

---

## 11. 에러 핸들링

### 11.1 UI에서는 try/catch 대신 Toast

```typescript
const handleSave = async () => {
  const result = await saveWork();
  if (result.code !== 200) {
    Toast.notify({ message: result.message, type: "error" });
    return;
  }
  await refetch();
};
```

### 11.2 Console.error — 컨텍스트 접두어

```typescript
console.error("[AdvancedChatPage] Failed to load draft:", error);
```

### 11.3 프로덕션 코드에 console.log 금지

---

## 12. 접근성

- 버튼에 `type="button"` 명시 (form submit 방지)
- 아이콘 버튼에 `aria-label` 필수
- 입력 필드에 placeholder 또는 label 제공
- 포커스 링: `focus-visible:ring-[3px] focus-visible:ring-ring/50`

---

## 13. 컴포넌트 사용 규칙

### 13.1 Button

```typescript
import { Button } from "@/components/ui/button";

<Button>저장</Button>                               // default/default
<Button variant="outline" size="sm">취소</Button>   // outline/sm
<Button variant="ghost" size="icon"><XIcon /></Button>
<Button variant="destructive">삭제</Button>
```

6 variants: `default` | `outline` | `secondary` | `ghost` | `destructive` | `link`
8 sizes: `xs` | `sm` | `default` | `lg` | `icon` | `icon-xs` | `icon-sm` | `icon-lg`

### 13.2 Badge

```typescript
import { Badge } from "@/components/ui/badge";

<Badge>활성</Badge>
<Badge variant="destructive">오류</Badge>
<Badge variant="muted">비활성</Badge>
```

9 variants: `default` | `secondary` | `destructive` | `outline` | `accent` | `accent-primary` | `muted` | `white-purple` | `purple-border`

### 13.3 Dialog

```typescript
<Dialog open={open} onOpenChange={setOpen}>
  <DialogContent>
    <DialogHeader>
      <DialogTitle>제목</DialogTitle>
      <DialogDescription>설명</DialogDescription>
    </DialogHeader>
    <div>내용</div>
    <DialogFooter>
      <Button variant="outline">취소</Button>
      <Button>확인</Button>
    </DialogFooter>
  </DialogContent>
</Dialog>
```

### 13.4 Input / Textarea

```typescript
<Input placeholder="이메일 입력" />
<Textarea placeholder="메시지를 입력하세요" rows={4} />
```

### 13.5 Toast (Sonner)

```typescript
import { toast } from "sonner";

toast.success("저장되었습니다");
toast.error("오류가 발생했습니다");
toast.loading("처리 중...");
```

### 13.6 Loading States

```typescript
import { Spinner } from "@/components/ui/spinner";
import { Skeleton } from "@/components/ui/skeleton";

<Spinner className="size-6" />
<Skeleton className="h-4 w-[200px]" />
```

### 13.7 Empty State

```typescript
import { Empty } from "@/components/ui/empty";

<Empty>
  <Empty.Icon>{/* 아이콘 */}</Empty.Icon>
  <Empty.Title>데이터가 없습니다</Empty.Title>
  <Empty.Description>새 항목을 추가해보세요.</Empty.Description>
</Empty>
```

### 13.8 앱 타입 아이콘

```typescript
<div className="icon-mask icon-mask-workflow size-4 text-app-workflow" />
<div className="icon-mask icon-mask-agent size-4 text-app-agent" />
```

---

## 14. Do's & Don'ts

### Do:

- 모든 컴포넌트를 `memo()`로 감싼다
- `displayName`을 설정한다
- Props는 signature에서 destructure한다
- 순수 헬퍼 함수를 컴포넌트 외부에 둔다
- `cn()`으로 동적 클래스를 합성한다
- 시맨틱 색상 토큰을 우선 사용한다
- `useRef`로 명령형 추적한다 (타이머, RAF, 이전 값)
- `useCallback`은 자식에게 전달하는 핸들러에만 사용한다
- 반응형 디자인을 모바일 퍼스트로 작성한다
- `type="button"`과 `aria-label`을 항상 명시한다
- Amplitude 이벤트를 자동으로 추가하지 않는다 (사용자 명시 요청 시에만)

### Don't:

- `any` 타입을 사용하지 않는다
- `console.log`를 프로덕션 코드에 남기지 않는다
- 하드코딩된 색상값 (`#FFFFFF`, `rgb()`)을 사용하지 않는다
- `dark:` prefix를 사용하지 않는다 (상태 배너 예외)
- 인라인 스타일을 사용하지 않는다 (동적 수치값 예외)
- 새 CSS Module을 생성하지 않는다
- UI 공통 컴포넌트를 임의 수정하지 않는다
- 단순 파생값에 `useMemo`를 사용하지 않는다
- `eslint-disable`로 의존성을 무시하지 않는다
