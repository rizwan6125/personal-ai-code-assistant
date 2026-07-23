import type {
  AIContext,
  ChatServiceRequest,
} from "@personal-ai/shared";

export interface ContextStrategy {
  build(
    request: ChatServiceRequest
  ): Promise<AIContext | undefined>;
}