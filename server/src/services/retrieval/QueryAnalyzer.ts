import type { QueryAnalysis } from "./QueryAnalysis";

import { SymbolExtractor } from "./SymbolExtractor";

import { STOP_WORDS } from "./dictionaries/StopWords";
import { SYNONYMS } from "./dictionaries/Synonyms";

/**
 * Analyzes a user's natural language query
 * and extracts searchable information.
 */
export class QueryAnalyzer {
  /**
   * Extract probable TypeScript symbols.
   */
  private readonly symbolExtractor =
    new SymbolExtractor();

  /**
   * Returns structured query analysis.
   */
  analyze(
    query: string
  ): QueryAnalysis {
    const normalized = query
      .trim()
      .toLowerCase();

    const words = normalized
      .split(/\W+/)
      .filter(Boolean)
      .filter(
        (word) => word.length > 1
      )
      .filter(
        (word) =>
          !STOP_WORDS.has(word)
      );

    const keywords =
      new Set<string>();

    for (const word of words) {
      keywords.add(word);

      const synonyms =
        SYNONYMS[word];

      if (!synonyms) {
        continue;
      }

      for (const synonym of synonyms) {
        keywords.add(synonym);
      }
    }

    const symbols =
      this.symbolExtractor.extract(query);

    return {
      keywords: [...keywords],
      symbols,
    };
  }
}

/**
 * Shared singleton.
 */
export const queryAnalyzer =
  new QueryAnalyzer();