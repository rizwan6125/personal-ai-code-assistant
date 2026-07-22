import { STOP_WORDS } from "./dictionaries/StopWords";
import { SYNONYMS } from "./dictionaries/Synonyms";

/**
 * Analyzes a user's natural language query
 * and extracts searchable keywords.
 */
export class QueryAnalyzer {
  /**
   * Converts a natural language question
   * into searchable keywords.
   */
  analyze(query: string): string[] {
    const normalized = query
      .trim()
      .toLowerCase();

    const words = normalized
      .split(/\W+/)
      .filter(Boolean)
      .filter((word) => word.length > 1)
      .filter((word) => !STOP_WORDS.has(word));

    const keywords = new Set<string>();

    for (const word of words) {
      keywords.add(word);

      const synonyms = SYNONYMS[word];

      if (!synonyms) {
        continue;
      }

      for (const synonym of synonyms) {
        keywords.add(synonym);
      }
    }

    return [...keywords];
  }
}