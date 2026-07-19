import type {
  LLMProviderType,
  ProviderConfig,
} from "@personal-ai/shared";

const provider = (process.env.LLM_PROVIDER ??
  "mock") as LLMProviderType;

export const llmConfig: ProviderConfig = {
  provider,
  model: process.env.LLM_MODEL ?? "mock-model",
  apiKey: process.env.LLM_API_KEY,
  baseUrl: process.env.LLM_BASE_URL,
  timeout: process.env.LLM_TIMEOUT
    ? Number(process.env.LLM_TIMEOUT)
    : 30000,
};