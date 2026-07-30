import type {
  Plan,
  PlanStep,
  StepResult,
} from "@personal-ai/shared";

/**
 * Handles execution failures and
 * determines whether a plan can
 * be recovered.
 */
export class RecoveryEngine {
  /**
   * Returns the first failed step,
   * if any.
   */
  getFailedStep(
    plan: Plan,
    results: StepResult[]
  ): PlanStep | undefined {
    const failed =
      results.find(
        (result) => !result.success
      );

    if (!failed) {
      return undefined;
    }

    return plan.steps.find(
      (step) =>
        step.id ===
        failed.stepId
    );
  }

  /**
   * Determines whether recovery
   * should be attempted.
   *
   * Currently any failed step is
   * considered recoverable.
   * Future versions can inspect
   * retry counts, error types and
   * tool capabilities.
   */
  canRecover(
    results: StepResult[]
  ): boolean {
    return results.some(
      (result) =>
        !result.success &&
        !!result.error
    );
  }
}

/**
 * Shared singleton.
 */
export const recoveryEngine =
  new RecoveryEngine();