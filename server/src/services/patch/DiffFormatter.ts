import type { Patch } from "./Patch";

/**
 * Formats patches into a
 * human-readable preview.
 *
 * This is intended for display in
 * the desktop UI before changes
 * are applied.
 */
export class DiffFormatter {
  /**
   * Formats a patch.
   */
  format(
    patch: Patch
  ): string {
    const lines: string[] = [];

    lines.push(
      `File: ${patch.file}`
    );

    if (patch.summary) {
      lines.push(
        `Summary: ${patch.summary}`
      );
    }

    lines.push("");

    for (const operation of patch.operations) {
      lines.push(
        `${operation.type.toUpperCase()} (${operation.start}-${operation.end})`
      );

      if (operation.reason) {
        lines.push(
          `Reason: ${operation.reason}`
        );
      }

      if (operation.text) {
        lines.push(
          operation.text
        );
      }

      lines.push("");
    }

    return lines.join("\n");
  }
}

/**
 * Shared singleton.
 */
export const diffFormatter =
  new DiffFormatter();