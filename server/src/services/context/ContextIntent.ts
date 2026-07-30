export enum ContextIntent {
  /**
   * Question is about the currently opened file.
   */
  CURRENT_FILE = "CURRENT_FILE",

  /**
   * Question needs project-wide understanding.
   */
  REPOSITORY = "REPOSITORY",

  /**
   * Question references multiple files.
   */
  CROSS_FILE = "CROSS_FILE",

  /**
   * AI should fix a bug or error.
   */
  BUG_FIX = "BUG_FIX",

  /**
   * AI should refactor existing code.
   */
  REFACTOR = "REFACTOR",

  /**
   * AI should generate new code.
   */
  GENERATE = "GENERATE",

  /**
   * AI should explain existing code.
   */
  EXPLAIN = "EXPLAIN",

  /**
   * AI should search the repository.
   */
  SEARCH = "SEARCH",

  /**
   * General programming question.
   */
  GENERAL = "GENERAL",
}