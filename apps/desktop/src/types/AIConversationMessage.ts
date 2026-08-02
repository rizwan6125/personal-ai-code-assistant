export type AIMessageRole =
  | "user"
  | "assistant"
  | "system";

export interface AIConversationMessage {
  id: string;

  role: AIMessageRole;

  content: string;

  createdAt: Date;

  loading?: boolean;

  error?: boolean;
}