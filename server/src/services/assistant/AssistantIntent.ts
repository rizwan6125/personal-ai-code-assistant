/**
 * Represents the high-level intent
 * detected from a user's request.
 *
 * AssistantService uses this intent
 * to decide which execution pipeline
 * should process the request.
 */
export enum AssistantIntent {
  /**
   * Normal conversational chat.
   */
  CHAT = "CHAT",

  /**
   * Multi-step AI agent execution.
   */
  AGENT = "AGENT",

  /**
   * IDE tool execution.
   */
  TOOL = "TOOL",

  /**
   * Generate new code.
   */
  GENERATE = "GENERATE",

  /**
   * Review existing code.
   */
  REVIEW = "REVIEW",

  /**
   * Refactor existing code.
   */
  REFACTOR = "REFACTOR",

  /**
   * Fix bugs or issues.
   */
  FIX = "FIX",

  /**
   * Generate test cases.
   */
  TEST = "TEST",
}