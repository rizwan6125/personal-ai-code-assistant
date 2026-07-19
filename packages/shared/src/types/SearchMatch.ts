import { EmbeddingChunk } from "./EmbeddingChunk";

/**
 * Represents a semantic search result.
 */
export interface SearchMatch {
  /**
   * Ranking position.
   */
  rank: number;

  /**
   * Similarity score between the query
   * and the code chunk.
   */
  score: number;

  /**
   * Matching embedded code chunk.
   */
  result: EmbeddingChunk;
}