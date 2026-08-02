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
  constructor(
    private readonly client = llmClient
  ) {}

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

    return this.client.chat(
      request
    );
  }
}

/**
 * Shared singleton.
 */
export const refactorService =
  new RefactorService();