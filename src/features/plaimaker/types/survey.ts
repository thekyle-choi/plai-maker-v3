export type QuestionType = "select" | "multiselect" | "text";

export interface SurveyQuestion {
  id: string;
  order: number;
  title: string;
  description: string;
  type: QuestionType;
  required: boolean;
  options?: string[];
  allowCustom?: boolean;
}

export interface Survey {
  idea: string;
  questions: SurveyQuestion[];
}

export type SurveyAnswers = Record<string, string | string[]>;

// ─── Plan Document ─── //

export interface PlanFeature {
  id: string;
  name: string;
  description: string;
}

export interface PlanDocument {
  title: string;
  overview: string;
  targetUser: string;
  problemDefinition: string;
  features: PlanFeature[];
  dataSources: string[];
  additionalNotes: string;
}
