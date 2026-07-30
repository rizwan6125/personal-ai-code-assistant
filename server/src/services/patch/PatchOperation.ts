/**
 * Describes a single modification
 * to a source file.
 */
export interface PatchOperation {
  /**
   * Operation type.
   */
  type:
    | "insert"
    | "replace"
    | "delete";

  /**
   * Start offset.
   */
  start: number;

  /**
   * End offset.
   *
   * Ignored for inserts.
   */
  end: number;

  /**
   * Replacement text.
   *
   * Empty for deletes.
   */
  text: string;

  /**
   * Human-readable explanation.
   */
  reason?: string;
}