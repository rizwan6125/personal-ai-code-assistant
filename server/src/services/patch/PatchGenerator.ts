import type { Patch } from "./Patch";
import type { PatchOperation } from "./PatchOperation";

/**
 * Creates patches from AI-generated
 * edit operations.
 */
export class PatchGenerator {
  /**
   * Creates a patch for a single file.
   */
  generate(
    file: string,
    operations: PatchOperation[],
    summary?: string
  ): Patch {
    return {
      file,
      operations: this.normalize(
        operations
      ),
      summary,
    };
  }

  /**
   * Normalizes operations before
   * they are applied.
   */
  private normalize(
    operations: PatchOperation[]
  ): PatchOperation[] {
    return [...operations].sort(
      (left, right) =>
        left.start - right.start
    );
  }
}

/**
 * Shared singleton.
 */
export const patchGenerator =
  new PatchGenerator();