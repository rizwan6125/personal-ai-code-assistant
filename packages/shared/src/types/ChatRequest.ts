import type { ChatMessage } from "./ChatMessage";

export interface ChatRequest {
  messages: ChatMessage[];

  temperature?: number;

  maxTokens?: number;

  stream?: boolean;
}