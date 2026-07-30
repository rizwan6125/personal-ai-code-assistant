import type {
  PlanStep,
  StepResult,
} from "@personal-ai/shared";

import { toolRouter } from "../tools/ToolRouter";
import { toolAdapter } from "./ToolAdapter";

/**
 * Executes a single plan step
 * using the Tool layer.
 */
export class ToolExecutor {
  /**
   * Executes one step.
   */
  async execute(
    step: PlanStep,
    projectPath: string
  ): Promise<StepResult> {
    try {
      const request =
        toolAdapter.toToolRequest(
          step,
          projectPath
        );

      const result =
        await toolRouter.execute(
          request
        );

      return {
        stepId: step.id,
        success:
          result !== undefined,
        output: result,
        error:
          result === undefined
            ? "Tool execution returned no result."
            : undefined,
      };
    } catch (error) {
      return {
        stepId: step.id,
        success: false,
        error:
          error instanceof Error
            ? error.message
            : "Unexpected tool execution error.",
      };
    }
  }
}

/**
 * Shared singleton.
 */
export const toolExecutor =
  new ToolExecutor();