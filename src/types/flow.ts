export type StepType = "start" | "end" | "screen" | "action" | "decision" | "system";

export interface Step {
  id: string;
  type: StepType;
  label: string;
  description?: string;
}

export interface Section {
  id: string;
  name: string;
  steps: Step[];
}

export interface Connection {
  from: string;
  to: string;
  label?: string;
}

export interface FlowData {
  title: string;
  description: string;
  sections: Section[];
  connections: Connection[];
}

export interface Project {
  id: string;
  name: string;
  createdAt: string;
  updatedAt: string;
  flowData: FlowData;
}
