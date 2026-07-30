import type {
  ChatRequest,
  ChatResponse,
} from "@personal-ai/shared";

import { llmClient } from "../llm/LLMClient";
import { reviewPromptBuilder } from "../llm/prompt/ReviewPromptBuilder";
import { relevantContextBuilder } from "../context/RelevantContextBuilder";

/**
 * Performs AI-powered
 * code reviews.
 */
export class ReviewService {
  /**
   * Reviews source code or
   * project architecture.
   */
  async review(
    instruction: string,
    projectPath?: string
  ): Promise<ChatResponse> {
    const context =
      await relevantContextBuilder.build(
        instruction,
        projectPath
      );

    let prompt =
      reviewPromptBuilder.build(
        instruction
      );

    if (context) {
      prompt = `
Repository Summary

${context.repositorySummary}

----------------------------------------

Project Information

- Project: ${context.projectName}
- Files Indexed: ${context.totalFiles}

----------------------------------------

${prompt}
`.trim();
    }

    const request: ChatRequest = {
      messages: [
        {
          role: "user",
          content: prompt,
        },
      ],
    };

    return llmClient.chat(request);
  }
}

/**
 * Shared singleton.
 */
export const reviewService =
  new ReviewService();