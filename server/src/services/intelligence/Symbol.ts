/**
 * Represents a symbol discovered
 * within a source file.
 */
export interface Symbol {
  /**
   * Symbol name.
   */
  name: string;

  /**
   * Symbol kind.
   *
   * Examples:
   * - class
   * - interface
   * - function
   * - enum
   * - type
   * - variable
   */
  kind: string;

  /**
   * Relative file path.
   */
  file: string;

  /**
   * Line number.
   */
  line: number;
}