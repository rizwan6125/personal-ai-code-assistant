import { AssistantIntent } from "./AssistantIntent";

/**
 * Determines the user's intent.
 *
 * Initially this uses keyword matching.
 * Later it can be replaced by an LLM-based classifier
 * without changing AssistantService.
 */
export class AssistantIntentClassifier {
  classify(message: string): AssistantIntent {
    let input = message
      .trim()
      .toLowerCase();

    if (!input) {
      return AssistantIntent.CHAT;
    }

    // Remove common conversational prefixes.
    input = input.replace(
      /^(please|can you|could you|would you)\s+/,
      ""
    );

    // AI Capabilities

    if (
      input.startsWith("generate ") ||
      input.startsWith("create ")
    ) {
      return AssistantIntent.GENERATE;
    }

    if (
      input.startsWith("review ")
    ) {
      return AssistantIntent.REVIEW;
    }

    if (
      input.startsWith("refactor ")
    ) {
      return AssistantIntent.REFACTOR;
    }

    if (
      input.startsWith("fix ")
    ) {
      return AssistantIntent.FIX;
    }

    if (
      input.startsWith("test ")
    ) {
      return AssistantIntent.TEST;
    }

    // Future Agent detection

    if (
      input.startsWith("analyse ") ||
      input.startsWith("analyze ")
    ) {
      return AssistantIntent.AGENT;
    }

    return AssistantIntent.CHAT;
  }
}

/**
 * Shared singleton.
 */
export const assistantIntentClassifier =
  new AssistantIntentClassifier();