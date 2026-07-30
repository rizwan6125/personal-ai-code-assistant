/**
 * High-level code intelligence actions.
 *
 * This enum is independent from ContextIntent.
 * It describes what the user wants to do,
 * not what context should be loaded.
 */
export enum CodeIntent {
  /**
   * No code-specific action detected.
   */
  NONE,

  /**
   * Explain or review a symbol.
   *
   * Example:
   *  - Explain ChatService
   *  - Review ContextService
   *  - How does ProjectIndexer work?
   */
  EXPLAIN_SYMBOL,

  /**
   * Navigate to a definition.
   *
   * Example:
   *  - Go to ContextService
   *  - Where is ChatService defined?
   */
  GO_TO_DEFINITION,

  /**
   * Search for a symbol.
   *
   * Example:
   *  - Find ChatService
   *  - Locate PromptBuilder
   */
  FIND_SYMBOL,

  /**
   * Find usages of a symbol.
   *
   * Example:
   *  - Find references of ContextService
   */
  FIND_REFERENCES,
}