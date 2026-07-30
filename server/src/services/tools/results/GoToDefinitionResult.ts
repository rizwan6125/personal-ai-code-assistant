export interface GoToDefinitionResult {
  /**
   * Result discriminator.
   */
  type: "goto-definition";

  /**
   * Absolute path of the file.
   */
  filePath: string;

  /**
   * 1-based line number.
   */
  line: number;

  /**
   * Optional column number.
   */
  column?: number;

  /**
   * Symbol that was resolved.
   */
  symbolName: string;
}