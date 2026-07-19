/**
 * Statistics collected during retrieval.
 */
export interface RetrievalStatistics {
  /**
   * Number of retrieved files.
   */
  fileCount: number;

  /**
   * Total number of characters in the generated context.
   */
  characterCount: number;

  /**
   * Retrieval execution time in milliseconds.
   */
  durationMs: number;
}