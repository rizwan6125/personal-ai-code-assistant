import type {
  ChatServiceRequest,
} from "@personal-ai/shared";

import { ContextService } from "../ContextService";
import { RetrievalContextService } from "../../retrieval/RetrievalContextService";

import type {
  ContextBuildResult,
  ContextStrategy,
} from "./ContextStrategy";

/**
 * Default strategy used for
 * general AI questions.
 */
export class GeneralContextStrategy
  implements ContextStrategy
{
  private readonly contextService =
    new ContextService();

  private readonly retrievalContextService =
    new RetrievalContextService();

  async build(
    request: ChatServiceRequest
  ): Promise<ContextBuildResult> {
    const repositorySummary =
      await this.contextService.buildRepositorySummary(
        request.projectPath
      );

    const fileIndex =
      this.contextService.getFileIndex(
        request.projectPath
      );

    let retrievedContext:
      | string
      | undefined;

    if (fileIndex) {
      const lastMessage =
        request.messages.at(-1);

      if (lastMessage) {
        retrievedContext =
          await this.retrievalContextService.build(
            fileIndex,
            lastMessage.content
          );
      }
    }

    return {
      repositorySummary,
      retrievedContext,
    };
  }
}