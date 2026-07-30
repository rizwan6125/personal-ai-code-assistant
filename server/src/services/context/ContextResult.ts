import type { AIContext } from "@personal-ai/shared";

export interface ContextResult {
  /**
   * High-level repository summary.
   */
  repositorySummary?: AIContext;

  /**
   * Code retrieved specifically for the
   * current user question.
   */
  retrievedContext?: string;
}