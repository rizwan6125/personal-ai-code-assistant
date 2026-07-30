import { CodeIntent } from "./CodeIntent";

import { ExplainSymbolHandler } from "./handlers/ExplainSymbolHandler";
import { GoToDefinitionHandler } from "../tools/handlers/GoToDefinitionHandler";

/**
 * Routes code intelligence requests
 * to the appropriate handler.
 */
export class CodeIntelligenceRouter {
  private readonly explainHandler =
    new ExplainSymbolHandler();

  private readonly goToDefinitionHandler =
    new GoToDefinitionHandler();

  async handle(
    intent: CodeIntent,
    question: string,
    projectPath: string
  ): Promise<string | undefined> {
    switch (intent) {
      case CodeIntent.EXPLAIN_SYMBOL:
        return this.explainHandler.handle(
          question,
          projectPath
        );


      default:
        return undefined;
    }
  }
}

export const codeIntelligenceRouter =
  new CodeIntelligenceRouter();