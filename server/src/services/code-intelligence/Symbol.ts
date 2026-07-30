import { SymbolKind } from "./SymbolKind";

/**
 * Represents a TypeScript symbol discovered
 * during project analysis.
 */
export interface Symbol {
  /**
   * Symbol name.
   *
   * Example:
   *   ChatService
   *   buildContext
   *   PromptBuilder
   */
  name: string;

  /**
   * Symbol type.
   */
  kind: SymbolKind;

  /**
   * Absolute file path.
   */
  filePath: string;

  /**
   * Project-relative file path.
   */
  relativePath: string;

  /**
   * 1-based line number where the symbol
   * is declared.
   */
  line: number;

  /**
   * 1-based column number where the symbol
   * starts.
   */
  column: number;
}