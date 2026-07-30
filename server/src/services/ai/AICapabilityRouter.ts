import {
  AICapability,
  type AICapabilityRequest,
} from "@personal-ai/shared";

import { generationService } from "../generation/GenerationService";
import { reviewService } from "../review/ReviewService";

/**
 * Routes AI capability requests
 * to the appropriate AI service.
 */
export class AICapabilityRouter {
  /**
   * Executes an AI capability.
   *
   * Returns only the generated content.
   */
  async execute(
    request: AICapabilityRequest
  ): Promise<string> {
    switch (request.capability) {
      case AICapability.GENERATE:
        return generationService.generate(
          request.instruction
        );

      case AICapability.REVIEW:
        return reviewService.review(
          request.instruction
        );

      default:
        throw new Error(
          `Unsupported AI capability: ${request.capability}`
        );
    }
  }
}

/**
 * Shared singleton.
 */
export const aiCapabilityRouter =
  new AICapabilityRouter();