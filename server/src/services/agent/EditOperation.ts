/**
 * Represents a single edit returned
 * by the language model.
 */
export interface EditOperation {
  /**
   * Absolute or workspace-relative file.
   */
  file: string;

  /**
   * Operation type.
   */
  type:
    | "insert"
    | "replace"
    | "delete";

  /**
   * Character start offset.
   */
  start: number;

  /**
   * Character end offset.
   */
  end: number;

  /**
   * Replacement text.
   */
  text: string;

  /**
   * Optional explanation from the model.
   */
  reason?: string;
}