import type {
  AIContext,
  ChatServiceRequest,
} from "@personal-ai/shared";

/**
 * Strategy interface for building AI context.
 */
export interface ContextProvider {
  build(
    request: ChatServiceRequest
  ): Promise<AIContext | undefined>;
}