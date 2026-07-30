import { ToolType } from "@personal-ai/shared";
/**
 * Represents a request to execute
 * an IDE tool.
 */
export interface ToolRequest {
  /**
   * Tool to execute.
   */
  type: ToolType;

  /**
   * User question.
   */
  question: string;

  /**
   * Project root.
   */
  projectPath: string;
}