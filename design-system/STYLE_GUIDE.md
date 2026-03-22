# MISO Design System — Style Guide

> AI 친화적 시각 디자인 지침서.
> 이 문서는 MISO 프론트엔드의 **시각적 규칙**만 다룬다. 폴더 구조, import 경로, 상태 관리 등 개발 구조는 포함하지 않는다.

---

## 1. 색상 팔레트 (OKLCH)

모든 색상은 **OKLCH 색상 공간**으로 정의된다.

```
oklch(L C H / Alpha)
  L (Lightness) : 0.0 ~ 1.0
  C (Chroma)    : 0.0 ~ 0.4
  H (Hue)       : 0 ~ 360
  Alpha         : 0.0 ~ 1.0 (선택)
```

### 1.1 기본 색상 (Semantic Tokens)

| 토큰 | Light | Dark | 용도 |
|------|-------|------|------|
| `--background` | `oklch(1 0 0)` | `oklch(0.2 0.02 250)` | 페이지 배경 |
| `--layout-bg` | `oklch(0.9795 0.0054 274.97)` | `oklch(0.2 0.02 250)` | 레이아웃 배경 (연보라 회색) |
| `--foreground` | `oklch(0.15 0 0)` | `oklch(0.75 0 0)` | 기본 텍스트 |

### 1.2 Primary (보라색 계열)

| 토큰 | Light | Dark | 용도 |
|------|-------|------|------|
| `--primary` | `oklch(0.58 0.18 276)` | `oklch(0.50 0.06 276)` | 주요 CTA, 링크, 포커스 링 |
| `--primary-foreground` | `oklch(1 0 0)` | `oklch(0.95 0 0)` | Primary 위 텍스트 |
| `--primary-hover` | `oklch(0.48 0.18 276)` | `oklch(0.45 0.06 276)` | 호버 상태 |
| `--primary-light` | `oklch(0.58 0.18 276 / 0.25)` | `oklch(0.50 0.06 276 / 0.25)` | 약한 배경 강조 |

**투명도 변형:**

| 토큰 | Light | Dark | 용도 |
|------|-------|------|------|
| `--primary-10` | `oklch(0.58 0.18 276 / 0.1)` | `oklch(0.50 0.06 276 / 0.1)` | 호버 배경, 약한 강조 |
| `--primary-20` | `oklch(0.58 0.18 276 / 0.2)` | `oklch(0.50 0.06 276 / 0.2)` | 범위 선택 영역 |
| `--primary-30` | `oklch(0.58 0.18 276 / 0.3)` | `oklch(0.50 0.06 276 / 0.3)` | 포커스 보더 배경 |
| `--primary-50` | `oklch(0.58 0.18 276 / 0.5)` | `oklch(0.50 0.06 276 / 0.5)` | 중간 강조 |

### 1.3 Surface 색상

| 토큰 | Light | Dark | 용도 |
|------|-------|------|------|
| `--card` | `oklch(1 0 0)` | `oklch(0.23 0.02 250)` | 카드 배경 |
| `--card-foreground` | `oklch(0.15 0 0)` | `oklch(0.75 0 0)` | 카드 위 텍스트 |
| `--popover` | `oklch(1 0 0)` | `oklch(0.23 0.02 250)` | 팝오버/드롭다운 배경 |
| `--popover-foreground` | `oklch(0.15 0 0)` | `oklch(0.80 0 0)` | 팝오버 위 텍스트 |
| `--muted` | `oklch(0.96 0 0)` | `oklch(0.26 0.02 250)` | 비활성/약한 배경 |
| `--muted-foreground` | `oklch(0.55 0 0)` | `oklch(0.60 0.02 250)` | 부가 텍스트, 플레이스홀더 |
| `--accent` | `oklch(0.97 0 0)` | `oklch(0.3 0.02 250)` | 호버 강조 배경 |
| `--accent-foreground` | `oklch(0.2 0 0)` | `oklch(0.80 0 0)` | 강조 배경 위 텍스트 |
| `--secondary` | `oklch(0.68 0 0)` | `oklch(0.3 0.02 250)` | 보조 배경 |
| `--secondary-foreground` | `oklch(0.2 0 0)` | `oklch(0.80 0 0)` | 보조 배경 위 텍스트 |
| `--surface` | `oklch(0.98 0 0)` | `oklch(0.2 0 0)` | 코드 블록 배경 등 |
| `--footer` | `oklch(0.98 0 0)` | `oklch(0.1735 0.0166 244.83)` | 하단 푸터 |

### 1.4 Border & Input

| 토큰 | Light | Dark | 용도 |
|------|-------|------|------|
| `--border` | `oklch(0.91 0 0)` | `oklch(0.34 0.02 250)` | 기본 테두리 |
| `--input` | `oklch(0.87 0 0)` | `oklch(0.34 0.02 250)` | 입력 필드 테두리 |
| `--ring` | `oklch(0.58 0.18 276)` | `oklch(0.50 0.06 276)` | 포커스 링 |

### 1.5 상태 색상

| 토큰 | Light | Dark | 용도 |
|------|-------|------|------|
| `--success` | `oklch(0.65 0.2 145)` | `oklch(0.50 0.14 145)` | 성공 |
| `--warning` | `oklch(0.81 0.15 74)` | `oklch(0.60 0.10 74)` | 경고 |
| `--info` | `oklch(0.57 0.24 340)` | `oklch(0.50 0.12 340)` | 정보 (마젠타) |
| `--destructive` | `oklch(0.55 0.22 25)` | `oklch(0.50 0.12 25)` | 위험/삭제 (빨강) |
| `--destructive-foreground` | `oklch(1 0 0)` | `oklch(0.95 0 0)` | 위험 배경 위 텍스트 |
| `--interrupt` | `oklch(0.55 0.24 285)` | `oklch(0.62 0.20 285)` | 인터럽트 (바이올렛) |
| `--interrupt-foreground` | `oklch(1 0 0)` | `oklch(0.95 0 0)` | 인터럽트 위 텍스트 |

**상태 투명도 변형:**

```
--success-10: oklch(0.65 0.2 145 / 0.1)
--success-30: oklch(0.65 0.2 145 / 0.3)
```

### 1.6 앱 타입 색상

| 토큰 | Light | Dark | 앱 타입 |
|------|-------|------|---------|
| `--app-workflow` | `oklch(0.65 0.17 145)` | `oklch(0.55 0.12 145)` | 워크플로우 (녹색) |
| `--app-chatflow` | `oklch(0.72 0.14 220)` | `oklch(0.60 0.10 220)` | 챗플로우 (시안) |
| `--app-agent` | `oklch(0.55 0.24 345)` | `oklch(0.52 0.18 345)` | 에이전트 (마젠타) |

**MISO 브랜드 변형 (앱 카드 등에서 사용):**

| 토큰 | Light | Dark |
|------|-------|------|
| `--miso-workflow` | `oklch(0.6673 0.1769 146.92)` | `oklch(0.55 0.12 146.92)` |
| `--miso-chatflow` | `oklch(0.7344 0.142 228.27)` | `oklch(0.60 0.10 228.27)` |
| `--miso-agent` | `oklch(0.6178 0.2463 351.87)` | `oklch(0.52 0.18 351.87)` |

### 1.7 차트 색상

| 토큰 | 값 | 색상 |
|------|----|------|
| `--chart-1` | `oklch(0.64 0.16 35)` | 오렌지 |
| `--chart-2` | `oklch(0.66 0.12 175)` | 시안 |
| `--chart-3` | `oklch(0.36 0.04 220)` | 어두운 블루 |
| `--chart-4` | `oklch(0.86 0.11 85)` | 옐로우 |
| `--chart-5` | `oklch(0.78 0.13 55)` | 피치 |

### 1.8 사이드바 색상

| 토큰 | Light | Dark |
|------|-------|------|
| `--sidebar` | `oklch(1 0 0)` | `oklch(0.22 0.02 250)` |
| `--sidebar-foreground` | `oklch(0.15 0 0)` | `oklch(0.75 0 0)` |
| `--sidebar-primary` | `oklch(0.58 0.18 276)` | `oklch(0.50 0.06 276)` |
| `--sidebar-primary-foreground` | `oklch(1 0 0)` | — |
| `--sidebar-accent` | `oklch(0.97 0 0)` | `oklch(0.3 0.02 250)` |
| `--sidebar-accent-foreground` | `oklch(0.2 0 0)` | `oklch(0.80 0 0)` |
| `--sidebar-border` | `oklch(0.91 0 0)` | `oklch(0.34 0.02 250)` |
| `--sidebar-ring` | `oklch(0.58 0.18 276)` | `oklch(0.50 0.06 276)` |

### 1.9 코드 블록 색상

| 토큰 | Light | Dark |
|------|-------|------|
| `--code` | `var(--surface)` | `var(--surface)` |
| `--code-foreground` | `var(--surface-foreground)` | `var(--surface-foreground)` |
| `--code-highlight` | `oklch(0.96 0 0)` | `oklch(0.27 0 0)` |
| `--code-number` | `oklch(0.56 0 0)` | `oklch(0.72 0 0)` |
| `--selection` | `oklch(0.145 0 0)` | `oklch(0.75 0 0)` |
| `--selection-foreground` | `oklch(1 0 0)` | `oklch(0.205 0 0)` |

### 1.10 기타 색상

| 토큰 | 값 | 용도 |
|------|----|------|
| `--color-dark` | `oklch(0.21 0.04 240)` | 어두운 블루 배경 |
| `--color-blue` | `oklch(0.59 0.22 250)` | 파란 강조 |
| `--color-gray-6` | `oklch(0.49 0 0)` | 중간 회색 |
| `--color-gray-7` | `oklch(0.55 0 0)` | 중간-밝은 회색 |
| `--color-gray-9` | `oklch(0.66 0 0)` | 밝은 회색 |

### 1.11 색상 사용 우선순위

```
1순위: Tailwind 시맨틱 클래스  →  bg-primary, text-foreground
2순위: CSS 변수 직접 참조      →  bg-[var(--success)]
3순위: OKLCH 직접 사용         →  bg-[oklch(0.65_0.2_145)] (커스텀만)
```

### 1.12 다크 모드 색상 설계 원칙

- **Lightness(L)**: 0.15~0.25 낮춤
- **Chroma(C)**: 0.04~0.08 낮춤 (탈채도)
- **Hue(H)**: 유지
- `dark:` prefix는 사용하지 않음 — CSS 변수가 자동 전환

---

## 2. 타이포그래피

### 2.1 폰트 패밀리

```
Pretendard → Malgun Gothic → 맑은고딕 → -apple-system → 돋움 → dotum → sans-serif
```

- **Pretendard**: 한국어 최적화 산세리프. WOFF2 서브셋 로딩. `font-display: swap`.
- 레거시 아이콘 폰트: Xeicon, Remix Icon (신규 사용 지양)

### 2.2 폰트 웨이트

| 웨이트 | Tailwind | 용도 |
|--------|----------|------|
| 300 Light | `font-light` | 부가 정보 |
| 400 Regular | `font-normal` | 본문 기본 |
| 500 Medium | `font-medium` | 버튼, 라벨, 드롭다운 아이템 |
| 600 SemiBold | `font-semibold` | 소제목, 카드 타이틀, 다이얼로그 타이틀 |
| 700 Bold | `font-bold` | 페이지 제목 |

### 2.3 텍스트 크기 스케일

| Tailwind | 크기 | 용도 |
|----------|------|------|
| `text-xs` | 12px | 배지 텍스트, 캡션, 메타데이터, 툴팁, Kbd |
| `text-[0.8rem]` | 12.8px | 작은 버튼 (sm) 텍스트 |
| `text-sm` | 14px | 데스크탑 본문, 버튼, 라벨, 드롭다운 아이템, 테이블 |
| `text-base` | 16px | 모바일 본문 기본, 입력 필드 (모바일) |
| `text-lg` | 18px | 다이얼로그 제목, Empty 타이틀 |
| `text-xl` | 20px | 섹션 제목 |
| `text-2xl` | 24px | 페이지 제목 |

### 2.4 타이포그래피 패턴

```
페이지 제목:     text-2xl font-bold text-foreground
섹션 제목:       text-xl font-semibold text-foreground
다이얼로그 제목:  text-lg font-semibold leading-none
카드 제목:       font-semibold leading-none (크기 상속)
본문:           text-sm text-foreground
부가 설명:       text-sm text-muted-foreground
메타데이터:      text-xs text-muted-foreground
반응형 본문:     text-base md:text-sm
```

---

## 3. 간격 & 사이징

### 3.1 간격 스케일 (4px 기본 단위)

| 클래스 | 크기 | 대표 용도 |
|--------|------|----------|
| `gap-1` / `p-1` | 4px | 인라인 최소 간격 |
| `gap-1.5` | 6px | 아이콘과 텍스트 사이, 버튼 내 아이콘-텍스트 |
| `gap-2` / `p-2` | 8px | 작은 내부 패딩, 카드 헤더 gap |
| `p-3` / `gap-3` | 12px | 리스트 아이템 간격 |
| `p-4` / `gap-4` | 16px | 다이얼로그/시트 간격, 섹션 간격 |
| `p-6` / `gap-6` | 24px | 다이얼로그 패딩, 카드 패딩, 큰 간격 |
| `p-8` / `gap-8` | 32px | 큰 섹션 간격 |

**커스텀 확장:**

| 클래스 | 크기 |
|--------|------|
| `p-4.5` | 18px |
| `p-13` | 52px |
| `p-15` | 60px |
| `p-18` | 72px |

### 3.2 Border Radius

```css
--radius: 0.5rem;                           /* 8px 기본 */
--radius-lg: var(--radius);                 /* 8px */
--radius-md: calc(var(--radius) - 2px);     /* 6px */
--radius-sm: calc(var(--radius) - 4px);     /* 4px */
```

| Tailwind | 크기 | 용도 |
|----------|------|------|
| `rounded-sm` | 4px | Kbd, 체크박스 내부, 코드 인라인 |
| `rounded-md` | 6px | 입력 필드, 드롭다운 아이템, 탭 트리거 |
| `rounded-lg` | 8px | 버튼, 카드 (sm), Select 트리거, Icon Badge |
| `rounded-xl` | 12px | Card 컴포넌트 |
| `rounded-full` | 9999px | 배지, 아바타, 프로그레스 바, 스위치 |
| `rounded-[min(var(--radius-md),10px)]` | — | xs 버튼, 작은 Select |
| `rounded-[min(var(--radius-md),12px)]` | — | sm 버튼 |

### 3.3 높이 규칙 (Interactive Elements)

| 높이 | 클래스 | 사용처 |
|------|--------|--------|
| 24px | `h-6` | xs 버튼, xs 아이콘 버튼 |
| 28px | `h-7` | sm 버튼, sm Select 트리거, sm 아이콘 버튼 |
| 32px | `h-8` | 기본 버튼, 기본 Select 트리거, 아이콘 버튼 |
| 36px | `h-9` | lg 버튼, Input, TabsList, lg 아이콘 버튼 |
| 40px | `h-10` | lg Toggle, TableHead |

### 3.4 반응형 브레이크포인트

| 접두사 | 크기 | 대상 |
|--------|------|------|
| (기본) | 0px~ | 모바일 |
| `sm:` | 640px~ | 작은 태블릿 |
| `md:` | 768px~ | 태블릿 |
| `lg:` | 1024px~ | 소형 랩탑 |
| `xl:` | 1280px~ | 랩탑 |
| `2xl:` | 1536px~ | 대형 화면 |

### 3.5 Safe Area (모바일)

```
pt-safe / pb-safe / pl-safe / pr-safe  — Safe Area 패딩
mt-safe / mb-safe                      — Safe Area 마진
```

---

## 4. 버튼

6가지 variant x 8가지 size.

### 4.1 Variants

| Variant | 배경 | 텍스트 | 호버 | 사용 시나리오 |
|---------|------|--------|------|-------------|
| `default` | `bg-primary` | `text-primary-foreground` | `bg-primary/80` | 주요 CTA — 저장, 확인, 생성 |
| `outline` | `bg-background`, `border-border` | 상속 | `bg-muted` | 보조 액션 — 취소, 닫기 |
| `secondary` | `bg-secondary` | `text-secondary-foreground` | `bg-secondary/80` | 2차 액션 |
| `ghost` | 투명 | 상속 | `bg-muted` | 최소 스타일 — 네비게이션, 사이드바 |
| `destructive` | `bg-destructive/10` | `text-destructive` | `bg-destructive/20` | 삭제, 위험 액션 |
| `link` | 투명 | `text-primary` | 밑줄 | 텍스트 링크 |

### 4.2 Sizes

| Size | 높이 | 패딩 | 텍스트 | 라운딩 | 아이콘 |
|------|------|------|--------|--------|--------|
| `xs` | h-6 (24px) | `px-2` | `text-xs` | 10px max | size-3 |
| `sm` | h-7 (28px) | `px-2.5` | `text-[0.8rem]` | 12px max | size-3.5 |
| `default` | h-8 (32px) | `px-2.5` | `text-sm` | `rounded-lg` | size-4 |
| `lg` | h-9 (36px) | `px-2.5` | `text-sm` | `rounded-lg` | size-4 |
| `icon` | 32x32 | — | — | `rounded-lg` | size-4 |
| `icon-xs` | 24x24 | — | — | 10px max | size-3 |
| `icon-sm` | 28x28 | — | — | 12px max | size-3.5 |
| `icon-lg` | 36x36 | — | — | `rounded-lg` | size-4 |

### 4.3 공통 스타일

- `border border-transparent` (variant별로 override)
- `transition-all`
- `font-medium`
- `select-none`
- `disabled:opacity-50 disabled:pointer-events-none`
- 포커스: `focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:border-ring`
- 에러: `aria-invalid:ring-[3px] aria-invalid:ring-destructive/20`
- 아이콘 자동 크기: `[&_svg:not([class*='size-'])]:size-4`

---

## 5. 입력 필드

### 5.1 Input

| 속성 | 값 |
|------|----|
| 높이 | `h-9` (36px) |
| 테두리 | `border border-input rounded-md` |
| 배경 | `bg-input/30` |
| 패딩 | `px-3 py-1` |
| 텍스트 | `text-base md:text-sm` (모바일 16px → 데스크탑 14px) |
| 그림자 | `shadow-xs` |
| 플레이스홀더 | `text-muted-foreground`, 포커스 시 투명 |
| 선택 영역 | `bg-primary text-primary-foreground` |
| 포커스 | `border-ring` + `ring-ring/50 ring-[3px]` |
| 에러 | `border-destructive` + `ring-destructive/20 ring-[3px]` |
| 비활성 | `opacity-50 cursor-not-allowed` |
| 파일 입력 | `h-7 text-sm font-medium` |

### 5.2 Textarea

| 속성 | 값 |
|------|----|
| 최소 높이 | `min-h-16` (64px) |
| 테두리 | `border border-input rounded-md` |
| 배경 | `bg-input/30` |
| 패딩 | `px-3 py-2` |
| 텍스트 | `text-base md:text-sm` |
| 그림자 | `shadow-xs` |
| 리사이즈 | `field-sizing-content` (자동 높이) |

### 5.3 Select

**트리거:**

| 속성 | 값 |
|------|----|
| 기본 높이 | `h-8` (default) / `h-7` (sm) |
| 테두리 | `border border-input rounded-lg` |
| 패딩 | `py-2 pr-2 pl-2.5` |
| 아이콘 | ChevronDown, `size-4`, `text-muted-foreground` |
| 다크 모드 | `bg-input/30`, hover `bg-input/50` |

**콘텐츠 (드롭다운):**

| 속성 | 값 |
|------|----|
| 배경 | `bg-popover` |
| 테두리 | `ring-1 ring-foreground/10` |
| 그림자 | `shadow-md` |
| 라운딩 | `rounded-lg` |
| 패딩 | `p-1` |
| 최소 너비 | `min-w-36` |

**아이템:**

| 속성 | 값 |
|------|----|
| 패딩 | `py-1 pr-8 pl-1.5` |
| 라운딩 | `rounded-md` |
| 포커스 | `bg-accent text-accent-foreground` |
| 체크 아이콘 | 오른쪽 배치 (`right-2`) |

### 5.4 Checkbox

| 속성 | 값 |
|------|----|
| 크기 | `size-4` (16x16) |
| 테두리 | `border border-input` |
| 라운딩 | `rounded-[4px]` |
| 배경 | `bg-input/30` |
| 그림자 | `shadow-xs` |
| 체크 상태 | `bg-primary text-primary-foreground` |
| 체크 아이콘 | CheckIcon `size-3.5` |

### 5.5 Switch

**Sizes:**

| Size | 트랙 | 썸 | 이동거리 |
|------|------|-----|---------|
| `default` | `h-5 w-9` | `h-4 w-4` | `translate-x-4` |
| `sm` | `h-4 w-7` | `h-3 w-3` | `translate-x-3` |

**스타일:**
- 트랙: `rounded-full`, `border-2 border-transparent`
- 체크: `bg-primary`
- 미체크: `bg-input`
- 썸: `bg-background rounded-full shadow-lg`, `transition-transform`

### 5.6 Radio Group

| 속성 | 값 |
|------|----|
| 크기 | `size-4` (16x16) |
| 형태 | `rounded-full` |
| 테두리 | `border border-input` |
| 배경 | `bg-input/30` |
| 인디케이터 | CircleIcon `size-2`, `fill-primary` |

### 5.7 Slider

| 파트 | 스타일 |
|------|--------|
| 트랙 | `bg-muted rounded-full`, h-1 (가로) / w-1 min-h-44 (세로) |
| 레인지 | `bg-primary` |
| 썸 | w-2 h-4, `rounded-[3px]`, `bg-white border-primary shadow-sm` |
| 썸 호버/포커스 | `ring-4 ring-ring/50` |

---

## 6. 배지

`rounded-full`, `px-3 py-1`, `text-xs font-medium`, `border`.

### 6.1 Variants

| Variant | 배경 | 텍스트 | 테두리 | 용도 |
|---------|------|--------|--------|------|
| `default` | `bg-primary` | `text-primary-foreground` | transparent | 주요 태그 |
| `secondary` | `bg-secondary` | `text-secondary-foreground` | transparent | 보조 태그 |
| `destructive` | `bg-destructive` | `text-white` | transparent | 위험 상태 |
| `outline` | 투명 | `text-foreground` | `border` | 중립 태그 |
| `accent` | `bg-accent` | `text-accent-foreground` | transparent | 강조 |
| `accent-primary` | `bg-accent-primary` | `text-accent-primary-foreground` | transparent | Primary 강조 |
| `muted` | `bg-muted` | `text-muted-foreground` | transparent | 비활성 |
| `white-purple` | `bg-white` | `text-purple-600` | transparent | 흰색 바탕 보라 |
| `purple-border` | `bg-white/50` | `text-[#5542F6]` | `border-2 border-[#5542F6]` | 보라 테두리 |

---

## 7. 카드

| 파트 | 스타일 |
|------|--------|
| Card | `bg-card text-card-foreground border rounded-xl shadow-sm py-6 gap-6` |
| CardHeader | `px-6 gap-2`, grid auto-rows |
| CardTitle | `font-semibold leading-none` |
| CardDescription | `text-sm text-muted-foreground` |
| CardContent | `px-6` |
| CardFooter | `px-6` |

---

## 8. 다이얼로그 & 시트 & 드로어

### 8.1 Dialog (Modal)

| 파트 | 스타일 |
|------|--------|
| 오버레이 | `bg-black/50`, fade-in/out |
| 콘텐츠 | `bg-background max-w-lg border rounded-lg p-6 shadow-lg gap-4` |
| 닫기 버튼 | 32x32, 절대 위치 top-4 right-4, `opacity-70` → hover `opacity-100` |
| 헤더 | `gap-2` |
| 타이틀 | `text-lg leading-none font-semibold` |
| 설명 | `text-sm text-muted-foreground` |
| 푸터 | `flex justify-end gap-2` |
| 진입 | fade-in + zoom-in-95 |
| 퇴장 | fade-out + zoom-out-95 |

### 8.2 Sheet (사이드 패널)

| 파트 | 스타일 |
|------|--------|
| 오버레이 | `bg-black/50` |
| 기본 | `bg-background shadow-lg gap-4` |

**방향별:**

| Side | 너비/높이 | 테두리 | 진입 방향 |
|------|----------|--------|----------|
| `right` | `w-3/4 sm:max-w-sm` | `border-l` | 오른쪽에서 슬라이드 |
| `left` | `w-3/4 sm:max-w-sm` | `border-r` | 왼쪽에서 슬라이드 |
| `top` | `h-auto` | `border-b` | 위에서 슬라이드 |
| `bottom` | `h-auto` | `border-t` | 아래에서 슬라이드 |

**헤더:** `p-4 gap-1.5`
**푸터:** `p-4 gap-2 mt-auto`

### 8.3 Drawer

| 파트 | 스타일 |
|------|--------|
| 기본 | `bg-background` |

**방향별:**

| Direction | 크기 | 라운딩 | 테두리 | 특수 |
|-----------|------|--------|--------|------|
| `top` | `max-h-[80vh]` | `rounded-b-lg` | `border-b` | — |
| `bottom` | `max-h-[80vh]` | `rounded-t-lg` | `border-t` | 드래그 핸들 |
| `right` | `w-3/4 sm:max-w-sm` | — | `border-l` | — |
| `left` | `w-3/4 sm:max-w-sm` | — | `border-r` | — |

**드래그 핸들 (bottom):** `bg-muted h-2 w-[100px] rounded-full mt-4`

---

## 9. 테이블

| 파트 | 스타일 |
|------|--------|
| Table | `text-sm caption-bottom` |
| TableHeader | `[&_tr]:border-b` |
| TableRow | `border-b transition-colors` |
| TableRow 호버 | `hover:bg-muted/50` |
| TableRow 선택 | `data-[state=selected]:bg-muted` |
| TableHead | `h-10 px-2 font-medium text-foreground whitespace-nowrap` |
| TableCell | `p-2 whitespace-nowrap` |
| TableFooter | `bg-muted/50 border-t font-medium` |
| TableCaption | `text-sm text-muted-foreground mt-4` |

---

## 10. 탭

| 파트 | 스타일 |
|------|--------|
| TabsList | `bg-muted text-muted-foreground h-9 rounded-lg p-[3px]` |
| TabsTrigger | `h-[calc(100%-1px)] px-2 py-1 rounded-md text-sm font-medium gap-1.5` |
| TabsTrigger 활성 | `bg-background text-foreground shadow-sm` |
| TabsTrigger 아이콘 | `size-4` |
| TabsContent | `mt-2` (Tabs root gap-2) |

---

## 11. 알림 & 토스트

### 11.1 Alert

공통: `rounded-lg border px-4 py-3 text-sm`, 그리드 레이아웃 (아이콘 열 포함).

| Variant | 배경 | 텍스트 |
|---------|------|--------|
| `default` | `bg-card` | `text-card-foreground` |
| `destructive` | `bg-card` | `text-destructive` |

| 파트 | 스타일 |
|------|--------|
| AlertTitle | `font-medium leading-none mb-1` |
| AlertDescription | `text-sm` (`text-muted-foreground` for default) |
| 아이콘 | `size-4`, 그리드 첫 번째 열 |

### 11.2 Sonner (Toast)

Sonner 라이브러리 기반. 아이콘 커스텀:

| 타입 | 아이콘 | 색상 |
|------|--------|------|
| `success` | CircleCheckIcon | 기본 |
| `error` | CircleXIcon | 기본 |
| `warning` | TriangleAlertIcon | 기본 |
| `info` | InfoIcon | 기본 |

---

## 12. 툴팁 & 팝오버

### 12.1 Tooltip

| 속성 | 값 |
|------|----|
| 배경 | `bg-foreground` (반전 — 라이트에서 어두운, 다크에서 밝은) |
| 텍스트 | `text-xs text-background` |
| 패딩 | `px-3 py-1.5` |
| 라운딩 | `rounded-md` |
| 오프셋 | 4px |
| 진입 | fade-in + zoom-in-95 + slide from opposite side |
| 퇴장 | fade-out + zoom-out-95 |

### 12.2 Popover

| 속성 | 값 |
|------|----|
| 배경 | `bg-popover text-popover-foreground` |
| 너비 | `w-72` (288px) |
| 테두리 | `border` |
| 라운딩 | `rounded-md` |
| 패딩 | `p-4` |
| 그림자 | `shadow-md` |
| 오프셋 | 4px |
| 애니메이션 | fade + zoom + slide |

---

## 13. 드롭다운 메뉴

### 13.1 Content

| 속성 | 값 |
|------|----|
| 배경 | `bg-popover text-popover-foreground` |
| 최소 너비 | `min-w-[8rem]` (128px) |
| 테두리 | `border` |
| 라운딩 | `rounded-md` |
| 패딩 | `p-1` |
| 그림자 | `shadow-md` |
| 오프셋 | 4px |

### 13.2 Item

| 속성 | 값 |
|------|----|
| 패딩 | `px-2 py-1.5` |
| 텍스트 | `text-sm` |
| 라운딩 | `rounded-sm` |
| 간격 | `gap-2` |
| 포커스 | `bg-accent text-accent-foreground` |
| 아이콘 | `size-4 text-muted-foreground` |
| 인셋 | `data-[inset]:pl-8` |

### 13.3 Destructive Item

| 속성 | 값 |
|------|----|
| 텍스트 | `text-destructive` |
| 포커스 배경 | `bg-destructive/10` |
| 포커스 텍스트 | `text-destructive` |

### 13.4 기타 파트

| 파트 | 스타일 |
|------|--------|
| CheckboxItem | `py-1.5 pr-2 pl-8`, 인디케이터 `left-2` |
| RadioItem | `py-1.5 pr-2 pl-8`, 인디케이터 `left-2` |
| Label | `px-2 py-1.5 text-sm font-medium` |
| Separator | `bg-border h-px -mx-1 my-1` |
| Shortcut | `text-xs text-muted-foreground ml-auto` |

---

## 14. 아이콘

### 14.1 Lucide React (주요)

| 크기 | 클래스 | 용도 |
|------|--------|------|
| 12px | `size-3` | 배지 내 아이콘, xs 버튼 |
| 14px | `size-3.5` | sm 버튼 내 아이콘 |
| 16px | `size-4` | 기본 — 버튼, 메뉴, 드롭다운, 탭 |
| 20px | `size-5` | 강조 아이콘 |
| 24px | `size-6` | 독립 아이콘, 네비게이션, Icon Badge default |
| 32px | `size-8` | Icon Badge lg |

### 14.2 Icon Mask (브랜드 아이콘)

SVG를 CSS mask로 사용, `currentColor`로 색상 제어.

```css
.icon-mask {
  display: inline-block;
  background-color: currentColor;
  mask-repeat: no-repeat;
  mask-position: center;
  mask-size: contain;
}
```

사용 가능 마스크: `icon-mask-agent`, `icon-mask-workflow`, `icon-mask-mcp`

```
에이전트:  class="icon-mask icon-mask-agent size-5 text-app-agent"
워크플로우: class="icon-mask icon-mask-workflow size-5 text-app-workflow"
MCP:       class="icon-mask icon-mask-mcp size-5 text-primary"
```

---

## 15. 로딩 상태

### 15.1 Spinner

| 속성 | 값 |
|------|----|
| 아이콘 | Loader2Icon |
| 기본 크기 | `size-4` |
| 애니메이션 | `animate-spin` |
| 접근성 | `role="status"`, `aria-label="Loading"` |

### 15.2 Skeleton

| 속성 | 값 |
|------|----|
| 배경 | `bg-accent` |
| 라운딩 | `rounded-md` |
| 애니메이션 | `animate-pulse` |

사용: 크기를 `className`으로 지정 (`h-4 w-[200px]`, `h-10 w-full` 등)

### 15.3 Loading Dots

**Sizes:**

| Size | 점 크기 |
|------|--------|
| `sm` | `size-1` (4px) |
| `md` (default) | `size-1.5` (6px) |

**스타일:** `bg-primary rounded-full gap-1`
**애니메이션:** 3개 점이 순차적으로 깜빡임 (0s, 0.2s, 0.4s 딜레이). opacity 0.3↔1, scale 0.85↔1.

---

## 16. 빈 상태

`Empty` 컴포넌트. `border-dashed rounded-lg p-6 md:p-12`.

| 파트 | 스타일 |
|------|--------|
| 컨테이너 | `border-dashed rounded-lg p-6 md:p-12 gap-6` |
| EmptyMedia `icon` variant | `bg-muted size-10 rounded-lg`, 아이콘 `size-6` |
| EmptyTitle | `text-lg font-medium` |
| EmptyDescription | `text-sm text-muted-foreground` |

---

## 17. 포커스 & 접근성

### 17.1 포커스 링 (표준)

```
focus-visible:border-ring
focus-visible:ring-ring/50
focus-visible:ring-[3px]
```

- 링 두께: 3px
- 링 색상: `ring/50` (Primary 50% 투명도)
- 보더: `border-ring` (Primary)

### 17.2 에러/Invalid 상태

```
aria-invalid:ring-destructive/20
aria-invalid:border-destructive
aria-invalid:ring-[3px]
```

다크 모드:
```
dark:aria-invalid:ring-destructive/40
dark:aria-invalid:border-destructive/50
```

### 17.3 비활성 상태

```
disabled:opacity-50
disabled:pointer-events-none
disabled:cursor-not-allowed
```

### 17.4 Placeholder 동작

```css
::placeholder { color: var(--muted-foreground); }
*:focus::placeholder { color: transparent; }  /* 포커스 시 숨김 */
```

---

## 18. 그림자 & 깊이

### 18.1 그림자 스케일

| Tailwind | 용도 |
|----------|------|
| `shadow-xs` | Input, Checkbox, Radio — 미세 깊이감 |
| `shadow-sm` | Card, TabsTrigger 활성, Switch thumb — 약한 그림자 |
| `shadow-md` | Dropdown, Popover, Select 콘텐츠 — 부유 요소 |
| `shadow-lg` | Dialog, Sheet, Drawer — 모달 레이어 |

### 18.2 커스텀 그림자

```css
/* DatePicker 등 floating 요소 */
box-shadow: 0 10px 40px oklch(0 0 0 / 0.12);
```

---

## 19. 애니메이션

### 19.1 Tailwind 내장

| 클래스 | 효과 | 용도 |
|--------|------|------|
| `animate-spin` | 회전 | 로딩 스피너 |
| `animate-pulse` | 투명도 변화 | 스켈레톤 |
| `animate-fadeIn` | 0.2s 페이드 인 | 요소 진입 |
| `animate-slideUp` | 0.3s 슬라이드 업 + 페이드 인 | 요소 진입 |
| `animate-shake` | 0.4s 좌우 흔들림 | 에러/경고 |

### 19.2 커스텀 키프레임

| 키프레임 | 설명 |
|----------|------|
| `collapsible-down` | 높이 0 → content-height (Accordion/Collapsible 열기) |
| `collapsible-up` | content-height → 0 (Accordion/Collapsible 닫기) |
| `pulse-subtle` | opacity 1 → 0.7 → 1 (미묘한 펄스) |
| `shimmer` | translateX -100% → 100% (로딩 시머) |
| `fadeIn` | opacity 0 → 1 |
| `fadeOut` | opacity 1 → 0 |
| `slideUp` | translateY(8px) + opacity 0 → translateY(0) + opacity 1 |
| `shake` | rotate(0deg) → rotate(-5deg) → rotate(5deg) → 0deg |
| `dot-flashing` | 로딩 점 배경색 깜빡임 |
| `dot-flashing-avatar` | AI 아바타 점 깜빡임 (보라색 기반) |

### 19.3 Radix UI 상태 애니메이션

Dialog, Popover, DropdownMenu, Tooltip, Select 등에 자동 적용:

```
열림:  data-[state=open]:animate-in  → fade-in-0 + zoom-in-95
닫힘:  data-[state=closed]:animate-out → fade-out-0 + zoom-out-95

방향별 슬라이드:
  data-[side=top]:slide-in-from-bottom-2
  data-[side=bottom]:slide-in-from-top-2
  data-[side=left]:slide-in-from-right-2
  data-[side=right]:slide-in-from-left-2
```

### 19.4 트랜지션 가이드

| 클래스 | 용도 |
|--------|------|
| `transition-colors` | 호버 색상 전환 |
| `transition-all` | 범용 전환 |
| `transition-[color,box-shadow]` | Input 포커스 전환 |
| `transition-transform` | Switch thumb 이동 |

기본 duration: 150ms (Tailwind 기본값). 필요 시 `duration-200`, `duration-300` 사용.

---

## 20. 스크롤바

### 20.1 전역 기본

모든 요소에 적용:

```css
scrollbar-width: thin;
scrollbar-color: oklch(0 0 0 / 0.15) transparent;
```

WebKit: 6px 너비, `oklch(0 0 0 / 0.15)` thumb, hover `oklch(0 0 0 / 0.3)`, track 투명.

### 20.2 커스텀 변형

| 클래스 | 동작 |
|--------|------|
| `.scrollbar-thin` | 명시적 6px 얇은 스크롤바 |
| `.scrollbar-auto-hide` | 스크롤 시에만 표시 (`is-scrolling` 클래스로 토글) |
| `.workflow-scrollbar` | 워크플로우 전용, 다크 모드에서 `oklch(1 0 0 / 0.15)` 사용 |

---

## 21. 추가 컴포넌트 참조

### 21.1 Toggle

**Variants:** `default` (투명), `outline` (테두리 + shadow-xs), `minimal` (muted 텍스트, bg-tertiary 호버)
**Sizes:** `xs` (h-7), `sm` (h-8), `default` (h-9), `lg` (h-10)
**활성 상태:** `data-[state=on]:bg-accent data-[state=on]:text-accent-foreground`

### 21.2 Toggle Group

spacing=0일 때 연결 버튼: 첫 번째 `rounded-l-md`, 마지막 `rounded-r-md`, 중간 `rounded-none`.

### 21.3 Progress

| 파트 | 스타일 |
|------|--------|
| 트랙 | `bg-muted h-2 rounded-full` |
| 인디케이터 | `bg-[var(--primary)] rounded-full transition-all` |

### 21.4 Scroll Area

| 파트 | 스타일 |
|------|--------|
| 스크롤바 (세로) | `w-2.5 border-l p-px` |
| 스크롤바 (가로) | `h-2.5 border-t p-px` |
| 썸 | `bg-border rounded-full` |

### 21.5 Separator

- 가로: `bg-border h-px w-full`
- 세로: `bg-border w-px h-full`

### 21.6 Icon Badge

**Variants:** `default` (primary-subtle), `secondary`, `tertiary`, `success`, `warning`, `info`, `destructive`, `muted`
**Sizes:** `sm` (p-2, icon-4), `default` (p-3, icon-6), `lg` (p-4, icon-8)
**기본:** `rounded-lg transition-colors`

### 21.7 Avatar

| 파트 | 스타일 |
|------|--------|
| 컨테이너 | `size-8 rounded-full overflow-hidden` |
| 이미지 | `size-full aspect-square` |
| 폴백 | `bg-muted rounded-full` |

### 21.8 Kbd (키보드 단축키)

| 속성 | 값 |
|------|----|
| 배경 | `bg-muted` |
| 텍스트 | `text-xs font-medium text-muted-foreground` |
| 높이 | `h-5` |
| 최소 너비 | `min-w-5` |
| 라운딩 | `rounded-sm` |
| 패딩 | `px-1` |

### 21.9 Label

| 속성 | 값 |
|------|----|
| 텍스트 | `text-sm font-medium leading-none` |
| 간격 | `gap-2` |
| 선택 | `select-none` |
| 비활성 | `group-data-[disabled=true]:opacity-50` |

### 21.10 Accordion

| 파트 | 스타일 |
|------|--------|
| Item | `border-b` (마지막 제외) |
| Trigger | `py-4 gap-4 text-sm font-medium rounded-md hover:underline` |
| Trigger 아이콘 | ChevronDown `size-4`, 열림 시 `rotate-180` |
| Content | `pt-0 pb-4 text-sm`, `animate-accordion-up/down` |

---

## 22. Do's & Don'ts

### Do:

- 시맨틱 색상 토큰을 최우선으로 사용한다 (`bg-primary`, `text-foreground`)
- `cn()` 유틸리티로 클래스를 합성한다
- 반응형 디자인을 모바일 퍼스트로 작성한다 (기본 → `md:` → `lg:`)
- `transition-colors`로 부드러운 호버 효과를 준다
- `text-sm`을 데스크탑 본문 기본 크기로 사용한다
- `rounded-lg` (8px)를 카드/다이얼로그의 기본 라운딩으로 사용한다
- Lucide React 아이콘을 사용한다
- 기존 `components/ui/` 컴포넌트를 재사용한다
- 포커스 링에 `ring-[3px] ring-ring/50`을 사용한다
- `shadow-xs → shadow-sm → shadow-md → shadow-lg` 순서로 깊이를 표현한다

### Don't:

- `#FFFFFF`, `rgb()` 등 하드코딩된 색상값을 사용하지 않는다
- `dark:` Tailwind prefix를 사용하지 않는다 (CSS 변수가 자동 처리)
- 인라인 스타일 (`style={{}}`)을 사용하지 않는다
- 새 CSS Module 파일 (`.module.css`)을 생성하지 않는다
- 같은 컴포넌트를 중복 구현하지 않는다
- 공통 `ui/` 컴포넌트를 임의 수정하지 않는다
- `rounded-full`을 카드나 버튼에 사용하지 않는다 (배지, 아바타 전용)
- 그림자 순서를 건너뛰지 않는다 (Card에 `shadow-lg` 사용 등)
