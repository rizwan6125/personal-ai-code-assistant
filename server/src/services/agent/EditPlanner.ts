import type { EditOperation } from "./EditOperation";

import type { Patch } from "../patch/Patch";
import type { PatchOperation } from "../patch/PatchOperation";

import { patchGenerator } from "../patch/PatchGenerator";
import { patchValidator } from "../patch/PatchValidator";

/**
 * Groups AI edit operations into
 * validated file patches.
 */
export class EditPlanner {
  /**
   * Builds validated patches from
   * edit operations.
   */
  plan(
    operations: EditOperation[]
  ): Patch[] {
    const grouped = new Map<
      string,
      PatchOperation[]
    >();

    for (const operation of operations) {
      const list =
        grouped.get(operation.file) ?? [];

      list.push({
        type: operation.type,
        start: operation.start,
        end: operation.end,
        text: operation.text,
        reason: operation.reason,
      });

      grouped.set(
        operation.file,
        list
      );
    }

    const patches: Patch[] = [];

    for (const [
      file,
      fileOperations,
    ] of grouped) {
      const patch =
        patchGenerator.generate(
          file,
          fileOperations
        );

      if (!patchValidator.validate(patch)) {
        throw new Error(
          `Invalid patch generated for "${file}".`
        );
      }

      patches.push(patch);
    }

    return patches;
  }
}

/**
 * Shared singleton.
 */
export const editPlanner =
  new EditPlanner();