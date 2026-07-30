import type {
  ChatServiceRequest,
} from "@personal-ai/shared";

import type {
  ContextBuildResult,
  ContextStrategy,
} from "./ContextStrategy";

/**
 * Strategy for current-file questions.
 *
 * Examples:
 * - Explain this function
 * - What does this class do?
 * - Review the current file
 *
 * No additional repository or retrieval context is required.
 * The AST/code context is built separately by ContextBuilder.
 */
export class CurrentFileContextStrategy
  implements ContextStrategy
{
  async build(
    _request: ChatServiceRequest
  ): Promise<ContextBuildResult> {
    return {};
  }
}