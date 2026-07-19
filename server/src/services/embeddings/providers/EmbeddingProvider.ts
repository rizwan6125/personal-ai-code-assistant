import type { Embedding } from "@personal-ai/shared";

/**
 * Contract for embedding providers.
 */
export interface EmbeddingProvider {
  /**
   * Generate an embedding vector for a piece of text.
   */
  generateEmbedding(text: string): Promise<Embedding>;
}