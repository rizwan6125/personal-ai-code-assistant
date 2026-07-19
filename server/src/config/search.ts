/**
 * Semantic search configuration.
 */
export const SEARCH_CONFIG = {
  /**
   * Default number of search results.
   */
  DEFAULT_RESULT_LIMIT: 10,

  /**
   * Minimum cosine similarity score
   * required for a match.
   */
  MIN_SIMILARITY_SCORE: 0.2,
} as const;