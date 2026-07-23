import type { IndexedFile } from "@personal-ai/shared";

import { semanticSearch } from "../embeddings/semanticSearch";
import { vectorStore } from "../embeddings/vectorStore";
import { OllamaEmbeddingProvider } from "../embeddings/providers";
import { FileIndex } from "../indexing";

import { KeywordRetriever } from "./KeywordRetriever";

/**
 * Combines keyword and semantic retrieval.
 */
export class HybridRetriever {
  /**
   * Shared embedding provider.
   */
  private readonly embeddingProvider =
    new OllamaEmbeddingProvider();

  /**
   * Shared keyword retriever.
   */
  private readonly keywordRetriever =
    new KeywordRetriever();

  /**
   * Retrieves files using both keyword and semantic search.
   */
  async retrieve(
    index: FileIndex,
    query: string,
    keywords: string[],
    limit = 20
  ): Promise<IndexedFile[]> {
    // Keyword search
    const keywordFiles =
      this.keywordRetriever.retrieve(
        index,
        keywords,
        limit
      );

    // Semantic search
    const semanticMatches =
      await semanticSearch(
        query,
        this.embeddingProvider,
        vectorStore,
        limit
      );

    // Convert semantic matches into IndexedFiles
    const semanticFiles =
      semanticMatches
        .map((match) =>
          index
            .getAll()
            .find(
              (file) =>
                file.relativePath ===
                match.result.relativePath
            )
        )
        .filter(
          (
            file
          ): file is IndexedFile =>
            file !== undefined
        );

    // Merge keyword + semantic results
    const merged =
      new Map<string, IndexedFile>();

    for (const file of [
      ...keywordFiles,
      ...semanticFiles,
    ]) {
      merged.set(file.path, file);
    }

    return Array.from(
      merged.values()
    ).slice(0, limit);
  }
}