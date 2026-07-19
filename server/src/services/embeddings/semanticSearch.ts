import type { SearchMatch } from "@personal-ai/shared";

import { SEARCH_CONFIG } from "../../config/search";

import { VectorIndex } from "./VectorIndex";
import type { EmbeddingProvider } from "./providers/EmbeddingProvider";
import { cosineSimilarity } from "./cosineSimilarity";

/**
 * Performs semantic search over embedded code chunks.
 */
export async function semanticSearch(
  query: string,
  provider: EmbeddingProvider,
  vectorIndex: VectorIndex,
  limit: number = SEARCH_CONFIG.DEFAULT_RESULT_LIMIT
): Promise<SearchMatch[]> {
  const trimmedQuery = query.trim();

  if (!trimmedQuery) {
    return [];
  }

  // Generate an embedding for the user's query
  const queryEmbedding = await provider.generateEmbedding(trimmedQuery);

  // Calculate similarity for every indexed chunk
  const rankedChunks = vectorIndex
    .getAll()
    .map((chunk) => ({
      chunk,
      score: cosineSimilarity(
        queryEmbedding.vector,
        chunk.embedding.vector
      ),
    }))
    .filter(
      ({ score }) =>
        score >= SEARCH_CONFIG.MIN_SIMILARITY_SCORE
    )
    .sort((a, b) => b.score - a.score)
    .slice(0, limit);

  // Assign ranking positions
  return rankedChunks.map((item, index) => ({
    rank: index + 1,
    score: item.score,
    result: item.chunk,
  }));
}