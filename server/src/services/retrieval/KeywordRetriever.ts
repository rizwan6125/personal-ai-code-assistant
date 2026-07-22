import type { IndexedFile } from "@personal-ai/shared";

import { FileIndex } from "../indexing";

import type { Retriever } from "./Retriever";

/**
 * Performs keyword-based retrieval over indexed project files.
 */
export class KeywordRetriever implements Retriever {
  /**
   * Retrieves the highest-scoring files.
   */
  retrieve(
    index: FileIndex,
    keywords: string[],
    limit = 10
  ): IndexedFile[] {
    const normalizedKeywords = keywords.map((keyword) =>
      keyword.toLowerCase()
    );

    const ranked = index
      .getAll()
      .map((file) => ({
        file,
        score: this.calculateScore(
          file,
          normalizedKeywords
        ),
      }))
      .filter((item) => item.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, limit);

    return ranked.map((item) => item.file);
  }

  /**
   * Calculates a relevance score.
   */
  private calculateScore(
    file: IndexedFile,
    keywords: string[]
  ): number {
    let score = 0;

    const name = file.name.toLowerCase();
    const path = file.relativePath.toLowerCase();
    const extension = file.extension
      .replace(".", "")
      .toLowerCase();

    for (const keyword of keywords) {
      // Exact filename match
      if (name === keyword) {
        score += 20;
        continue;
      }

      // Filename starts with keyword
      if (name.startsWith(keyword)) {
        score += 12;
      }

      // Filename contains keyword
      if (name.includes(keyword)) {
        score += 8;
      }

      // Folder or path contains keyword
      if (path.includes(keyword)) {
        score += 5;
      }

      // File extension
      if (extension === keyword) {
        score += 2;
      }
    }

    return score;
  }
}