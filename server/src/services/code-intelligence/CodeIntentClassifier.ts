import { CodeIntent } from "./CodeIntent";

/**
 * Classifies user requests into
 * code intelligence actions.
 *
 * This classifier is intentionally
 * independent from ContextIntentClassifier.
 */
export class CodeIntentClassifier {
  classify(
    question: string
  ): CodeIntent {
    const q =
      question.toLowerCase();

    // ---------------------------------
    // Go To Definition
    // ---------------------------------

    if (
      /\b(go to|definition|defined|where is)\b/.test(
        q
      )
    ) {
      return CodeIntent.GO_TO_DEFINITION;
    }

    // ---------------------------------
    // Find References
    // ---------------------------------

    if (
      /\b(find references|references of|who uses|used by)\b/.test(
        q
      )
    ) {
      return CodeIntent.FIND_REFERENCES;
    }

    // ---------------------------------
    // Find Symbol
    // ---------------------------------

    if (
      /\b(find|locate|search for)\b/.test(
        q
      )
    ) {
      return CodeIntent.FIND_SYMBOL;
    }

    // ---------------------------------
    // Explain Symbol
    // ---------------------------------

    if (
      /\b(explain|review|describe|how does)\b/.test(
        q
      )
    ) {
      return CodeIntent.EXPLAIN_SYMBOL;
    }

    return CodeIntent.NONE;
  }
}

export const codeIntentClassifier =
  new CodeIntentClassifier();