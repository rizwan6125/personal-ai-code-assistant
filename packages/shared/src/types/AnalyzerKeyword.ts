/**
 * A searchable keyword extracted from a user query.
 */
export interface AnalyzerKeyword {
  /**
   * Keyword value.
   */
  value: string;

  /**
   * Relative importance.
   */
  weight: number;
}