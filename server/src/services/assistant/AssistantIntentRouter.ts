import type {
  AssistantResponse,
  ChatServiceRequest,
} from "@personal-ai/shared";

import { generationService } from "../generation/GenerationService";
import { refactorService } from "../refactor/RefactorService";
import { reviewService } from "../review/ReviewService";

import { AssistantIntent } from "./AssistantIntent";
import { assistantRequestParser } from "./AssistantRequestParser";

/**
 * Routes AI capability requests
 * to the appropriate service.
 */
export class AssistantIntentRouter {
  /**
   * Executes the requested
   * AI capability.
   *
   * Returns null when the intent
   * is not yet implemented.
   */
  async execute(
    intent: AssistantIntent,
    request: ChatServiceRequest
  ): Promise<AssistantResponse | null> {
    switch (intent) {
      case AssistantIntent.GENERATE: {
        const instruction =
          assistantRequestParser.getQuestion(
            request
          );

        if (!instruction) {
          return null;
        }

        const response =
          await generationService.generate(
            instruction
          );

        return {
          kind: "chat",
          response,
        };
      }

      case AssistantIntent.REVIEW: {
        const instruction =
          assistantRequestParser.getQuestion(
            request
          );

        if (!instruction) {
          return null;
        }

        const response =
          await reviewService.review(
            instruction
          );

        return {
          kind: "chat",
          response,
        };
      }

      case AssistantIntent.REFACTOR: {
        const instruction =
          assistantRequestParser.getQuestion(
            request
          );

        if (!instruction) {
          return null;
        }

        const response =
          await refactorService.refactor(
            instruction
          );

        return {
          kind: "chat",
          response,
        };
      }

      default:
        return null;
    }
  }
}

/**
 * Shared singleton.
 */
export const assistantIntentRouter =
  new AssistantIntentRouter();