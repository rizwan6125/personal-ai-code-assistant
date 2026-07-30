import type { IndexedFile } from "@personal-ai/shared";

import { vectorStore } from "../embeddings/vectorStore";
import { VectorIndex } from "../embeddings/VectorIndex";
import { OllamaEmbeddingProvider } from "../embeddings/providers";
import { FileIndex } from "../indexing";

import { DefaultSemanticRetriever } from "./DefaultSemanticRetriever";
import { KeywordRetriever } from "./KeywordRetriever";
import { QueryAnalyzer } from "./QueryAnalyzer";
import type { RetrievalCandidate } from "./RetrievalCandidate";
import type { SemanticRetriever } from "./SemanticRetriever";

/**
 * Combines keyword and semantic retrieval.
 *
 * Future ranking signals:
 * - Semantic similarity
 * - Keyword matching
 * - Symbol matching
 * - Dependency graph
 * - Repository intelligence
 */
export class HybridRetriever {
  constructor(
  private readonly keywordRetriever =
    new KeywordRetriever(),
  private readonly queryAnalyzer =
    new QueryAnalyzer(),
  private readonly semanticRetriever: SemanticRetriever =
    new DefaultSemanticRetriever(
      new OllamaEmbeddingProvider(),
      vectorStore
    )
) {}

  /**
   * Merges retrieval candidates by file path.
   */
  private mergeCandidate(
    candidates: Map<string, RetrievalCandidate>,
    candidate: RetrievalCandidate
  ): void {
    const existing = candidates.get(
      candidate.file.path
    );

    if (!existing) {
      candidates.set(
        candidate.file.path,
        candidate
      );
      return;
    }

    existing.score += candidate.score;

    existing.keywordScore =
      (existing.keywordScore ?? 0) +
      (candidate.keywordScore ?? 0);

    existing.semanticScore =
      (existing.semanticScore ?? 0) +
      (candidate.semanticScore ?? 0);

    existing.symbolScore =
      (existing.symbolScore ?? 0) +
      (candidate.symbolScore ?? 0);

    existing.dependencyScore =
      (existing.dependencyScore ?? 0) +
      (candidate.dependencyScore ?? 0);
  }

  /**
   * Retrieves relevant files.
   */
  async retrieve(
    index: FileIndex,
    query: string,
    keywords?: string[],
    limit = 20
  ): Promise<IndexedFile[]> {
    // Empty queries should not trigger retrieval.
    if (!query.trim()) {
      return [];
    }

    const analysis =
      this.queryAnalyzer.analyze(query);

    const analyzedKeywords =
      keywords ?? analysis.keywords;

    // Build a lookup table once for fast access.
    const filesByRelativePath =
      new Map(
        index.getAll().map(file => [
          file.relativePath,
          file,
        ])
      );

    // -----------------------------
    // Keyword retrieval
    // -----------------------------
    const keywordCandidates =
      this.keywordRetriever.retrieveCandidates(
        index,
        analyzedKeywords,
        limit
      );

    // -----------------------------
    // Semantic retrieval
    // -----------------------------
    const semanticMatches =
      await this.semanticRetriever.retrieve(
        query,
        limit
      );

    const semanticFiles =
      semanticMatches
        .map(match =>
          filesByRelativePath.get(
            match.result.relativePath
          )
        )
        .filter(
          (
            file
          ): file is IndexedFile =>
            file !== undefined
        );

    // -----------------------------
    // Merge results
    // -----------------------------
    const candidates =
      new Map<
        string,
        RetrievalCandidate
      >();

    for (const candidate of keywordCandidates) {
      this.mergeCandidate(
        candidates,
        candidate
      );
    }

    for (const file of semanticFiles) {
      this.mergeCandidate(
        candidates,
        {
          file,
          score: 1,
          semanticScore: 1,
        }
      );
    }

    return Array.from(
      candidates.values()
    )
      .sort(
        (a, b) => b.score - a.score
      )
      .slice(0, limit)
      .map(
        candidate => candidate.file
      );
  }
}

/**
 * Shared singleton.
 */
export const hybridRetriever =
  new HybridRetriever();