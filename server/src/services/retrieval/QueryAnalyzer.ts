/**
 * Analyzes a user's natural language query and extracts searchable keywords.
 */
export class QueryAnalyzer {
  /**
   * Converts a natural language question into searchable keywords.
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

/**
 * Common English words that provide little value for code retrieval.
 */
const STOP_WORDS = new Set([
  "a",
  "an",
  "and",
  "are",
  "about",
  "as",
  "at",
  "by",
  "find",
  "for",
  "from",
  "get",
  "how",
  "implement",
  "implemented",
  "in",
  "is",
  "it",
  "of",
  "on",
  "or",
  "show",
  "tell",
  "the",
  "this",
  "to",
  "what",
  "when",
  "where",
  "which",
  "who",
  "why",
  "with",
]);

/**
 * Domain-specific synonyms used during keyword expansion.
 */
const SYNONYMS: Record<string, string[]> = {
  authentication: [
    "auth",
    "login",
    "jwt",
    "passport",
    "middleware",
  ],

  authorization: [
    "auth",
    "permission",
    "role",
  ],

  login: [
    "signin",
    "auth",
  ],

  logout: [
    "signout",
    "auth",
  ],

  api: [
    "controller",
    "route",
    "endpoint",
  ],

  database: [
    "db",
    "sql",
    "sqlite",
    "postgres",
    "mongodb",
  ],

  config: [
    "configuration",
    "settings",
    "env",
  ],

  user: [
    "account",
    "profile",
  ],

  component: [
    "tsx",
    "jsx",
    "react",
  ],

  service: [
    "provider",
    "manager",
    "helper",
  ],
};