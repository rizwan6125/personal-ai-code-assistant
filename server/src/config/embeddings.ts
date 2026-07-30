export const EMBEDDING_CONFIG = {
  /**
   * Ollama embedding model.
   */
  MODEL: process.env.EMBEDDING_MODEL ?? "nomic-embed-text",

  /**
   * Ollama base URL.
   */
  BASE_URL:
    process.env.EMBEDDING_BASE_URL ??
    "http://localhost:11434",

  /**
   * Number of concurrent embedding requests.
   */
  MAX_CONCURRENT_REQUESTS: 1,

  /**
   * Request timeout (ms).
   */
  TIMEOUT: 30000,
} as const;