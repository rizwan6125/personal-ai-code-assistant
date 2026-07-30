import type { Symbol } from "../../code-intelligence/Symbol";

import { goToDefinitionService } from "../../code-intelligence/GoToDefinitionService";
import { symbolNameExtractor } from "../../code-intelligence/SymbolNameExtractor";

/**
 * Handles "Go To Definition" requests.
 */
export class GoToDefinitionHandler {
  async handle(
    question: string,
    projectPath: string
  ): Promise<Symbol | undefined> {
    const symbolName =
      symbolNameExtractor.extract(question);

    if (!symbolName) {
      return;
    }

    return goToDefinitionService.getDefinition(
      projectPath,
      symbolName
    );
  }
}

/**
 * Shared singleton.
 */
export const goToDefinitionHandler =
  new GoToDefinitionHandler();