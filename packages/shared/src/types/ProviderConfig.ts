import type { LLMProviderType } from "./LLMProviderType";

export interface ProviderConfig {
  provider: LLMProviderType;

  model: string;

  apiKey?: string;

  baseUrl?: string;

  timeout?: number;
}