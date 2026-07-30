/**
 * Supported AI capabilities.
 */
export enum AICapability {
  PLAN = "plan",

  GENERATE = "generate",

  REVIEW = "review",

  REFACTOR = "refactor",

  FIX = "fix",

  TEST = "test",
}

/**
 * Natural-language request
 * for an AI capability.
 */
export interface AICapabilityRequest {
  capability: AICapability;

  instruction: string;

  projectPath?: string;
}

/**
 * Result returned by an
 * capability.
 */
export interface AICapabilityResult {
  capability: AICapability;

  content: string;
}