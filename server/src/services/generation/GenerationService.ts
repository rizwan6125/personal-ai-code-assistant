import type {
  ChatRequest,
  ChatResponse,
} from "@personal-ai/shared";

import { llmClient } from "../llm/LLMClient";
import { generationPromptBuilder } from "../llm/prompt/GenerationPromptBuilder";
import { codeParser } from "./CodeParser";

/**
 * Generates source code using
 * the configured LLM.
 */
export class GenerationService {
  /**
   * Generates production-ready
   * TypeScript source code.
   */
  async generate(
    instruction: string
  ): Promise<ChatResponse> {
    const prompt =
      generationPromptBuilder.build(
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

    response.message.content =
      codeParser.parse(
        response.message.content
      );

    return response;
  }
}

/**
 * Shared singleton.
 */
export const generationService =
  new GenerationService();