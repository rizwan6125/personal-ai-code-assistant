

import { declarationExtractor } from "./DeclarationExtractor";
import { goToDefinitionService } from "./GoToDefinitionService";

/**
 * Loads the source code containing a symbol
 * definition.
 */
export class DefinitionContextService {
  /**
   * Returns the declaration context for
   * the requested symbol.
   */
  async getContext(
    projectPath: string,
    symbolName: string
  ): Promise<string | undefined> {
    const definition =
      goToDefinitionService.getDefinition(
        projectPath,
        symbolName
      );

    if (!definition) {
      return;
    }

    return declarationExtractor.extract(
  definition
);
  }
}

export const definitionContextService =
  new DefinitionContextService();

  