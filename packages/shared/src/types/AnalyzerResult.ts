import type { AnalyzerKeyword } from "./AnalyzerKeyword";

/**
 * Structured representation of a user query.
 */
export interface AnalyzerResult {
  /**
   * Search keywords.
   */
  keywords: AnalyzerKeyword[];

  /**
   * User intent.
   */
  intent: string;

  /**
   * Preferred file extensions.
   */
  fileTypes: string[];
}