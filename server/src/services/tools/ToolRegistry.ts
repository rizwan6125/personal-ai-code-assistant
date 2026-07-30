import { ToolType } from "@personal-ai/shared";

import type { Tool } from "./Tool";

/**
 * Stores all executable tools.
 */
export class ToolRegistry {
  private readonly tools =
    new Map<ToolType, Tool>();

  /**
   * Registers a tool.
   */
  register(
    tool: Tool
  ): void {
    this.tools.set(
      tool.type,
      tool
    );
  }

  /**
   * Finds a registered tool.
   */
  get(
    type: ToolType
  ): Tool | undefined {
    return this.tools.get(type);
  }

  /**
   * Returns every registered tool.
   */
  getAll(): Tool[] {
    return [
      ...this.tools.values(),
    ];
  }
}

/**
 * Shared singleton.
 */
export const toolRegistry =
  new ToolRegistry();