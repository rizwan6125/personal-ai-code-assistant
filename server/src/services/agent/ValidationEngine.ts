import type {
  Plan,
  StepResult,
} from "@personal-ai/shared";

/**
 * Validates the outcome of an
 * executed plan.
 */
export class ValidationEngine {
  /**
   * Determines whether a plan
   * completed successfully.
   */
  validate(
    plan: Plan,
    results: StepResult[]
  ): boolean {
    // Every planned step should
    // produce exactly one result.
    if (
      results.length !==
      plan.steps.length
    ) {
      return false;
    }

    // Validate each result.
    for (let index = 0; index < results.length; index++) {
      const result =
        results[index];

      const step =
        plan.steps[index];

      // Result belongs to the
      // expected step.
      if (
        result.stepId !==
        step.id
      ) {
        return false;
      }

      // Failed steps should
      // include an error.
      if (
        !result.success &&
        !result.error
      ) {
        return false;
      }
    }

    return results.every(
      (result) =>
        result.success
    );
  }
}

/**
 * Shared singleton.
 */
export const validationEngine =
  new ValidationEngine();