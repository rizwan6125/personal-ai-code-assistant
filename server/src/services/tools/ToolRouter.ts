import { ToolType } from "@personal-ai/shared";

import type {
  ToolRequest,
  ToolResponse,
} from ".";

import {
  FindReferencesHandler,
} from "./handlers/FindReferencesHandler";
import {
  GoToDefinitionHandler,
} from "./handlers/GoToDefinitionHandler";

import {
  findReferencesMapper,
  goToDefinitionMapper,
} from "./mappers";

/**
 * Executes IDE semantic tools.
 */
export class ToolRouter {
  private readonly goToDefinitionHandler =
    new GoToDefinitionHandler();

  private readonly findReferencesHandler =
    new FindReferencesHandler();

  async execute(
    request: ToolRequest
  ): Promise<ToolResponse | undefined> {
    switch (request.type) {
      case ToolType.GO_TO_DEFINITION: {
        const symbol =
          await this.goToDefinitionHandler.handle(
            request.question,
            request.projectPath
          );

        if (!symbol) {
          return;
        }

        return goToDefinitionMapper.toResult(
          symbol
        );
      }

      case ToolType.FIND_REFERENCES: {
        const references =
          await this.findReferencesHandler.handle(
            request.question,
            request.projectPath
          );

        if (
          references.length === 0
        ) {
          return;
        }

        return findReferencesMapper.toResult(
          references
        );
      }

      default:
        return;
    }
  }
}

export const toolRouter =
  new ToolRouter();