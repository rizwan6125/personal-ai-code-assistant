import { findReferencesService } from "../../code-intelligence/FindReferencesService";
import type { Reference } from "../../code-intelligence/Reference";
import { symbolNameExtractor } from "../../code-intelligence/SymbolNameExtractor";

/**
 * Handles the Find References tool.
 */
export class FindReferencesHandler {
  /**
   * Finds every indexed reference
   * for the requested symbol.
   */
  async handle(
    question: string,
    projectPath: string
  ): Promise<Reference[]> {
    const symbolName =
      symbolNameExtractor.extract(
        question
      );

    if (!symbolName) {
      return [];
    }

    return findReferencesService.findReferences(
      projectPath,
      symbolName
    );
  }
}