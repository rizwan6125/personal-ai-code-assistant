import type { IndexedFile } from "@personal-ai/shared";

import { FileIndex } from "../indexing";

import type { RetrievalCandidate } from "./RetrievalCandidate";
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
    return this.retrieveCandidates(
      index,
      keywords,
      limit
    ).map(
      (candidate) => candidate.file
    );
  }

  /**
   * Retrieves scored candidates.
   */
  retrieveCandidates(
    index: FileIndex,
    keywords: string[],
    limit = 10
  ): RetrievalCandidate[] {
    const normalizedKeywords =
      keywords.map((keyword) =>
        keyword.toLowerCase()
      );

    return index
      .getAll()
      .map((file) => {
        const score =
          this.calculateScore(
            file,
            normalizedKeywords
          );

        return {
          file,
          score,
          keywordScore: score,
        };
      })
      .filter(
        (candidate) =>
          candidate.score > 0
      )
      .sort(
        (a, b) =>
          b.score - a.score
      )
      .slice(0, limit);
  }

  /**
   * Calculates a relevance score.
   */
  private calculateScore(
    file: IndexedFile,
    keywords: string[]
  ): number {
    let score = 0;

    const name =
      file.name.toLowerCase();

    const path =
      file.relativePath.toLowerCase();

    const extension =
      file.extension
        .replace(".", "")
        .toLowerCase();

    for (const keyword of keywords) {
      if (name === keyword) {
        score += 20;
        continue;
      }

      if (name.startsWith(keyword)) {
        score += 12;
      }

      if (name.includes(keyword)) {
        score += 8;
      }

      if (path.includes(keyword)) {
        score += 5;
      }

      if (extension === keyword) {
        score += 2;
      }
    }

    return score;
  }
}