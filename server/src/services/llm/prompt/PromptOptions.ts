import type { AIContext } from "@personal-ai/shared";

export interface PromptOptions {
  question: string;

  context?: AIContext;

  includeInstructions?: boolean;
}