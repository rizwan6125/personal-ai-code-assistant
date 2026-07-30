import type {
  Plan,
  StepResult,
} from "@personal-ai/shared";

import { toolExecutor } from "./ToolExecutor";

/**
 * Executes agent plans.
 */
export class ExecutionEngine {
  /**
   * Executes every step in order.
   *
   * Execution stops immediately if
   * any step fails.
   */
  async execute(
  plan: Plan,
  projectPath: string
): Promise<StepResult[]> {
  const results: StepResult[] = [];

  for (const step of plan.steps) {
    let result: StepResult;

    try {
      result =
        await toolExecutor.execute(
          step,
          projectPath
        );
    } catch (error) {
  result = {
    stepId: step.id,
    success: false,
    output: undefined,
    error:
      error instanceof Error
        ? error.message
        : "Unexpected execution error.",
  };
}

    results.push(result);

    if (!result.success) {
      break;
    }
  }

  return results;
}
}

/**
 * Shared singleton.
 */
export const executionEngine =
  new ExecutionEngine();