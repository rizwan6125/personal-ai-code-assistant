import type {
  ChatRequest,
  ChatResponse,
} from "@personal-ai/shared";

import { llmClient } from "../llm/LLMClient";
import { refactorPromptBuilder } from "../llm/prompt/RefactorPromptBuilder";

/**
 * Performs AI-powered
 * code refactoring.
 */
export class RefactorService {
  /**
   * Refactors source code while
   * preserving behaviour.
   */
  async refactor(
    instruction: string
  ): Promise<ChatResponse> {
    const prompt =
      refactorPromptBuilder.build(
        instruction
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

    return response;
  }
}

/**
 * Shared singleton.
 */
export const refactorService =
  new RefactorService();