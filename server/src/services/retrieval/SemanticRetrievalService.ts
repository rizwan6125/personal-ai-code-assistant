import type { EmbeddingChunk } from "@personal-ai/shared";

import { embeddingProvider } from "../embeddings";
import { vectorIndex } from "../embeddings";

/**
 * Retrieves the most relevant chunks
 * using cosine similarity.
 */
export class SemanticRetrievalService {
  /**
   * Retrieve the most relevant chunks
   * for a user question.
   */
  async retrieve(
    question: string,
    limit = 10
  ): Promise<EmbeddingChunk[]> {
    const queryEmbedding =
      await embeddingProvider.generateEmbedding(question);

    const scored = vectorIndex
      .getAll()
      .map((chunk) => ({
        chunk,
        score: cosineSimilarity(
          queryEmbedding,
          chunk.embedding
        ),
      }))
      .sort((a, b) => b.score - a.score)
      .slice(0, limit);

    return scored.map((item) => item.chunk);
  }
}

function cosineSimilarity(
  a: number[],
  b: number[]
): number {
  let dot = 0;
  let normA = 0;
  let normB = 0;

  for (let i = 0; i < a.length; i++) {
    dot += a[i] * b[i];
    normA += a[i] * a[i];
    normB += b[i] * b[i];
  }

  return dot / (Math.sqrt(normA) * Math.sqrt(normB));
}

export const semanticRetrievalService =
  new SemanticRetrievalService();