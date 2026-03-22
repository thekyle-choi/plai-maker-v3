import type { Survey } from "../types/survey";

function extractAppName(idea: string): string {
  const trimmed = idea.trim();
  if (trimmed.length <= 20) return trimmed;
  const suffixes = [
    "만들고 싶어",
    "만들어줘",
    "만들고싶어",
    "싶어",
    "싶어요",
    "해줘",
    "할래",
    "하고 싶어",
  ];
  let cleaned = trimmed;
  for (const suffix of suffixes) {
    if (cleaned.endsWith(suffix)) {
      cleaned = cleaned.slice(0, -suffix.length).trim();
      break;
    }
  }
  return cleaned || trimmed;
}

export function generateSurvey(idea: string): Survey {
  const appName = extractAppName(idea);

  return {
    idea,
    questions: [
      {
        id: "q1",
        order: 1,
        title: `${appName}의 주요 대상 사용자는 누구인가요?`,
        description:
          "이 서비스가 가장 큰 가치를 제공할 사용자는 누구라고 생각하시나요?",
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
        title:
          "이 서비스가 해결하고자 하는 핵심 문제 또는 달성하고자 하는 주요 목표는 무엇인가요?",
        description:
          "이 서비스를 통해 사용자가 어떤 어려움을 해소하거나 어떤 이점을 얻을 수 있을까요? (중복 선택 가능)",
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
        title: "서비스에 포함되어야 할 핵심 기능은 무엇이라고 생각하시나요?",
        description:
          "서비스가 사용자에게 제공할 주요 기능들을 선택해주세요. (중복 선택 가능)",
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
        description:
          "서비스가 활용할 데이터의 출처를 선택해주세요. (중복 선택 가능)",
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
        description:
          "보안, 성능, 연동, 디자인 등 특별히 중요한 요구사항이 있다면 자유롭게 작성해주세요.",
        type: "text",
        required: false,
      },
    ],
  };
}
