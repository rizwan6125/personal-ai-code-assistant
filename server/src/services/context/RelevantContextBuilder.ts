import type {
  AIContext,
  ContextFile,
  CodeChunk,
} from "@personal-ai/shared";

import { ContextService } from "./ContextService";

/**
 * Builds enriched AI context for
 * a specific user request.
 *
 * Current retrieval strategy:
 * - Keyword search
 * - Identifier search
 * - Weighted scoring
 *
 * Future improvements:
 * - Semantic search
 * - Embedding similarity
 * - Symbol graph
 * - Conversation history
 */
export class RelevantContextBuilder {
  constructor(
    private readonly contextService =
      new ContextService()
  ) {}

  /**
   * Maximum number of files
   * included in the context.
   */
  private readonly maxFiles = 10;

  /**
   * Maximum number of chunks
   * included per file.
   */
  private readonly maxChunks = 3;

  /**
   * Builds the most relevant
   * context for an AI request.
   */
  async build(
    question: string,
    projectPath?: string
  ): Promise<AIContext | undefined> {
    const context =
      await this.contextService.buildRepositorySummary(
        projectPath
      );

    if (!context) {
      return undefined;
    }

    const keywords =
      this.extractKeywords(question);

    const identifiers =
      this.extractIdentifiers(question);

    const rankedFiles =
      this.rankFiles(
        context.files,
        keywords,
        identifiers
      ).map(file => ({
        ...file,
        chunks: this.rankChunks(
          file,
          keywords,
          identifiers
        ),
      }));

    return {
      ...context,
      files: rankedFiles,
    };
  }

  /**
   * Extract searchable keywords.
   */
  private extractKeywords(
    question: string
  ): string[] {
    return [
      ...new Set(
        question
          .toLowerCase()
          .split(/\W+/)
          .filter(word => word.length >= 3)
      ),
    ];
  }

  /**
   * Extract identifiers such as:
   *
   * OrderService
   * TradingEngine
   * RiskManager
   */
  private extractIdentifiers(
    question: string
  ): string[] {
    return (
      question.match(
        /\b[A-Za-z_][A-Za-z0-9_]*\b/g
      ) ?? []
    );
  }

  /**
   * Rank repository files.
   */
  private rankFiles(
    files: ContextFile[],
    keywords: string[],
    identifiers: string[]
  ): ContextFile[] {
    const ranked = [...files]
      .map(file => ({
        file,
        score: this.calculateScore(
          file,
          keywords,
          identifiers
        ),
      }))
      .filter(item => item.score > 0)
      .sort(
        (a, b) => b.score - a.score
      );

    if (ranked.length === 0) {
      return files.slice(0, this.maxFiles);
    }

    return ranked
      .slice(0, this.maxFiles)
      .map(item => item.file);
  }

  /**
   * Calculates file relevance.
   */
  private calculateScore(
    file: ContextFile,
    keywords: string[],
    identifiers: string[]
  ): number {
    let score = 0;

    const name =
      file.name.toLowerCase();

    const relativePath =
      file.relativePath.toLowerCase();

    const path =
      file.path.toLowerCase();

    const content = file.chunks
      .map(chunk => chunk.content)
      .join("\n")
      .toLowerCase();

    for (const keyword of keywords) {
      if (name === keyword) {
        score += 12;
      }

      if (name.includes(keyword)) {
        score += 8;
      }

      if (
        relativePath.includes(keyword)
      ) {
        score += 5;
      }

      if (path.includes(keyword)) {
        score += 2;
      }

      score +=
        this.countOccurrences(
          content,
          keyword
        ) * 2;
    }

    for (const identifier of identifiers) {
      if (
        file.name.includes(identifier)
      ) {
        score += 15;
      }

      score +=
        this.countOccurrences(
          content,
          identifier.toLowerCase()
        ) * 5;
    }

    return score;
  }

  /**
   * Rank chunks inside a file.
   */
  private rankChunks(
    file: ContextFile,
    keywords: string[],
    identifiers: string[]
  ): CodeChunk[] {
    const ranked = [...file.chunks]
      .map(chunk => ({
        chunk,
        score:
          this.calculateChunkScore(
            chunk.content,
            keywords,
            identifiers
          ),
      }))
      .filter(item => item.score > 0)
      .sort(
        (a, b) => b.score - a.score
      );

    if (ranked.length === 0) {
      return file.chunks.slice(
        0,
        this.maxChunks
      );
    }

    return ranked
      .slice(0, this.maxChunks)
      .map(item => item.chunk);
  }

  /**
   * Calculates chunk relevance.
   */
  private calculateChunkScore(
    content: string,
    keywords: string[],
    identifiers: string[]
  ): number {
    const text =
      content.toLowerCase();

    let score = 0;

    for (const keyword of keywords) {
      score +=
        this.countOccurrences(
          text,
          keyword
        );
    }

    for (const identifier of identifiers) {
      score +=
        this.countOccurrences(
          text,
          identifier.toLowerCase()
        ) * 3;
    }

    return score;
  }

  /**
   * Count keyword occurrences.
   */
  private countOccurrences(
    text: string,
    keyword: string
  ): number {
    if (!keyword) {
      return 0;
    }

    let count = 0;
    let index = 0;

    while (
      (index = text.indexOf(
        keyword,
        index
      )) !== -1
    ) {
      count++;
      index += keyword.length;
    }

    return count;
  }
}

/**
 * Shared singleton.
 */
export const relevantContextBuilder =
  new RelevantContextBuilder();