import type { PatchOperation } from "./PatchOperation";

/**
 * Represents all edits to be
 * applied to a single file.
 */
export interface Patch {
  /**
   * Absolute file path.
   */
  file: string;

  /**
   * Individual edit operations.
   */
  operations: PatchOperation[];

  /**
   * Optional summary shown
   * in the UI.
   */
  summary?: string;
}