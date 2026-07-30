import type { SearchMatch } from "@personal-ai/shared";

/**
 * Contract for semantic retrieval.
 */
export interface SemanticRetriever {
  /**
   * Retrieves the most relevant semantic matches.
   */
  retrieve(
    query: string,
    limit?: number
  ): Promise<SearchMatch[]>;
}