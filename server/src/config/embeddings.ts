/**
 * Embedding configuration.
 */
export const EMBEDDING_CONFIG = {
  /**
   * Maximum number of embedding requests
   * processed concurrently.
   */
  MAX_CONCURRENT_REQUESTS: 4,

  /**
   * Default embedding model.
   */
  DEFAULT_MODEL: "dummy",
} as const;