import { definitionContextService } from "../DefinitionContextService";
import { symbolNameExtractor } from "../SymbolNameExtractor";

/**
 * Handles symbol explanation requests.
 */
export class ExplainSymbolHandler {
  async handle(
    question: string,
    projectPath: string
  ): Promise<string | undefined> {
    const symbolName =
      symbolNameExtractor.extract(question);

    if (!symbolName) {
      return;
    }

    return definitionContextService.getContext(
      projectPath,
      symbolName
    );
  }
}