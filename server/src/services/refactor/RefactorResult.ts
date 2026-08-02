export interface RefactorResult {
  /**
   * Complete markdown returned by AI.
   */
  markdown: string;

  /**
   * Explanation of the refactor.
   */
  explanation: string;

  /**
   * Original code.
   */
  originalCode: string;

  /**
   * Refactored code.
   */
  refactoredCode: string;

  /**
   * Language of generated code.
   */
  language: string;
}