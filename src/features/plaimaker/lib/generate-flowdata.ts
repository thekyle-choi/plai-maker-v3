import type { FlowData, Section, Step, Connection } from "@/types/flow";
import type { Survey, SurveyAnswers, PlanDocument } from "../types/survey";

function generateStepId(): string {
  return `step_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
}

function generateFeatureId(): string {
  return `feat_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
}

function extractTitle(idea: string): string {
  const trimmed = idea.trim();
  if (trimmed.length <= 30) return trimmed;
  return trimmed.slice(0, 30) + "...";
}

function getSelectedOptions(
  answers: SurveyAnswers,
  questionId: string,
): string[] {
  const answer = answers[questionId];
  if (!answer) return [];
  if (Array.isArray(answer)) {
    return answer.map((v) =>
      v.startsWith("__custom:") ? v.replace("__custom:", "") : v,
    );
  }
  return [answer];
}

/** 설문 답변 → 기획서 문서 생성 */
export function generatePlanDocument(
  survey: Survey,
  answers: SurveyAnswers,
): PlanDocument {
  const title = extractTitle(survey.idea);
  const targetUser = (answers["q1"] as string) || "";
  const coreProblems = getSelectedOptions(answers, "q2");
  const coreFeatures = getSelectedOptions(answers, "q3");
  const dataSources = getSelectedOptions(answers, "q4");
  const additionalNotes = (answers["q5"] as string) || "";

  const problemDefinition =
    coreProblems.length > 0
      ? coreProblems.map((p) => `• ${p}`).join("\n")
      : "";

  const features = coreFeatures.map((f) => ({
    id: generateFeatureId(),
    name: f,
    description: "",
  }));

  return {
    title,
    overview: `${title} 서비스는 ${targetUser || "사용자"}를 대상으로, ${coreProblems[0] || "핵심 문제 해결"}을 목표로 합니다.`,
    targetUser,
    problemDefinition,
    features,
    dataSources,
    additionalNotes,
  };
}

/** 기획서 문서 → FlowData 변환 */
export function generateFlowDataFromPlan(plan: PlanDocument): FlowData {
  const sections: Section[] = [];
  const connections: Connection[] = [];

  // Section 1: 사용자 진입
  const s1Steps: Step[] = [
    { id: generateStepId(), type: "start", label: "서비스 시작" },
    {
      id: generateStepId(),
      type: "action",
      label: `${plan.targetUser || "사용자"} 접속`,
    },
    { id: generateStepId(), type: "action", label: "요청 입력" },
  ];
  sections.push({ id: `section_1`, name: "사용자 진입", steps: s1Steps });
  connections.push(
    { from: s1Steps[0].id, to: s1Steps[1].id },
    { from: s1Steps[1].id, to: s1Steps[2].id },
  );

  // Section 2: 데이터 처리
  const s2Steps: Step[] = [];
  if (plan.dataSources.length > 0) {
    for (const source of plan.dataSources.slice(0, 3)) {
      s2Steps.push({ id: generateStepId(), type: "system", label: `${source} 연동` });
    }
  } else {
    s2Steps.push({ id: generateStepId(), type: "system", label: "데이터 수집" });
  }
  s2Steps.push({ id: generateStepId(), type: "decision", label: "데이터 유효성 확인" });
  sections.push({ id: `section_2`, name: "데이터 처리", steps: s2Steps });

  connections.push({ from: s1Steps[s1Steps.length - 1].id, to: s2Steps[0].id });
  for (let i = 0; i < s2Steps.length - 1; i++) {
    connections.push({ from: s2Steps[i].id, to: s2Steps[i + 1].id });
  }

  // Section 3: 핵심 기능
  const s3Steps: Step[] =
    plan.features.length > 0
      ? plan.features.slice(0, 5).map((f) => ({
          id: generateStepId(),
          type: "action" as const,
          label: f.name,
        }))
      : [{ id: generateStepId(), type: "action" as const, label: "핵심 기능 처리" }];
  sections.push({ id: `section_3`, name: "핵심 기능", steps: s3Steps });

  connections.push({ from: s2Steps[s2Steps.length - 1].id, to: s3Steps[0].id });
  for (let i = 0; i < s3Steps.length - 1; i++) {
    connections.push({ from: s3Steps[i].id, to: s3Steps[i + 1].id });
  }

  // Section 4: 결과 전달
  const s4Steps: Step[] = [
    { id: generateStepId(), type: "action", label: "결과 생성" },
    { id: generateStepId(), type: "action", label: "결과 전달" },
    { id: generateStepId(), type: "end", label: "완료" },
  ];
  sections.push({ id: `section_4`, name: "결과 전달", steps: s4Steps });

  connections.push({ from: s3Steps[s3Steps.length - 1].id, to: s4Steps[0].id });
  for (let i = 0; i < s4Steps.length - 1; i++) {
    connections.push({ from: s4Steps[i].id, to: s4Steps[i + 1].id });
  }

  return {
    title: plan.title,
    description: plan.overview,
    sections,
    connections,
  };
}

/** @deprecated - use generatePlanDocument + generateFlowDataFromPlan */
export function generateFlowData(
  survey: Survey,
  answers: SurveyAnswers,
): FlowData {
  const plan = generatePlanDocument(survey, answers);
  return generateFlowDataFromPlan(plan);
}
