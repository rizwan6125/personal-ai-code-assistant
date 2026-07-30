import type {
  PlanStep,
} from "@personal-ai/shared";

import type {
  ToolRequest,
} from "../tools";

/**
 * Converts an agent plan step
 * into a ToolRequest understood
 * by the existing Tool layer.
 */
export class ToolAdapter {
  /**
   * Creates a ToolRequest from
   * a plan step.
   */
  toToolRequest(
    step: PlanStep,
    projectPath: string
  ): ToolRequest {
    return {
      type: step.tool,
      question:
        step.input.goal,
      projectPath,
    };
  }
}

export const toolAdapter =
  new ToolAdapter();