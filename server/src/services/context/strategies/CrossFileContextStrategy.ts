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
 * Strategy for questions that require
 * information from multiple files.
 *
 * Examples:
 * - Find where this function is used
 * - Show related classes
 * - Trace the execution flow
 */
export class CrossFileContextStrategy
  implements ContextStrategy
{
  private readonly contextService =
    new ContextService();

  private readonly retrievalContextService =
    new RetrievalContextService();

  async build(
    request: ChatServiceRequest
  ): Promise<ContextBuildResult> {
    const fileIndex =
      this.contextService.getFileIndex(
        request.projectPath
      );

    if (!fileIndex) {
      return {};
    }

    const lastMessage =
      request.messages.at(-1);

    if (!lastMessage) {
      return {};
    }

    const retrievedContext =
      await this.retrievalContextService.build(
        fileIndex,
        lastMessage.content
      );

    return {
      retrievedContext,
    };
  }
}