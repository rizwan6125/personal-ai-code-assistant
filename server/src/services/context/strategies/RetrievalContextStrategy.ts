import type {
  AIContext,
  ChatServiceRequest,
} from "@personal-ai/shared";

import type { ContextStrategy } from "./ContextStrategy";

export class RetrievalContextStrategy
  implements ContextStrategy
{
  async build(
    request: ChatServiceRequest
  ): Promise<AIContext | undefined> {
    return undefined;
  }
}