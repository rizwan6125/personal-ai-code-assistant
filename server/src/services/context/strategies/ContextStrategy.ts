import type {
  AIContext,
  ChatServiceRequest,
} from "@personal-ai/shared";

/**
 * Result returned by every
 * context strategy.
 */
export interface ContextBuildResult {
  repositorySummary?: AIContext;
  retrievedContext?: string;
  codeContext?: string;
}

/**
 * Contract for all context strategies.
 */
export interface ContextStrategy {
  build(
    request: ChatServiceRequest
  ): Promise<ContextBuildResult>;
}