/**
 * Result of analysing a user's natural language query.
 */
export interface QueryAnalysis {
  /**
   * Searchable keywords extracted from the query.
   */
  keywords: string[];

  /**
   * Probable TypeScript symbols found in the query.
   */
  symbols: string[];
}