import type {
  ChatRequest,
  ChatResponse,
} from "@personal-ai/shared";

import { llmClient } from "../llm/LLMClient";
import { planningPromptBuilder } from "../llm/prompt/PlanningPromptBuilder";

/**
 * Uses the configured LLM to generate
 * execution plans.
 *
 * Responsibilities:
 * - Build planning prompt
 * - Call the LLM
 * - Return the raw response
 *
 * JSON parsing and validation are handled
 * by PlanParser.
 */
export class PlanningService {
  /**
   * Generates a raw execution plan.
   */
  async generatePlan(
    goal: string
  ): Promise<string> {
    const prompt =
      planningPromptBuilder.build(
        goal
      );

    const request: ChatRequest = {
      messages: [
        {
          role: "user",
          content: prompt,
        },
      ],
    };

    const response: ChatResponse =
      await llmClient.chat(
        request
      );

    const plan =
      response.message.content.trim();

    if (!plan) {
      throw new Error(
        "Planning model returned an empty response."
      );
    }

    return plan;
  }
}

/**
 * Shared singleton.
 */
export const planningService =
  new PlanningService();