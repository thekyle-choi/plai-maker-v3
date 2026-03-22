export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: number;
}

export interface GeneratedFile {
  id: string;
  name: string;
  path: string;
  language: "html" | "css" | "typescript" | "tsx" | "json" | "mjs";
  content: string;
}

export type PreviewTab = "preview" | "code";
