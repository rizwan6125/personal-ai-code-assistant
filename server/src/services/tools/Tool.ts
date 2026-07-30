import { ToolType } from "@personal-ai/shared";

import type {
  ToolRequest,
  ToolResponse,
} from ".";

/**
 * Contract implemented by every
 * executable tool.
 */
export interface Tool {
  /**
   * Tool identifier.
   */
  readonly type: ToolType;

  /**
   * Executes the tool.
   */
  execute(
    request: ToolRequest
  ): Promise<ToolResponse | undefined>;
}