import { ToolType } from "@personal-ai/shared";

import type {
  ToolRequest,
  ToolResponse,
} from "../";

import type { Tool } from "../Tool";

import { goToDefinitionHandler } from "../handlers/GoToDefinitionHandler";
import { goToDefinitionMapper } from "../mappers";

/**
 * Tool implementation for
 * "Go To Definition".
 */
export class GoToDefinitionTool
  implements Tool
{
  readonly type =
    ToolType.GO_TO_DEFINITION;

  async execute(
    request: ToolRequest
  ): Promise<ToolResponse | undefined> {
    const symbol =
      await goToDefinitionHandler.handle(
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
}

/**
 * Shared singleton.
 */
export const goToDefinitionTool =
  new GoToDefinitionTool();