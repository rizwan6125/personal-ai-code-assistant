import type { Symbol } from "./Symbol";

import { findSymbolService } from "./FindSymbolService";

/**
 * Resolves the declaration location
 * for a symbol.
 *
 * This service builds upon the
 * symbol index and does not parse
 * source files.
 */
export class GoToDefinitionService {
  /**
   * Returns every matching definition.
   *
   * Most symbols will have a single
   * definition, but overloaded or
   * duplicated names may produce
   * multiple results.
   */
  goToDefinition(
    projectPath: string,
    symbolName: string
  ): Symbol[] {
    return findSymbolService.findSymbol(
      projectPath,
      symbolName
    );
  }

  /**
   * Returns the first matching
   * definition, if one exists.
   */
  getDefinition(
    projectPath: string,
    symbolName: string
  ): Symbol | undefined {
    return this.goToDefinition(
      projectPath,
      symbolName
    )[0];
  }
}

export const goToDefinitionService =
  new GoToDefinitionService();