# 설문 폼 전환 기능 기획서

## 1. 개요

Showcase 첫 화면에서 사용자가 채팅 입력(아이디어)을 제출하면, **설문 폼 화면**으로 전환된다.
사용자의 아이디어를 기반으로 AI가 맞춤형 설문을 생성하고, 사용자가 답변하면 이를 토대로 시스템 기획서(FlowData)를 자동 생성한다.

### 화면 구조

```
┌─────────────────────────────────────────────────────┐
│  GNB Header (MISO 로고 + PLAI MAKER)                │
├────────┬────────────────────┬───────────────────────┤
│        │                    │                       │
│  좌측  │   설문 폼 (Left)   │  기획서 패널 (Right)  │
│ 사이드 │                    │                       │
│  바    │  - 질문 1: 드롭다운 │  "기획서 준비중..."   │
│        │  - 질문 2: 체크박스 │   로딩 애니메이션     │
│ (프로  │  - 질문 3: 체크박스 │                       │
│  젝트  │  - 질문 4: 텍스트   │   → 완료 시:         │
│  리스트)│  - ...             │   기획서 미리보기     │
│        │                    │   + "프로젝트 생성"   │
│        │  [제출 버튼]       │     버튼              │
│        │                    │                       │
├────────┴────────────────────┴───────────────────────┤
```

---

## 2. 화면 전환 플로우

```
Showcase (첫 화면)
    │
    │  사용자가 채팅 입력 후 제출
    │  예: "뉴스 스크래핑 챗봇을 만들고 싶어"
    │
    ▼
Survey 화면 (설문 폼)
    │
    │  좌측: AI가 생성한 맞춤 설문 5~7개 질문
    │  우측: "기획서 준비중" 대기 상태
    │
    │  사용자가 설문 작성 후 "기획서 생성" 클릭
    │
    ▼
기획서 생성 중 (로딩)
    │
    │  좌측: 설문 답변 요약 (읽기 전용)
    │  우측: 로딩 → 기획서 미리보기
    │
    ▼
기획서 완료
    │
    │  우측: FlowData 기반 기획서 미리보기
    │  "프로젝트로 저장" 버튼
    │
    ▼
프로젝트 캔버스 (/project/[id])
```

---

## 3. 설문 폼 상세 설계

### 3.1 설문 데이터 모델

```typescript
// src/types/survey.ts

/** 질문 타입 */
type QuestionType = "select" | "multiselect" | "text";

/** 개별 질문 */
interface SurveyQuestion {
  id: string;
  /** 질문 번호 (1부터 시작) */
  order: number;
  /** 질문 제목 */
  title: string;
  /** 질문 설명 (부제) */
  description: string;
  /** 질문 타입 */
  type: QuestionType;
  /** 필수 여부 */
  required: boolean;
  /** 선택지 (select, multiselect 전용) */
  options?: string[];
  /** "Custom input" 옵션 포함 여부 (multiselect 전용) */
  allowCustom?: boolean;
}

/** 설문 전체 */
interface Survey {
  /** 사용자가 입력한 원본 아이디어 */
  idea: string;
  /** AI가 생성한 질문 목록 */
  questions: SurveyQuestion[];
}

/** 사용자 답변 */
interface SurveyAnswers {
  /** questionId → 답변 값 */
  [questionId: string]: string | string[];
}
```

### 3.2 질문 유형별 UI

| 타입 | UI 컴포넌트 | 설명 |
|------|-----------|------|
| `select` | 드롭다운 (Select) | 단일 선택. "Select an option." placeholder |
| `multiselect` | 체크박스 리스트 | 복수 선택 가능. "(중복 선택 가능)" 안내 |
| `text` | Textarea | 자유 입력. 최소 2줄 |

### 3.3 기본 설문 템플릿 (하드코딩)

초기 버전에서는 AI 생성 없이, 사용자 아이디어에 따라 고정된 설문을 노출한다.

```typescript
// src/data/survey-template.ts

function generateSurvey(idea: string): Survey {
  return {
    idea,
    questions: [
      {
        id: "q1",
        order: 1,
        title: `${extractAppName(idea)}의 주요 대상 사용자는 누구인가요?`,
        description: "이 서비스가 가장 큰 가치를 제공할 사용자는 누구라고 생각하십니까?",
        type: "select",
        required: true,
        options: [
          "일반 소비자 (B2C)",
          "기업 내부 직원 (B2B 내부용)",
          "외부 기업 고객 (B2B 외부용)",
          "개발자 / 기술팀",
          "경영진 / 의사결정자",
          "기타",
        ],
      },
      {
        id: "q2",
        order: 2,
        title: `이 서비스가 해결하고자 하는 핵심 문제 또는 달성하고자 하는 주요 목표는 무엇인가요?`,
        description: "이 서비스를 통해 사용자가 어떤 어려움을 해소하거나 어떤 이점을 얻을 수 있을까요? (중복 선택 가능)",
        type: "multiselect",
        required: true,
        options: [
          "정보 탐색 시간 절약",
          "최신 뉴스 요약 및 브리핑",
          "특정 주제에 대한 정보 큐레이션",
          "데이터 기반 의사 결정 지원",
          "콘텐츠 접근성 향상",
        ],
        allowCustom: true,
      },
      {
        id: "q3",
        order: 3,
        title: `서비스에 포함되어야 할 핵심 기능은 무엇이라고 생각하시나요?`,
        description: "서비스가 사용자에게 제공할 주요 기능들을 선택해주세요. (중복 선택 가능)",
        type: "multiselect",
        required: true,
        options: [
          "키워드 기반 검색",
          "AI 요약 기능",
          "맞춤형 알림",
          "특정 소스 선택 및 필터링",
          "번역 기능",
          "아카이빙/저장",
        ],
        allowCustom: true,
      },
      {
        id: "q4",
        order: 4,
        title: "서비스의 주요 데이터 소스는 무엇인가요?",
        description: "서비스가 활용할 데이터의 출처를 선택해주세요. (중복 선택 가능)",
        type: "multiselect",
        required: true,
        options: [
          "공개 웹/API",
          "내부 데이터베이스",
          "사용자 입력 데이터",
          "외부 SaaS 연동",
          "파일 업로드 (CSV, PDF 등)",
        ],
        allowCustom: true,
      },
      {
        id: "q5",
        order: 5,
        title: "추가로 고려해야 할 사항이 있나요?",
        description: "보안, 성능, 연동, 디자인 등 특별히 중요한 요구사항이 있다면 자유롭게 작성해주세요.",
        type: "text",
        required: false,
      },
    ],
  };
}
```

---

## 4. 우측 패널 상세 설계

### 4.1 상태별 UI

| 상태 | UI | 설명 |
|------|-----|------|
| `idle` | "기획서 준비중" + 아이콘 | 설문 작성 중일 때 대기 상태 |
| `generating` | 로딩 스피너 + 진행 단계 텍스트 | 설문 제출 후 기획서 생성 중 |
| `complete` | 기획서 미리보기 + 저장 버튼 | 생성 완료 |
| `error` | 에러 메시지 + 재시도 버튼 | 생성 실패 |

### 4.2 idle 상태 레이아웃

```
┌─────────────────────────────┐
│                             │
│      📄 (문서 아이콘)        │
│                             │
│   기획서가 준비되고 있어요    │
│                             │
│   설문을 작성하면            │
│   AI가 맞춤 기획서를         │
│   자동으로 생성해요          │
│                             │
│   ┌───────────────────┐    │
│   │ ░░░░░░░░░░░░░░░░ │    │  ← 스켈레톤 프리뷰
│   │ ░░░░░░░░░░       │    │
│   │ ░░░░░░░░░░░░░    │    │
│   │                   │    │
│   │ ░░░░░░░░░░░░░░░░ │    │
│   │ ░░░░░░░░░░       │    │
│   └───────────────────┘    │
│                             │
└─────────────────────────────┘
```

### 4.3 complete 상태 레이아웃

```
┌─────────────────────────────┐
│  기획서 미리보기              │
│  ─────────────────────────  │
│                             │
│  📋 [프로젝트명]             │
│  [설명 텍스트]               │
│                             │
│  섹션 1: [섹션명]            │
│    • 단계 1 → 단계 2 → ...  │
│                             │
│  섹션 2: [섹션명]            │
│    • 단계 1 → 단계 2 → ...  │
│                             │
│  ─────────────────────────  │
│  [   프로젝트로 저장하기   ] │
└─────────────────────────────┘
```

---

## 5. 상태 관리

### 5.1 Showcase 뷰 모드

```typescript
// Showcase 컴포넌트 내부 상태

type ViewMode = "showcase" | "survey";

const [viewMode, setViewMode] = useState<ViewMode>("showcase");
const [submittedIdea, setSubmittedIdea] = useState<string>("");
const [surveyData, setSurveyData] = useState<Survey | null>(null);
```

### 5.2 설문 제출 흐름

```
1. 사용자 채팅 입력 → handleIdeaSubmit(text)
2. viewMode = "survey", submittedIdea = text
3. surveyData = generateSurvey(text) ← 템플릿 기반 생성
4. 설문 폼 렌더링
5. 사용자 답변 작성
6. "기획서 생성" 클릭 → generateFlowData(surveyData, answers)
7. 우측 패널: idle → generating → complete
8. "프로젝트로 저장" → createProject() → /project/[id] 이동
```

---

## 6. 파일 구조

```
src/
├── types/
│   └── survey.ts                    # Survey, SurveyQuestion, SurveyAnswers 타입
├── data/
│   └── survey-template.ts           # generateSurvey() 함수
├── lib/
│   └── generate-flowdata.ts         # 설문 답변 → FlowData 변환 로직
├── components/
│   └── plaimaker/
│       ├── Showcase.tsx             # viewMode 분기 추가 (showcase | survey)
│       ├── ShowcaseChatInput.tsx    # 기존 유지
│       ├── SurveyView.tsx          # 설문 폼 + 우측 패널 2-column 레이아웃
│       ├── SurveyForm.tsx          # 좌측 설문 폼 컴포넌트
│       ├── SurveyQuestion.tsx      # 개별 질문 렌더러 (select/multiselect/text)
│       └── DocumentPanel.tsx       # 우측 기획서 패널 (idle/generating/complete)
```

---

## 7. 컴포넌트 상세

### 7.1 SurveyView.tsx (2-column 레이아웃)

```
Props:
  - survey: Survey
  - onComplete: (flowData: FlowData) => void
  - onBack: () => void

레이아웃:
  <div className="flex flex-1 overflow-hidden">
    {/* 좌측: 설문 폼 (스크롤 가능) */}
    <div className="flex-1 overflow-y-auto border-r border-border">
      <SurveyForm ... />
    </div>

    {/* 우측: 기획서 패널 (고정) */}
    <div className="w-[480px] shrink-0">
      <DocumentPanel ... />
    </div>
  </div>
```

### 7.2 SurveyForm.tsx (좌측 설문 폼)

```
Props:
  - survey: Survey
  - answers: SurveyAnswers
  - onAnswerChange: (questionId, value) => void
  - onSubmit: () => void
  - submitting: boolean

레이아웃:
  - 상단: 사용자 아이디어 표시 (Badge)
  - 본문: 질문 목록 (SurveyQuestion 반복)
    - 각 질문 사이 구분선 (Separator)
  - 하단: "기획서 생성" 버튼 (sticky bottom)

스타일:
  - 최대 너비 max-w-2xl, 중앙 정렬
  - 배경: bg-background
  - 패딩: px-8 py-10
  - 질문 간격: space-y-10
```

### 7.3 SurveyQuestion.tsx (개별 질문)

```
Props:
  - question: SurveyQuestion
  - value: string | string[]
  - onChange: (value) => void

렌더링 분기:
  - type="select" → 드롭다운 (Popover + Command 패턴 or 네이티브 <select>)
    - placeholder: "Select an option."
    - ChevronDown 아이콘

  - type="multiselect" → 체크박스 리스트
    - 각 옵션: 체크박스 + 라벨
    - allowCustom=true 시: 마지막에 "Custom input" 체크박스 + 텍스트 입력
    - 체크박스 스타일:
      - 미선택: border-border rounded-sm
      - 선택: bg-primary border-primary + Check 아이콘

  - type="text" → Textarea
    - rows=3, resize-none
    - placeholder: "자유롭게 작성해주세요..."

질문 레이아웃:
  <div className="space-y-4">
    <div>
      <h3 className="text-base font-semibold text-foreground">
        {order}. {title} <span className="text-primary">*</span>
      </h3>
      <p className="mt-1 text-sm text-muted-foreground">{description}</p>
    </div>
    {/* 타입별 입력 UI */}
  </div>
```

### 7.4 DocumentPanel.tsx (우측 패널)

```
Props:
  - status: "idle" | "generating" | "complete" | "error"
  - flowData?: FlowData
  - onSave: () => void

상태별 렌더링:
  idle:
    - 중앙 정렬
    - FileText 아이콘 (size-12, text-muted-foreground/30)
    - "기획서가 준비되고 있어요" (font-semibold)
    - "설문을 작성하면 AI가 맞춤 기획서를 자동으로 생성해요" (text-muted-foreground)
    - 스켈레톤 프리뷰 (Skeleton 3~4줄)

  generating:
    - 중앙 정렬
    - Spinner 애니메이션
    - "기획서를 생성하고 있어요..."
    - 진행 단계 텍스트 (예: "섹션 구성 중...", "단계 연결 중...")

  complete:
    - 스크롤 가능한 기획서 미리보기
    - 프로젝트명 + 설명
    - 섹션별 단계 목록 (간소화)
    - 하단 sticky: "프로젝트로 저장하기" 버튼

스타일:
  - 배경: bg-muted/30
  - 패딩: p-8
  - 높이: h-full
```

---

## 8. 설문 → FlowData 변환 로직

### 8.1 변환 규칙

```typescript
// src/lib/generate-flowdata.ts

function generateFlowData(survey: Survey, answers: SurveyAnswers): FlowData {
  // 1. 아이디어에서 프로젝트명 추출
  const title = extractTitle(survey.idea);

  // 2. 설문 답변 기반으로 섹션/단계 구성
  // - q1 (대상 사용자) → 시작 단계에 반영
  // - q2 (핵심 문제) → 섹션 구분 기준
  // - q3 (핵심 기능) → 각 섹션의 단계로 변환
  // - q4 (데이터 소스) → 시스템 단계로 추가
  // - q5 (추가 사항) → description에 반영

  return {
    title,
    description: `${title} - AI 자동 생성 기획서`,
    sections: [...],
    connections: [...],
  };
}
```

### 8.2 섹션 생성 예시

사용자 입력: "뉴스 스크래핑 챗봇"

```
섹션 1: 데이터 수집
  - [start] 스케줄러 실행
  - [action] RSS 피드 수집
  - [action] 웹 크롤링

섹션 2: 데이터 처리
  - [system] 중복 검사
  - [decision] 카테고리 분류
  - [system] AI 요약 생성

섹션 3: 결과 전달
  - [action] DB 저장
  - [action] 알림 발송
  - [end] 완료
```

(초기 버전에서는 하드코딩된 FlowData 템플릿을 기반으로 설문 답변의 텍스트를 치환하는 방식으로 구현)

---

## 9. 인터랙션 상세

### 9.1 채팅 입력 → 설문 전환

- Showcase의 `handleIdeaSubmit` 수정
- `viewMode`를 `"survey"`로 전환
- 전환 시 SidebarInset 내부 콘텐츠만 교체 (사이드바, GNB 유지)

### 9.2 설문 폼 유효성 검사

- `required=true` 질문은 반드시 답변 필요
- 미답변 필수 질문이 있으면 "기획서 생성" 버튼 비활성화
- 미답변 질문에 빨간 테두리 + 안내 메시지

### 9.3 "기획서 생성" 클릭

- 우측 패널: idle → generating (1~2초 딜레이, setTimeout으로 시뮬레이션)
- FlowData 생성 완료 → complete 상태
- 미리보기 렌더링

### 9.4 "프로젝트로 저장하기" 클릭

- `useProjectStore().createProject(title, flowData)` 호출
- `window.location.href = /project/[id]` 이동

### 9.5 뒤로가기

- 설문 화면 상단에 "← 돌아가기" 버튼
- 클릭 시 viewMode를 "showcase"로 복원
- 작성 중인 답변은 유지하지 않음 (초기화)

---

## 10. 스타일 가이드

### 10.1 설문 폼 스타일 (첨부 스크린샷 참고)

- **질문 제목**: `text-base font-semibold text-foreground` + 필수 표시 `text-primary`
- **질문 설명**: `text-sm text-muted-foreground mt-1`
- **질문 간 구분**: `border-b border-border pb-8 mb-8` 또는 Separator
- **드롭다운**: 커스텀 Select 컴포넌트, `h-10 rounded-md border border-input`
- **체크박스**: `size-5 rounded-sm border-2 border-border` → 선택 시 `bg-primary border-primary`
- **체크박스 라벨**: `text-sm text-foreground ml-3`
- **Custom input**: 체크박스 + 인라인 텍스트 입력
- **배경**: 설문 영역 `bg-muted/30`, 폼 자체 `bg-background`

### 10.2 우측 패널 스타일

- 배경: `bg-muted/20`
- 아이콘: `text-muted-foreground/30`
- 텍스트: 중앙 정렬, 세로 중앙
- 스켈레톤: `Skeleton` 컴포넌트 활용

---

## 11. 구현 순서

| 순서 | 작업 | 예상 파일 |
|------|------|----------|
| 1 | Survey 타입 정의 | `src/types/survey.ts` |
| 2 | 설문 템플릿 데이터 생성 함수 | `src/data/survey-template.ts` |
| 3 | SurveyQuestion 컴포넌트 (select/multiselect/text) | `src/components/plaimaker/SurveyQuestion.tsx` |
| 4 | SurveyForm 컴포넌트 | `src/components/plaimaker/SurveyForm.tsx` |
| 5 | DocumentPanel 컴포넌트 (idle/generating/complete) | `src/components/plaimaker/DocumentPanel.tsx` |
| 6 | SurveyView 2-column 레이아웃 | `src/components/plaimaker/SurveyView.tsx` |
| 7 | Showcase에 viewMode 분기 추가 | `src/components/plaimaker/Showcase.tsx` 수정 |
| 8 | 설문 답변 → FlowData 변환 로직 | `src/lib/generate-flowdata.ts` |
| 9 | 프로젝트 저장 + 캔버스 이동 연동 | SurveyView 내부 |
