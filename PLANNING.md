# FlowSketch — MVP 기획서

## 한 줄 정의

**구조화된 JSON 데이터를 자동 레이아웃 플로우 차트로 렌더링하는 도구**

MVP에서는 LLM 연동 없이 샘플 데이터로 차트 렌더링 파이프라인을 완성한다.

---

## 핵심 흐름 (MVP)

```
샘플 JSON 데이터 선택 → 자동 레이아웃 차트로 렌더링
```

이게 전부다. 드래그 없음, 수동 배치 없음. 마인드맵처럼 자동으로 뻗어나가는 구조.

---

## 화면 구성

단 2개 화면.

### 1. 홈 (프로젝트 목록)

```
┌─────────────────────────────────────────────┐
│  FlowSketch                  [새 프로젝트]    │
├─────────────────────────────────────────────┤
│                                             │
│  ┌───────────┐  ┌───────────┐               │
│  │ 쇼핑몰     │  │ 온보딩     │               │
│  │ 회원가입    │  │ 플로우     │               │
│  │ 5개 스텝   │  │ 8개 스텝   │               │
│  └───────────┘  └───────────┘               │
│                                             │
└─────────────────────────────────────────────┘
```

- 프로젝트 카드 목록 (이름, 스텝 수, 최근 수정일)
- 새 프로젝트 생성 → 샘플 데이터 중 하나를 선택하여 생성
- 프로젝트 삭제
- 클릭 시 캔버스로 이동

### 2. 캔버스 (핵심 화면)

```
┌─────────────────────────────────────────────────┐
│  < 홈  │  쇼핑몰 회원가입           [PNG 내보내기] │
├─────────────────────────────────────────────────┤
│                                                 │
│         ┌────────────┐                          │
│         │ 🟣 앱 실행  │                          │
│         └─────┬──────┘                          │
│               ↓                                 │
│         ┌────────────┐                          │
│         │ 랜딩 페이지  │                          │
│         └──┬─────┬───┘                          │
│          ↙        ↘                             │
│   ┌─────────┐  ┌──────────┐                     │
│   │이메일 가입│  │ 소셜 로그인│                     │
│   └────┬────┘  └─────┬────┘                     │
│          ↘        ↙                             │
│         ┌────────────┐                          │
│         │ 🟣 가입 완료 │                          │
│         └────────────┘                          │
│                                                 │
│                          [−] 100% [+] [Fit]     │
└─────────────────────────────────────────────────┘
```

- 상단 바: 홈으로 돌아가기, 프로젝트 이름, PNG 내보내기 버튼
- 캔버스: React Flow 기반 자동 레이아웃 차트 (전체 화면)
- 노드 클릭 시 상세 정보 팝오버 (설명 표시)
- 하단 컨트롤: 줌 인/아웃, Fit to view

---

## JSON 데이터 구조

이 구조가 곧 차트의 데이터 모델이다. 추후 LLM이 이 포맷으로 출력하게 된다.

```jsonc
{
  "title": "쇼핑몰 회원가입",
  "description": "신규 사용자의 회원가입 흐름",
  "sections": [
    {
      "id": "s1",
      "name": "진입",
      "steps": [
        {
          "id": "step-1",
          "type": "start",
          "label": "앱 실행",
          "description": "사용자가 앱을 처음 실행한다"
        },
        {
          "id": "step-2",
          "type": "screen",
          "label": "랜딩 페이지",
          "description": "로그인/회원가입 선택 화면"
        }
      ]
    },
    {
      "id": "s2",
      "name": "인증",
      "steps": [
        {
          "id": "step-3",
          "type": "action",
          "label": "이메일 가입",
          "description": "이메일과 비밀번호를 입력한다"
        },
        {
          "id": "step-4",
          "type": "action",
          "label": "소셜 로그인",
          "description": "카카오/구글 계정으로 인증한다"
        }
      ]
    },
    {
      "id": "s3",
      "name": "완료",
      "steps": [
        {
          "id": "step-5",
          "type": "end",
          "label": "가입 완료",
          "description": "환영 메시지와 함께 홈으로 이동"
        }
      ]
    }
  ],
  "connections": [
    { "from": "step-1", "to": "step-2" },
    { "from": "step-2", "to": "step-3", "label": "이메일 선택" },
    { "from": "step-2", "to": "step-4", "label": "소셜 선택" },
    { "from": "step-3", "to": "step-5" },
    { "from": "step-4", "to": "step-5" }
  ]
}
```

### 스텝 유형

| type | 의미 | 시각 표현 |
|------|------|----------|
| `start` | 흐름 시작 | `--primary` 배경의 짙은 노드 |
| `end` | 흐름 종료 | `--primary` 배경의 짙은 노드 |
| `screen` | 사용자가 보는 화면 | `--card` 배경 기본 노드 |
| `action` | 사용자가 하는 행동 | `--card` 배경 기본 노드 |
| `decision` | 분기 조건 | `--primary-light` 배경 강조 노드 |
| `system` | 시스템 자동 처리 | `--muted` 배경 노드 |

---

## 샘플 데이터셋

MVP에서 제공하는 프리셋 3종.

### 1. 쇼핑몰 회원가입

```
앱 실행 → 랜딩 페이지 → [이메일 가입 / 소셜 로그인] → 가입 완료
```

### 2. 상품 주문 흐름

```
상품 목록 → 상품 상세 → 장바구니 → 주문서 작성
→ [카드 결제 / 간편 결제] → 결제 처리(시스템) → 주문 완료
```

### 3. 비밀번호 재설정

```
로그인 실패 → 비밀번호 찾기 클릭 → 이메일 입력
→ 인증 메일 발송(시스템) → 메일 확인 → 새 비밀번호 입력 → 재설정 완료
```

---

## 기술 스택

| 기술 | 용도 |
|------|------|
| **Next.js (App Router)** | 프레임워크 |
| **React 19 + TypeScript** | UI |
| **Tailwind CSS v4 + shadcn/ui** | 스타일링 (`design-system/` 참조) |
| **React Flow (@xyflow/react)** | 차트 렌더링, 줌/팬, 미니맵 |
| **Dagre** | 자동 레이아웃 알고리즘 |
| **Zustand** | 전역 상태 (프로젝트 목록, 현재 차트) |

### React Flow 선택 이유

- 노드/엣지 렌더링 + 줌/팬 내장
- Dagre 연동으로 자동 배치 (수동 드래그 불필요)
- 커스텀 노드 컴포넌트로 디자인 시스템 적용 가능
- `toImage()` API로 PNG 내보내기 지원

---

## 페이지 라우팅

```
/                → 홈 (프로젝트 목록)
/project/[id]    → 캔버스 (차트 뷰)
```

---

## 데이터 저장

MVP는 서버 없이 **localStorage** 에 저장한다.

```typescript
interface Project {
  id: string;
  name: string;
  createdAt: string;
  updatedAt: string;
  flowData: FlowData;
}

interface FlowData {
  title: string;
  description: string;
  sections: Section[];
  connections: Connection[];
}

interface Section {
  id: string;
  name: string;
  steps: Step[];
}

interface Step {
  id: string;
  type: "start" | "end" | "screen" | "action" | "decision" | "system";
  label: string;
  description?: string;
}

interface Connection {
  from: string;
  to: string;
  label?: string;
}
```

---

## MVP 기능 체크리스트

| 기능 | 설명 |
|------|------|
| 프로젝트 생성 | 샘플 데이터 프리셋 선택하여 생성 |
| 프로젝트 삭제 | 카드에서 삭제 |
| JSON → 차트 렌더링 | React Flow + Dagre 자동 레이아웃 |
| 노드 스타일 분기 | 스텝 type별 다른 시각 표현 |
| 연결선 라벨 | 분기 조건 텍스트 표시 |
| 노드 클릭 → 상세 | 팝오버로 description 표시 |
| 줌/팬/Fit | React Flow 내장 컨트롤 |
| PNG 내보내기 | 차트를 이미지로 다운로드 |
| localStorage 저장 | 프로젝트 데이터 영속화 |

### 안 하는 것

- LLM 연동 (다음 단계)
- 채팅 UI (다음 단계)
- 드래그로 노드 이동
- 수동 연결선 편집
- 사용자 인증 / 서버 저장
- 공동 편집

---

## 디자인 방향

`design-system/STYLE_GUIDE.md`의 MISO 디자인 시스템을 따른다.

| 요소 | 적용 |
|------|------|
| 색상 | OKLCH 시맨틱 토큰 |
| 노드 기본 (screen/action) | `--card` 배경 + `--border` 테두리 |
| 노드 start/end | `--primary` 배경 + `--primary-foreground` 텍스트 |
| 노드 decision | `--primary-light` 배경 + `--primary` 테두리 |
| 노드 system | `--muted` 배경 + `--muted-foreground` 텍스트 |
| 연결선 | `--border` 색상 |
| 연결선 라벨 | `--muted-foreground` 텍스트, 작은 크기 |
| 캔버스 배경 | `--layout-bg` |
| 상단 바 | `--background` 배경 + `--border` 하단 테두리 |
