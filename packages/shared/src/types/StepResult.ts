/**
 * Result of executing a single
 * plan step.
 */
export interface StepResult {
  /**
   * Step identifier.
   */
  stepId: string;

  /**
   * Whether execution succeeded.
   */
  success: boolean;

  /**
   * Optional output returned by
   * the executed tool.
   */
  output?: unknown;

  /**
   * Error message if execution
   * failed.
   */
  error?: string;
}