export interface Reference {
  /**
   * Referenced symbol name.
   */
  name: string;

  /**
   * Absolute file path.
   */
  filePath: string;

  /**
   * Project-relative file path.
   */
  relativePath: string;

  /**
   * 1-based line number.
   */
  line: number;

  /**
   * 1-based column number.
   */
  column: number;

  /**
   * Source text of the reference.
   */
  text: string;
}