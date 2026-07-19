import type { IndexedFile } from "@personal-ai/shared";

import { FileIndex } from "../indexing";

/**
 * Performs keyword-based retrieval over indexed project files.
 */
import type { Retriever } from "./Retriever";

export class KeywordRetriever
  implements Retriever {
  /**
   * Retrieves the most relevant files for the provided keywords.
   */
  retrieve(
    index: FileIndex,
    keywords: string[],
    limit = 10
  ): IndexedFile[] {
    const ranked = index
      .getAll()
      .map((file) => ({
        file,
        score: this.calculateScore(file, keywords),
      }))
      .filter((item) => item.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, limit);

    return ranked.map((item) => item.file);
  }

  /**
   * Calculates a relevance score for a file.
   */
  private calculateScore(
    file: IndexedFile,
    keywords: string[]
  ): number {
    let score = 0;

    const name = file.name.toLowerCase();
    const relativePath =
      file.relativePath.toLowerCase();
    const extension =
      file.extension.toLowerCase();

    for (const keyword of keywords) {
      if (name === keyword) {
        score += 10;
      }

      if (name.includes(keyword)) {
        score += 8;
      }

      if (relativePath.includes(keyword)) {
        score += 6;
      }

      if (extension === keyword) {
        score += 2;
      }
    }

    return score;
  }
}