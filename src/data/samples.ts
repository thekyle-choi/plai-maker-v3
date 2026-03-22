import type { FlowData } from "@/types/flow";

export const SAMPLE_FLOWS: Record<string, FlowData> = {
  "news-scraping": {
    title: "뉴스 스크래핑 자동화",
    description: "주요 언론사 기사를 자동 수집하여 요약 리포트를 생성하는 시스템",
    sections: [
      {
        id: "s1",
        name: "데이터 수집",
        steps: [
          {
            id: "step-1",
            type: "start",
            label: "스케줄러 실행",
            description: "매일 오전 8시에 크론 스케줄러가 자동으로 실행돼요",
          },
          {
            id: "step-2",
            type: "action",
            label: "RSS 피드 수집",
            description: "등록된 언론사 RSS 피드에서 최신 기사 URL을 수집합니다",
          },
          {
            id: "step-3",
            type: "action",
            label: "웹 크롤링",
            description: "수집된 URL에서 기사 본문, 작성자, 발행일 등 메타데이터를 추출합니다",
          },
        ],
      },
      {
        id: "s2",
        name: "데이터 처리",
        steps: [
          {
            id: "step-4",
            type: "system",
            label: "중복 검사",
            description: "기존 데이터베이스와 비교하여 이미 수집된 기사를 필터링합니다",
          },
          {
            id: "step-5",
            type: "decision",
            label: "카테고리 분류",
            description: "AI 모델을 통해 기사를 정치, 경제, 사회, 기술 등 카테고리로 분류합니다",
          },
          {
            id: "step-6",
            type: "system",
            label: "AI 요약 생성",
            description: "LLM을 활용하여 각 기사의 핵심 내용을 3줄로 요약합니다",
          },
        ],
      },
      {
        id: "s3",
        name: "결과 전달",
        steps: [
          {
            id: "step-7",
            type: "action",
            label: "DB 저장",
            description: "처리된 기사 데이터와 요약을 데이터베이스에 저장합니다",
          },
          {
            id: "step-8",
            type: "action",
            label: "슬랙 알림 발송",
            description: "카테고리별 요약 리포트를 슬랙 채널에 자동 발송합니다",
          },
          {
            id: "step-9",
            type: "end",
            label: "완료",
            description: "일일 뉴스 스크래핑 사이클이 완료됩니다",
          },
        ],
      },
    ],
    connections: [
      { from: "step-1", to: "step-2" },
      { from: "step-2", to: "step-3" },
      { from: "step-3", to: "step-4" },
      { from: "step-4", to: "step-5" },
      { from: "step-5", to: "step-6" },
      { from: "step-6", to: "step-7" },
      { from: "step-7", to: "step-8" },
      { from: "step-8", to: "step-9" },
    ],
  },

  "cs-auto-reply": {
    title: "고객 문의 자동 응답",
    description: "고객 문의를 분류하고 AI 기반 자동 답변 또는 상담사 연결을 처리하는 시스템",
    sections: [
      {
        id: "s1",
        name: "문의 접수",
        steps: [
          {
            id: "step-1",
            type: "start",
            label: "문의 접수",
            description: "고객이 채팅, 이메일, 전화 등으로 문의를 접수합니다",
          },
          {
            id: "step-2",
            type: "system",
            label: "문의 유형 분석",
            description: "AI가 문의 내용을 분석하여 배송, 환불, 제품, 기타로 분류합니다",
          },
        ],
      },
      {
        id: "s2",
        name: "자동 처리",
        steps: [
          {
            id: "step-3",
            type: "decision",
            label: "자동 응답 가능 여부",
            description: "FAQ 데이터베이스와 대조하여 자동 답변 가능 여부를 판단합니다",
          },
          {
            id: "step-4",
            type: "system",
            label: "AI 답변 생성",
            description: "RAG 기반 LLM이 문의 내용에 맞는 맞춤형 답변을 생성합니다",
          },
          {
            id: "step-5",
            type: "screen",
            label: "답변 검토 화면",
            description: "생성된 AI 답변을 고객에게 발송하기 전에 미리보기합니다",
          },
        ],
      },
      {
        id: "s3",
        name: "상담사 연결",
        steps: [
          {
            id: "step-6",
            type: "action",
            label: "상담사 배정",
            description: "복잡한 문의는 가용한 상담사에게 자동으로 배정됩니다",
          },
          {
            id: "step-7",
            type: "screen",
            label: "상담 채팅",
            description: "고객과 상담사가 실시간 채팅으로 문의를 해결합니다",
          },
        ],
      },
      {
        id: "s4",
        name: "완료",
        steps: [
          {
            id: "step-8",
            type: "action",
            label: "만족도 조사",
            description: "문의 해결 후 고객 만족도 설문을 자동으로 발송합니다",
          },
          {
            id: "step-9",
            type: "end",
            label: "문의 종결",
            description: "문의 이력을 저장하고 통계 데이터에 반영합니다",
          },
        ],
      },
    ],
    connections: [
      { from: "step-1", to: "step-2" },
      { from: "step-2", to: "step-3" },
      { from: "step-3", to: "step-4", label: "자동 응답 가능" },
      { from: "step-3", to: "step-6", label: "상담사 필요" },
      { from: "step-4", to: "step-5" },
      { from: "step-5", to: "step-8" },
      { from: "step-6", to: "step-7" },
      { from: "step-7", to: "step-8" },
      { from: "step-8", to: "step-9" },
    ],
  },

  "daily-report": {
    title: "일일 매출 리포트 생성",
    description: "여러 데이터 소스에서 매출 데이터를 수집하여 경영진 리포트를 자동 생성하는 시스템",
    sections: [
      {
        id: "s1",
        name: "데이터 수집",
        steps: [
          {
            id: "step-1",
            type: "start",
            label: "일일 마감 트리거",
            description: "매일 자정에 전일 매출 데이터 수집을 시작합니다",
          },
          {
            id: "step-2",
            type: "action",
            label: "POS 매출 데이터 조회",
            description: "오프라인 매장 POS 시스템에서 매출 데이터를 API로 수집합니다",
          },
          {
            id: "step-3",
            type: "action",
            label: "온라인 주문 데이터 조회",
            description: "자사몰 및 오픈마켓(쿠팡, 네이버) 주문 데이터를 수집합니다",
          },
        ],
      },
      {
        id: "s2",
        name: "분석 및 가공",
        steps: [
          {
            id: "step-4",
            type: "system",
            label: "데이터 정합성 검증",
            description: "수집된 데이터의 누락, 중복, 이상치를 자동으로 검증합니다",
          },
          {
            id: "step-5",
            type: "system",
            label: "매출 지표 계산",
            description: "총매출, 순매출, 채널별 비중, 전일/전주 대비 증감률을 산출합니다",
          },
          {
            id: "step-6",
            type: "system",
            label: "AI 인사이트 생성",
            description: "AI가 매출 트렌드를 분석하여 주요 인사이트와 이상 징후를 도출합니다",
          },
        ],
      },
      {
        id: "s3",
        name: "리포트 생성",
        steps: [
          {
            id: "step-7",
            type: "action",
            label: "PDF 리포트 생성",
            description: "차트, 테이블, 인사이트를 포함한 경영진용 PDF 리포트를 생성합니다",
          },
          {
            id: "step-8",
            type: "action",
            label: "이메일 발송",
            description: "생성된 리포트를 경영진 메일링 리스트에 자동 발송합니다",
          },
          {
            id: "step-9",
            type: "end",
            label: "리포트 완료",
            description: "리포트 생성 이력을 기록하고 대시보드에 반영합니다",
          },
        ],
      },
    ],
    connections: [
      { from: "step-1", to: "step-2" },
      { from: "step-1", to: "step-3" },
      { from: "step-2", to: "step-4" },
      { from: "step-3", to: "step-4" },
      { from: "step-4", to: "step-5" },
      { from: "step-5", to: "step-6" },
      { from: "step-6", to: "step-7" },
      { from: "step-7", to: "step-8" },
      { from: "step-8", to: "step-9" },
    ],
  },
};

export const SAMPLE_KEYS = Object.keys(SAMPLE_FLOWS) as Array<keyof typeof SAMPLE_FLOWS>;

export const SAMPLE_LABELS: Record<string, string> = {
  "news-scraping": "뉴스 스크래핑 자동화",
  "cs-auto-reply": "고객 문의 자동 응답",
  "daily-report": "일일 매출 리포트 생성",
};
