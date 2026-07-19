import type { ChatMessage } from "./ChatMessage";
import type { LLMProviderType } from "./LLMProviderType";

export interface ChatResponse {
  message: ChatMessage;

  provider: LLMProviderType;

  model: string;

  usage?: {
    promptTokens?: number;
    completionTokens?: number;
    totalTokens?: number;
  };
}