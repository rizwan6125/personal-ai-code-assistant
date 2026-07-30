import type {
  ChatServiceRequest,
} from "@personal-ai/shared";

import { ContextService } from "../ContextService";

import type {
  ContextBuildResult,
  ContextStrategy,
} from "./ContextStrategy";

/**
 * Strategy for repository-wide questions.
 *
 * Examples:
 * - Explain the project architecture
 * - Summarize this repository
 * - Describe the overall design
 */
export class RepositoryContextStrategy
  implements ContextStrategy
{
  private readonly contextService =
    new ContextService();

  async build(
    request: ChatServiceRequest
  ): Promise<ContextBuildResult> {
    const repositorySummary =
      await this.contextService.buildRepositorySummary(
        request.projectPath
      );

    return {
      repositorySummary,
    };
  }
}