export type Mode = "Ask" | "Explain" | "Review" | "Generate" | "Debug" | "Refactor";

export type ReviewFocus = "all" | "security" | "performance" | "style" | "bugs";
export type ExplainLevel = "beginner" | "intermediate" | "expert";
export type GenerateLang = "typescript" | "javascript" | "python" | "go" | "rust" | "java" | "css" | "sql";
export type GenerateStyle = "clean" | "production" | "documented";

export interface ModeOptions {
  // Explain options
  explainLevel?: ExplainLevel;
  // Review options
  reviewFocus?: ReviewFocus;
  // Generate options
  generateLang?: GenerateLang;
  generateStyle?: GenerateStyle;
}

export interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
}

export interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}
