import type { ChatResponse } from "./ChatResponse";

import type { Plan } from "./Plan";
import type { StepResult } from "./StepResult";

import type { AICapability } from "./AICapability";

/**
 * Base interface for all assistant responses.
 */
interface AssistantResponseBase {
  /**
   * Response discriminator.
   */
  kind:
    | "chat"
    | "tool"
    | "agent"
    | "ai";
}

/**
 * Chat response returned by the LLM.
 */
export interface ChatAssistantResponse
  extends AssistantResponseBase {
  kind: "chat";

  response: ChatResponse;
}

/**
 * Generic tool response.
 */
export interface ToolAssistantResponse
  extends AssistantResponseBase {
  kind: "tool";

  response: unknown;
}

/**
 * Agent execution response.
 */
export interface AgentAssistantResponse
  extends AssistantResponseBase {
  kind: "agent";

  response: {
    plan: Plan;
    results: StepResult[];
  };
}

/**
 * AI capability response
 * (Generate, Review, Explain, etc.)
 */
export interface AIAssistantResponse
  extends AssistantResponseBase {
  kind: "ai";

  response: {
    capability: AICapability;
    content: string;
  };
}

/**
 * Unified assistant response.
 */
export type AssistantResponse =
  | ChatAssistantResponse
  | ToolAssistantResponse
  | AgentAssistantResponse
  | AIAssistantResponse;