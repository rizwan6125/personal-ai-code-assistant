import type {
  Plan,
  StepResult,
} from "@personal-ai/shared";

/**
 * Represents the current execution
 * progress of an agent plan.
 */
export interface ExecutionProgress {
  /**
   * Total number of steps.
   */
  total: number;

  /**
   * Successfully completed steps.
   */
  completed: number;

  /**
   * Remaining steps.
   */
  remaining: number;

  /**
   * Whether execution has failed.
   */
  failed: boolean;

  /**
   * Percentage completed.
   */
  percentage: number;
}

/**
 * Tracks the execution
 * progress of an agent plan.
 */
export class ProgressTracker {
  /**
   * Returns execution progress.
   */
  getProgress(
    plan: Plan,
    results: StepResult[]
  ): ExecutionProgress {
    const total =
      plan.steps.length;

    const completed =
      results.filter(
        (result) => result.success
      ).length;

    const failed =
      results.some(
        (result) => !result.success
      );

    const remaining =
      Math.max(
        total - results.length,
        0
      );

    return {
      total,
      completed,
      remaining,
      failed,
      percentage:
        total === 0
          ? 100
          : Math.round(
              (completed /
                total) *
                100
            ),
    };
  }
}

/**
 * Shared singleton.
 */
export const progressTracker =
  new ProgressTracker();