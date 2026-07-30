import { semanticSearch } from "../embeddings/semanticSearch";
import type { EmbeddingProvider } from "../embeddings/providers/EmbeddingProvider";
import { VectorIndex } from "../embeddings/VectorIndex";

import type { SemanticRetriever } from "./SemanticRetriever";

/**
 * Default implementation backed by the vector index.
 */
export class DefaultSemanticRetriever
  implements SemanticRetriever
{
  constructor(
    private readonly embeddingProvider: EmbeddingProvider,
    private readonly vectorIndex: VectorIndex
  ) {}

  async retrieve(
    query: string,
    limit = 20
  ) {
    return semanticSearch(
      query,
      this.embeddingProvider,
      this.vectorIndex,
      limit
    );
  }
}