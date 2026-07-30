import { readFile } from "fs/promises";

import type { Symbol } from "./Symbol";
import { declarationFinder } from "./DeclarationFinder";
import { parseSourceFile } from "./TypeScriptParser";

/**
 * Extracts the source code for a symbol declaration.
 *
 * Falls back to returning the entire file if the
 * declaration cannot be located.
 */
export class DeclarationExtractor {
  /**
   * Extract the declaration for a symbol.
   */
  async extract(
    symbol: Symbol
  ): Promise<string> {
    const sourceFile =
      await parseSourceFile(
        symbol.filePath
      );

    const node =
      declarationFinder.find(
        sourceFile,
        symbol
      );

    if (node) {
      return node.getFullText(
        sourceFile
      );
    }

    // Fallback. This should rarely happen,
    // but ensures we still provide useful
    // context to the AI.
    return readFile(
      symbol.filePath,
      "utf8"
    );
  }
}

export const declarationExtractor =
  new DeclarationExtractor();