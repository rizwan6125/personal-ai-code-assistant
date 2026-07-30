/**
 * Structured AI review.
 */
export interface ReviewReport {
  summary: string;

  critical: string[];

  warnings: string[];

  suggestions: string[];

  positives: string[];
}

/**
 * Parses AI review output.
 */
export class ReviewParser {
  /**
   * Converts Markdown into a
   * structured review.
   *
   * NOTE:
   * Initial implementation keeps
   * the entire response as the
   * summary.
   */
  parse(
    response: string
  ): ReviewReport {
    return {
      summary: response.trim(),
      critical: [],
      warnings: [],
      suggestions: [],
      positives: [],
    };
  }
}

/**
 * Shared singleton.
 */
export const reviewParser =
  new ReviewParser();