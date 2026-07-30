import type { IndexedFile } from "@personal-ai/shared";

/**
 * Represents a retrieved file together
 * with its relevance information.
 *
 * Additional ranking signals can be
 * added over time without changing
 * the retrieval pipeline.
 */
export interface RetrievalCandidate {
  /**
   * Retrieved source file.
   */
  file: IndexedFile;

  /**
   * Final ranking score.
   */
  score: number;

  /**
   * Optional semantic similarity score.
   */
  semanticScore?: number;

  /**
   * Optional keyword relevance score.
   */
  keywordScore?: number;

  /**
   * Optional symbol matching score.
   */
  symbolScore?: number;

  /**
   * Optional dependency relevance score.
   */
  dependencyScore?: number;
}