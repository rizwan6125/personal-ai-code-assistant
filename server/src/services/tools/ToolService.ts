import { ToolType } from "@personal-ai/shared";
import { toolClassifier } from "./ToolClassifier";
import { toolRouter } from "./ToolRouter";

import type { ToolResponse } from "./ToolResponse";

/**
 * Coordinates IDE tool execution.
 */
export class ToolService {
  /**
   * Executes an IDE tool if the user
   * request matches one.
   */
  async execute(
    question: string,
    projectPath: string
  ): Promise<ToolResponse | undefined> {
    const toolType =
      toolClassifier.classify(question);

    if (toolType === ToolType.NONE) {
      return;
    }

    return toolRouter.execute({
      type: toolType,
      question,
      projectPath,
    });
  }
}

export const toolService =
  new ToolService();