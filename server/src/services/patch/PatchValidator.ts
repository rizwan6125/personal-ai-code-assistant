import type { Patch } from "./Patch";

/**
 * Validates AI-generated patches
 * before they are applied.
 */
export class PatchValidator {
  /**
   * Validates a patch.
   */
  validate(
    patch: Patch
  ): boolean {
    if (!patch.file.trim()) {
      return false;
    }

    const operations =
      [...patch.operations];

    // Operations should already be
    // sorted by PatchGenerator.
    for (
      let index = 0;
      index < operations.length;
      index++
    ) {
      const operation =
        operations[index];

      if (
        operation.start < 0 ||
        operation.end < operation.start
      ) {
        return false;
      }

      if (index === 0) {
        continue;
      }

      const previous =
        operations[index - 1];

      // Prevent overlapping edits.
      if (
        operation.start <
        previous.end
      ) {
        return false;
      }
    }

    return true;
  }
}

/**
 * Shared singleton.
 */
export const patchValidator =
  new PatchValidator();